import { NextResponse } from 'next/server';
import { aiTools } from '@/data/tools';
import type { AiTool } from '@/data/tools';

export async function GET() {
  return NextResponse.json(aiTools);
}

export async function POST(request: Request) {
  const newTool: Omit<AiTool, 'id'> = await request.json();
  const maxId = Math.max(...aiTools.map(tool => tool.id), 0);
  const toolWithId = { ...newTool, id: maxId + 1 };
  aiTools.push(toolWithId);
  return NextResponse.json(toolWithId, { status: 201 });
}
