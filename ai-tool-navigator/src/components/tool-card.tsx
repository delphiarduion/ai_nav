import { AiTool } from "@/data/tools";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";

interface ToolCardProps {
  tool: AiTool;
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <a href={tool.url} target="_blank" rel="noopener noreferrer">
      <Card className="h-full hover:border-primary">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            {tool.name}
            <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
          </CardTitle>
          <CardDescription>{tool.description}</CardDescription>
        </CardHeader>
      </Card>
    </a>
  );
}
