"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Loader2 } from "lucide-react";
import { addInventoryItem } from "@/app/inventory/action"; // Import the action

export function AddInventoryItem() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    try {
      await addInventoryItem(formData);
      setOpen(false); // Close modal on success
    } catch (error) {
      console.error("Failed to save:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm gap-2">
          <Plus className="h-4 w-4" /> Add New Item
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] border-slate-200">
        <form action={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-xl">New Inventory Item</DialogTitle>
            <DialogDescription>
              Enter the details for the new hardware or lock item.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-5 py-6">
            <div className="grid gap-2">
              <Label htmlFor="itemName" className="text-slate-700">Item Name</Label>
              <Input id="itemName" name="itemName" placeholder="e.g. Yale Deadbolt" required />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="price">Price (R)</Label>
                <Input id="price" name="price" type="number" step="0.01" placeholder="0.00" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="stockLevel">Initial Stock</Label>
                <Input id="stockLevel" name="stockLevel" type="number" placeholder="0" required />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="lowStockAlert" className="text-slate-500 text-xs font-semibold uppercase">
                Low Stock Warning Level
              </Label>
              <Input id="lowStockAlert" name="lowStockAlert" type="number" defaultValue="5" />
            </div>
          </div>

          <DialogFooter>
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full bg-slate-900 text-white hover:bg-slate-800"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save to Inventory"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}