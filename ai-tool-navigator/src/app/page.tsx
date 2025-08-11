"use client";

import { useEffect } from "react";
import { Header } from "@/components/header";
import { Sidebar } from "@/components/sidebar";
import { ToolCard } from "@/components/tool-card";
import { useToolStore } from "@/store/tool-store";

export default function Home() {
  const {
    tools,
    fetchTools,
    selectedCategory,
    searchQuery
  } = useToolStore();

  useEffect(() => {
    fetchTools();
  }, [fetchTools]);

  const filteredTools = tools
    .filter((tool) =>
      selectedCategory ? tool.category === selectedCategory : true
    )
    .filter((tool) =>
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

  return (
    <div className="relative flex min-h-screen flex-col">
      <Header />
      <div className="flex-1">
        <div className="container flex">
          <Sidebar />
          <main className="flex-1 py-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
