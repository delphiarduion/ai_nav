"use client";

import { categories } from "@/data/tools";
import { useToolStore } from "@/store/tool-store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const { selectedCategory, setSelectedCategory } = useToolStore();

  return (
    <aside className="hidden w-64 flex-col md:flex">
      <div className="py-4">
        <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
          Categories
        </h2>
        <div className="space-y-1">
          <Button
            variant={selectedCategory === null ? "secondary" : "ghost"}
            className="w-full justify-start"
            onClick={() => setSelectedCategory(null)}
          >
            All
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "secondary" : "ghost"}
              className="w-full justify-start"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>
    </aside>
  );
}
