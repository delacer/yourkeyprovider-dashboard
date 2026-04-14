"use server"

import { db } from "@/db";
import { inventory } from "@/db/schema";
import { eq, asc } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function getInventory() {
  return await db.select().from(inventory).orderBy(asc(inventory.itemName));
}

export async function updateInventoryItem(id: number, data: any) {
  await db.update(inventory)
    .set({
      itemName: data.itemName,
      price: data.price,
      stockLevel: data.stockLevel,
    })
    .where(eq(inventory.id, id));
  
  revalidatePath("/inventory");
}

// Action to Delete Item
export async function deleteInventoryItem(id: number) {
  await db.delete(inventory).where(eq(inventory.id, id));
  revalidatePath("/inventory");
}

export async function updateStock(id: number, newStock: number) {
  const safeStock = Math.max(0, newStock);

  await db.update(inventory)
    .set({ 
      stockLevel: safeStock 
    })
    .where(eq(inventory.id, id));
  
  revalidatePath("/inventory");
  revalidatePath("/"); 
}

// --- ADD THIS NEW FUNCTION BELOW ---

export async function addInventoryItem(formData: FormData) {
  const itemName = formData.get("itemName") as string;
  const price = formData.get("price") as string;
  const stockLevel = parseInt(formData.get("stockLevel") as string) || 0;
  const lowStockAlert = parseInt(formData.get("lowStockAlert") as string) || 5;

  await db.insert(inventory).values({
    itemName,
    price,
    stockLevel,
    lowStockAlert,
  });

  revalidatePath("/inventory");
  revalidatePath("/");
}
