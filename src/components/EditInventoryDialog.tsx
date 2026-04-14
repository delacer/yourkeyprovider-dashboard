"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateInventoryItem } from "@/app/inventory/action";

interface EditProps {
  item: any;
  open: boolean;
  setOpen: (open: boolean) => void;
}

export function EditInventoryDialog({ item, open, setOpen }: EditProps) {
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    const formData = new FormData(event.currentTarget);
    const data = {
      itemName: formData.get("itemName") as string,
      price: formData.get("price") as string,
      stockLevel: Number(formData.get("stockLevel")),
    };

    try {
      await updateInventoryItem(item.id, data);
      setOpen(false);
    } catch (error) {
      console.error("Failed to update item:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Item Details</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="grid gap-2">
            <Label htmlFor="itemName">Item Name</Label>
            <Input
              id="itemName"
              name="itemName"
              defaultValue={item.itemName}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="price">Price (R)</Label>
              <Input
                id="price"
                name="price"
                type="number"
                step="0.01"
                defaultValue={item.price}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="stockLevel">Current Stock</Label>
              <Input
                id="stockLevel"
                name="stockLevel"
                type="number"
                defaultValue={item.stockLevel}
                required
              />
            </div>
          </div>
          <DialogFooter className="pt-4">
            <Button 
                type="button" 
                variant="outline" 
                onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}