export interface AiTool {
  id: number;
  name: string;
  description: string;
  url: string;
  category: string;
  icon?: string;
}

export let aiTools: AiTool[] = [
  {
    id: 1,
    name: "ChatGPT",
    description: "A powerful language model by OpenAI.",
    url: "https://chat.openai.com",
    category: "Language Models",
  },
  {
    id: 2,
    name: "Midjourney",
    description: "Generate images from text prompts.",
    url: "https://www.midjourney.com",
    category: "Image Generation",
  },
  {
    id: 3,
    name: "DALL-E 3",
    description: "Create images from text with OpenAI's latest model.",
    url: "https://openai.com/dall-e-3",
    category: "Image Generation",
  },
  {
    id: 4,
    name: "GitHub Copilot",
    description: "Your AI pair programmer.",
    url: "https://github.com/features/copilot",
    category: "Developer Tools",
  },
  {
    id: 5,
    name: "Runway",
    description: "AI video creation and editing tools.",
    url: "https://runwayml.com/",
    category: "Video",
  },
];

export const categories = [...new Set(aiTools.map((tool) => tool.category))];
