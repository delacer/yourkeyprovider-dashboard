import { db } from "@/db";
import { inventory } from "@/db/schema";
import { asc } from "drizzle-orm";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StockAdjuster } from "@/components/StockAdjuster";
import { AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Wallet, Box } from "lucide-react";
import { AddInventoryItem } from "@/components/AddInventoryItem";
import { InventoryActions } from "@/components/InventoryActions";


export default async function InventoryPage() {
  const allInventory = await db.select().from(inventory).orderBy(asc(inventory.itemName));
   return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inventory</h1>
          <p className="text-slate-500">Manage your locks, keys, and hardware stock levels.</p>
        </div>
        <AddInventoryItem />
      </div>

      <div className="border rounded-lg bg-white shadow-sm">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50">
              <TableHead className="w-[300px]">Item Name</TableHead>
              <TableHead>Price (R)</TableHead>
              <TableHead className="text-center">Current Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Quick Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allInventory.map((item) => {
              const isLow = item.stockLevel <= (item.lowStockAlert ?? 0);
              
              return (
                <TableRow key={item.id}>
                  <TableCell className="font-medium text-slate-900">
                    {item.itemName}
                  </TableCell>
                  <TableCell>
                    R {Number(item.price).toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell className="text-center font-mono font-bold">
                    {item.stockLevel}
                  </TableCell>
                  <TableCell>
                    {isLow ? (
                      <span className="flex items-center gap-1.5 text-red-600 text-xs font-bold uppercase tracking-wider">
                        <AlertCircle className="h-3 w-3" />
                        Low Stock
                      </span>
                    ) : (
                      <span className="text-green-600 text-xs font-bold uppercase tracking-wider">
                        In-stock
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                  <div className="flex justify-end items-center gap-2">
                    <StockAdjuster id={item.id} currentStock={item.stockLevel} />
                    {/* ADD THIS ACTIONS COMPONENT */}
                    <InventoryActions item={item} />
                  </div>
                </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}