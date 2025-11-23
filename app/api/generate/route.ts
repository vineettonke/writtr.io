import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';


export async function POST(req: Request) {
    try {
        const { text, platform } = await req.json();
        const apiKey = process.env.GEMINI_API_KEY;

        console.log('API Key present:', !!apiKey); // Debug log

        if (!apiKey) {
            console.error('API Key is missing');
            return NextResponse.json(
                { error: 'API Key not found. Please add GEMINI_API_KEY to .env.local' },
                { status: 500 }
            );
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

        let prompt = '';

        switch (platform) {
            case 'twitter':
                prompt = `You are a viral Twitter ghostwriter. Turn the following text into a high-engagement SEO optimized Twitter thread. 
        - Start with a punchy hook (under 280 chars).
        - Break the content into 5-10 tweets.
        - Use simple language, short sentences, and emojis sparingly.
        - End with a call to action.
        
        Original Text:
        ${text}`;
                break;
            case 'linkedin':
                prompt = `You are a LinkedIn Top Voice. Rewrite the following text into a professional, engaging SEO optimized LinkedIn post.
        - Use a "Hook-Body-Conclusion" structure.
        - Use bullet points for readability.
        - Keep the tone professional but conversational.
        - Add 3-5 relevant hashtags at the end.
        
        Original Text:
        ${text}`;
                break;
            case 'instagram':
                prompt = `You are a social media manager. Create an SEO optimized Instagram caption for a post based on this text.
        - Start with an engaging headline.
        - Write a relatable caption (approx 100-150 words).
        - Include a question to drive comments.
        - Add a block of 30 relevant hashtags at the bottom.
        
        Original Text:
        ${text}`;
                break;
            default:
                prompt = `Rewrite the following text for social media:\n${text}`;
        }

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const generatedText = response.text();

        return NextResponse.json({ result: generatedText });
    } catch (error: any) {
        console.error('Detailed API Error:', error);
        console.error('Error Message:', error.message);
        return NextResponse.json(
            { error: `Failed to generate content: ${error.message || 'Unknown error'}` },
            { status: 500 }
        );
    }
}
