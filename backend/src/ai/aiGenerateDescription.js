import { openai } from "../configs/openAi.js";

export const generateDescription = async (
  title,
  category,
  subCategory,
  description,
  price
) => {
  const prompt = `
Generate a powerful, engaging product description and 5 relevant hashtags.
Return JSON with:
{
  "description": "...",
  "hashtags": ["...", "..."]
}

Product Info:
Title: ${title}
Category: ${category}
Subcategory: ${subCategory}
description:${description}  
Price: ${price}
`;
  const complete = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [{ role: "user", content: prompt }],
    response_format: { type: "json_object" },
  });
  return JSON.parse(complete.choices[0].message.content);
};
