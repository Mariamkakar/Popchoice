import { openai } from "../lib/config";

export async function generateExplanation(preferences, movie) {
  const response = await openai.chat.completions.create({
    model: "meta-llama/llama-3.1-8b-instruct",
    messages: [
      {
        role: "system",
        content:
          "You are a friendly movie recommendation assistant. Write a short, natural explanation. Explain why the recommended movie matches the user's preferences. Keep it under 70 words.",
      },
      {
        role: "user",
        content: `
User preferences:
${preferences}

Recommended movie:
${movie.title}

Movie description:
${movie.content}

Write a personalized recommendation explanation.
        `,
      },
    ],
  });

  return response.choices[0].message.content;
}
