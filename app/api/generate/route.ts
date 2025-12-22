import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';
import { currentUser } from '@clerk/nextjs/server';
import { db } from '@/lib/db';

import { PROMPTS } from '@/lib/prompts';

export async function POST(req: Request) {
    try {
        const user = await currentUser();

        if (!user || !user.id) {
            return NextResponse.json(
                { error: 'Unauthorized. Please sign in.' },
                { status: 401 }
            );
        }

        const { text, platform } = await req.json();

        // Validate text input
        if (!text || typeof text !== 'string' || !text.trim()) {
            return NextResponse.json(
                { error: 'Text is required and must be a non-empty string.' },
                { status: 400 }
            );
        }

        // Validate platform input
        const validPlatforms = ['twitter', 'linkedin', 'instagram'];
        if (!platform || !validPlatforms.includes(platform)) {
            return NextResponse.json(
                { error: `Invalid platform. Must be one of: ${validPlatforms.join(', ')}` },
                { status: 400 }
            );
        }

        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                { error: 'API Key not found.' },
                { status: 500 }
            );
        }

        // 1. Sync User to DB if not exists
        const userEmail = user.emailAddresses?.[0]?.emailAddress;
        if (!userEmail) {
            return NextResponse.json(
                { error: 'User email not found.' },
                { status: 400 }
            );
        }

        let dbUser = await db.user.findUnique({
            where: { email: userEmail }
        });

        if (!dbUser) {
            dbUser = await db.user.create({
                data: {
                    email: userEmail
                }
            });
        }

        // 2. Check Credits
        if (dbUser.plan !== 'PRO' && dbUser.credits <= 0) {
            return NextResponse.json(
                { error: 'You have reached your monthly limit. Please upgrade to Pro.' },
                { status: 403 }
            );
        }

        // 3. Generate Content
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-3-flash-preview' });

        let prompt = '';

        switch (platform) {
            case 'twitter':
                prompt = PROMPTS.twitter(text);
                break;
            case 'linkedin':
                prompt = PROMPTS.linkedin(text);
                break;
            case 'instagram':
                prompt = PROMPTS.instagram(text);
                break;
            default:
                prompt = PROMPTS.default(text);
        }

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const generatedText = response.text();

        // 4. Save to History & Deduct Credit
        const transactionOps: any[] = [
            db.generation.create({
                data: {
                    userId: dbUser.id,
                    originalText: text,
                    generatedText: generatedText,
                    platform: platform
                }
            })
        ];

        // Only deduct credits if user is not PRO
        if (dbUser.plan !== 'PRO') {
            transactionOps.push(
                db.user.update({
                    where: { id: dbUser.id },
                    data: { credits: { decrement: 1 } }
                })
            );
        }

        await db.$transaction(transactionOps);

        return NextResponse.json({ result: generatedText });
    } catch (error: unknown) {
        if (error instanceof Error) {
            console.error('[GENERATION_ERROR]', error);
            return NextResponse.json({ error: error.message }, { status: 500 });
        } else {
            console.error('[GENERATION_ERROR]', error);
            return NextResponse.json({ error: 'An unknown error occurred.' }, { status: 500 });
        }
    }
}
