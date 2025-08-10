export interface AiTool {
  name: string;
  description: string;
  url: string;
  category: string;
  icon?: string;
}

export const aiTools: AiTool[] = [
  {
    name: "ChatGPT",
    description: "A powerful language model by OpenAI.",
    url: "https://chat.openai.com",
    category: "Language Models",
  },
  {
    name: "Midjourney",
    description: "Generate images from text prompts.",
    url: "https://www.midjourney.com",
    category: "Image Generation",
  },
  {
    name: "DALL-E 3",
    description: "Create images from text with OpenAI's latest model.",
    url: "https://openai.com/dall-e-3",
    category: "Image Generation",
  },
  {
    name: "GitHub Copilot",
    description: "Your AI pair programmer.",
    url: "https://github.com/features/copilot",
    category: "Developer Tools",
  },
  {
    name: "Runway",
    description: "AI video creation and editing tools.",
    url: "https://runwayml.com/",
    category: "Video",
  },
];

export const categories = [...new Set(aiTools.map((tool) => tool.category))];
