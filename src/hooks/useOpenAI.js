import { useState } from 'react';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const useOpenAI = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateContent = async (prompt, context = '') => {
    setLoading(true);
    setError(null);
    
    try {
      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: `You are a blockchain education assistant. Explain blockchain concepts in simple, engaging terms suitable for complete beginners. Use analogies and real-world examples. ${context}`
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.7,
      });

      return completion.choices[0].message.content;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const generateInteractiveLesson = async (topic, knowledgeLevel = 'beginner') => {
    const prompt = `Create an interactive blockchain lesson about "${topic}" for ${knowledgeLevel} level. Include:
    1. A simple explanation with real-world analogy
    2. 3 key concepts to understand
    3. 2 practice questions with answers
    4. A practical example
    
    Format as JSON with sections: explanation, concepts, questions, example`;

    return await generateContent(prompt, 'Return structured lesson content in JSON format.');
  };

  const generateUseCaseVisualization = async (industry, useCase) => {
    const prompt = `Explain how blockchain is used in ${industry} for ${useCase}. Include:
    1. The problem being solved
    2. How blockchain helps
    3. Step-by-step process
    4. Benefits and real examples
    
    Make it visual and easy to understand for beginners.`;

    return await generateContent(prompt, 'Focus on visual descriptions and step-by-step processes.');
  };

  return {
    generateContent,
    generateInteractiveLesson,
    generateUseCaseVisualization,
    loading,
    error
  };
};