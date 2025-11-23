import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

async function listModels() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        console.error('No API Key found in .env.local');
        return;
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    try {
        // For listing models, we don't need to get a specific model first.
        // But the SDK doesn't have a direct "listModels" on the instance in some versions?
        // Actually it does usually via the model manager or similar, but let's check the docs or try a common pattern.
        // Wait, the SDK simplifies this. Let's try to just use a known working model like 'gemini-pro' but maybe the issue is the region?
        // Let's try to just run a simple generation with a very basic model name 'gemini-1.0-pro'.

        // Actually, let's just try to generate with 'gemini-1.5-flash-001' which is the specific version.
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash-001' });
        const result = await model.generateContent('Hello');
        console.log('Success with gemini-1.5-flash-001');
    } catch (e) {
        console.log('Failed with gemini-1.5-flash-001:', e.message);
    }

    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
        const result = await model.generateContent('Hello');
        console.log('Success with gemini-pro');
    } catch (e) {
        console.log('Failed with gemini-pro:', e.message);
    }
}

listModels();
