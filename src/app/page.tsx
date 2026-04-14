import { db } from "@/db";
import { jobs, inventory, revenue } from "@/db/schema";
import { sql, lte, eq, desc, asc } from "drizzle-orm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wrench, AlertTriangle, CheckCircle, Package, History } from "lucide-react";
import { RevenueChart } from "@/components/RevenueChart";


export default async function DashboardPage() {
  // 1. Fetch Job Stats
  const [jobCount] = await db.select({ count: sql<number>`count(*)` }).from(jobs);
  const [urgentJobs] = await db.select({ count: sql<number>`count(*)` }).from(jobs).where(eq(jobs.status, 'urgent'));
  const [completedJobs] = await db.select({ count: sql<number>`count(*)` }).from(jobs).where(eq(jobs.status, 'completed'));
  
  // 2. Fetch Inventory Alerts
  const lowStockItems = await db.select()
    .from(inventory)
    .where(lte(inventory.stockLevel, inventory.lowStockAlert));

  // 3. Fetch Revenue Stats
  const [totalRevenue] = await db.select({ total: sql<number>`sum(amount)` }).from(revenue);
  
  // 4. Fetch Recent Activity (Payments)
  const recentPayments = await db.select({
    id: revenue.id,
    amount: revenue.amount,
    date: revenue.processedAt,
    clientName: jobs.clientName
  })
  .from(revenue)
  .leftJoin(jobs, eq(revenue.jobId, jobs.id))
  .orderBy(desc(revenue.processedAt))
  .limit(5);

  // Fetch daily revenue for the last 7 days
const chartData = await db.select({
    date: sql<string>`DATE(${revenue.processedAt})`,
    total: sql<number>`sum(${revenue.amount})`
  })
  .from(revenue)
  .groupBy(sql`DATE(${revenue.processedAt})`)
  .orderBy(asc(sql`DATE(${revenue.processedAt})`))
  .limit(7);
  return (
    <div className="space-y-8 p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-slate-500">Real-time overview of your locksmith operations in SA.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
            <Wrench className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{jobCount.count}</div>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-l-4 border-red-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Urgent</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{urgentJobs.count}</div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedJobs.count}</div>
          </CardContent>
        </Card>

        {/* REVENUE CARD - UPDATED TO RANDS */}
        <Card className="shadow-sm bg-slate-900 text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <span className="text-green-400 font-bold">R</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              R {Number(totalRevenue?.total || 0).toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Inventory Alerts */}
      {lowStockItems.length > 0 && (
        <Card className="border-red-200 bg-red-50/50 shadow-none">
          <CardHeader className="pb-3">
            <CardTitle className="text-red-800 flex items-center gap-2 text-base font-semibold">
              <Package className="h-5 w-5" />
              Inventory Restock Required
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {lowStockItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center p-3 bg-white border border-red-100 rounded-lg shadow-sm">
                  <span className="font-medium text-slate-700">{item.itemName}</span>
                  <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded text-xs font-bold">
                    {item.stockLevel} left
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <History className="h-5 w-5 text-slate-400" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPayments.length > 0 ? (
                recentPayments.map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-0">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{payment.clientName || 'General Service'}</p>
                      <p className="text-xs text-slate-500">{payment.date?.toLocaleDateString('en-ZA')}</p>
                    </div>
                    <span className="font-mono font-bold text-green-600">
                      R {Number(payment.amount).toFixed(2)}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-500 italic text-center py-4">No recent payments logged.</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Replace the dashed div with this */}
<Card>
  <CardHeader>
    <CardTitle className="text-lg">Revenue Trends</CardTitle>
  </CardHeader>
  <CardContent>
    {chartData.length > 0 ? (
      <RevenueChart data={chartData} />
    ) : (
      <div className="h-[300px] flex items-center justify-center text-slate-400 italic">
        Not enough data to show trends.
      </div>
    )}
  </CardContent>
</Card>
      </div>
    </div>
  );
}