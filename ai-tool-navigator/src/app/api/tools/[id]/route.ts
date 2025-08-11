import { NextResponse } from 'next/server';
import { aiTools } from '@/data/tools';
import type { AiTool } from '@/data/tools';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const id = parseInt(params.id, 10);
  const tool = aiTools.find((t) => t.id === id);
  if (tool) {
    return NextResponse.json(tool);
  }
  return NextResponse.json({ error: 'Tool not found' }, { status: 404 });
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const id = parseInt(params.id, 10);
  const index = aiTools.findIndex((t) => t.id === id);
  if (index !== -1) {
    const updatedToolData: Partial<Omit<AiTool, 'id'>> = await request.json();
    aiTools[index] = { ...aiTools[index], ...updatedToolData };
    return NextResponse.json(aiTools[index]);
  }
  return NextResponse.json({ error: 'Tool not found' }, { status: 404 });
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const id = parseInt(params.id, 10);
  const index = aiTools.findIndex((t) => t.id === id);
  if (index !== -1) {
    const deletedTool = aiTools.splice(index, 1);
    return NextResponse.json(deletedTool[0]);
  }
  return NextResponse.json({ error: 'Tool not found' }, { status: 404 });
}
