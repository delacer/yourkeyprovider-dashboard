"use client"

import { updateStock } from "@/app/inventory/action";
import { Button } from "@/components/ui/button";
import { Plus, Minus } from "lucide-react";

export function StockAdjuster({ id, currentStock }: { id: number, currentStock: number }) {
  return (
    <div className="flex items-center justify-end gap-2">
      <Button 
        variant="outline" 
        size="icon" 
        className="h-8 w-8"
        onClick={() => updateStock(id, currentStock - 1)}
      >
        <Minus className="h-4 w-4" />
      </Button>
      <Button 
        variant="outline" 
        size="icon" 
        className="h-8 w-8"
        onClick={() => updateStock(id, currentStock + 1)}
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}