"use client";

import { useState } from "react";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { deleteInventoryItem } from "@/app/inventory/action";
import { EditInventoryDialog } from "./EditInventoryDialog";

export function InventoryActions({ item }: { item: any }) {
  const [showEdit, setShowEdit] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setShowEdit(true)}>
            <Pencil className="mr-2 h-4 w-4" /> Edit Details
          </DropdownMenuItem>
          <DropdownMenuItem 
            className="text-red-600 focus:text-red-600"
            onClick={async () => {
              if (confirm("Are you sure you want to delete this item?")) {
                await deleteInventoryItem(item.id);
              }
            }}
          >
            <Trash2 className="mr-2 h-4 w-4" /> Delete Item
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <EditInventoryDialog 
        open={showEdit} 
        setOpen={setShowEdit} 
        item={item} 
      />
    </>
  );
}