export const PROMPTS = {
  twitter: (text: string) => `You are a viral Twitter ghostwriter. Turn the following text into a high-engagement SEO optimized Twitter thread. 
        - Start with a punchy hook (under 280 chars).
        - Break the content into 5-10 tweets.
        - Use simple language, short sentences, and emojis sparingly.
        - End with a call to action.
        
        Original Text:
        ${text}`,

  linkedin: (text: string) => `You are a LinkedIn Top Voice. Rewrite the following text into a professional, engaging SEO optimized LinkedIn post.
        - Use a "Hook-Body-Conclusion" structure.
        - Use bullet points for readability.
        - Keep the tone professional but conversational.
        - Add 3-5 relevant hashtags at the end.
        
        Original Text:
        ${text}`,

  instagram: (text: string) => `You are a social media manager. Create an SEO optimized Instagram caption for a post based on this text.
        - Start with an engaging headline.
        - Write a relatable caption (approx 100-150 words).
        - Include a question to drive comments.
        - Add a block of 30 relevant hashtags at the bottom.
        
        Original Text:
        ${text}`,

  default: (text: string) => `Rewrite the following text for social media:\n${text}`,
};
