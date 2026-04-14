import { db } from "@/db";
import { revenue, jobs } from "@/db/schema";
import { sql, eq, desc } from "drizzle-orm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Banknote, TrendingUp, Clock, CheckCircle2, AlertCircle } from "lucide-react";

export default async function ReportsPage() {
  // 1. DATA FETCHING
  const totalRevenueResult = await db.select({
    value: sql<string>`sum(${revenue.amount})`
  }).from(revenue).where(eq(revenue.paymentStatus, 'paid'));

  const pendingRevenueResult = await db.select({
    value: sql<string>`sum(${revenue.amount})`
  }).from(revenue).where(eq(revenue.paymentStatus, 'pending'));

  const serviceInsights = await db.select({
    serviceType: jobs.serviceType,
    totalEarned: sql<number>`sum(${revenue.amount})`,
    jobCount: sql<number>`count(${jobs.id})`,
  })
  .from(revenue)
  .leftJoin(jobs, eq(revenue.jobId, jobs.id))
  .groupBy(jobs.serviceType)
  .orderBy(desc(sql`sum(${revenue.amount})`));

  const transactions = await db.select({
    id: revenue.id,
    amount: revenue.amount,
    status: revenue.paymentStatus,
    date: revenue.processedAt,
    client: jobs.clientName,
    service: jobs.serviceType
  })
  .from(revenue)
  .leftJoin(jobs, eq(revenue.jobId, jobs.id))
  .orderBy(desc(revenue.processedAt))
  .limit(8);

  // 2. CALCULATIONS
  const total = parseFloat(totalRevenueResult[0]?.value || "0");
  const pending = parseFloat(pendingRevenueResult[0]?.value || "0");
  const collectionRate = total > 0 ? (total / (total + pending)) * 100 : 0;

  return (
    <div className="p-6 space-y-6 bg-slate-50/50 min-h-screen">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Financial Intelligence</h1>
          <p className="text-slate-500">Performance metrics for YourKeyProvider Locksmiths.</p>
        </div>
        <div className="hidden md:block text-right">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Collection Efficiency</p>
          <p className={`text-2xl font-black ${collectionRate > 80 ? 'text-emerald-600' : 'text-amber-600'}`}>
            {collectionRate.toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Top Level Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Collected (ZAR)</CardTitle>
            <Banknote className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R {total.toLocaleString('en-ZA')}</div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Pending Invoices</CardTitle>
            <Clock className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R {pending.toLocaleString('en-ZA')}</div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-[#0f172a] text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium opacity-70">Avg. Job Value</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R {(total / (transactions.length || 1)).toFixed(2)}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Service Insights */}
        <Card className="border-none shadow-sm bg-white">
          <CardHeader>
            <CardTitle className="text-sm font-bold text-slate-500 uppercase">Revenue Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {serviceInsights.map((si) => (
              <div key={si.serviceType} className="space-y-1">
                <div className="flex justify-between text-sm font-medium">
                  <span>{si.serviceType}</span>
                  <span>R {Number(si.totalEarned).toLocaleString('en-ZA')}</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-blue-600 h-full transition-all" 
                    style={{ width: `${(Number(si.totalEarned) / (total || 1)) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Actionable Insights */}
        <Card className="border-none shadow-sm bg-blue-50 border border-blue-100">
          <CardHeader>
            <CardTitle className="text-sm font-bold text-blue-900 flex items-center gap-2">
              <TrendingUp className="h-4 w-4" /> Business Strategy
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-white p-3 rounded-lg text-sm border border-blue-200">
              <span className="font-bold text-blue-700">Growth Op:</span> {serviceInsights[0]?.serviceType} is your #1 earner. You could increase profit by focusing your marketing here.
            </div>
            {pending > total * 0.2 && (
              <div className="bg-white p-3 rounded-lg text-sm border border-amber-200">
                <span className="font-bold text-amber-600">Action:</span> High pending balance. Follow up on the latest {transactions.filter(t => t.status === 'pending').length} unpaid jobs.
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Transaction List */}
      <Card className="border-none shadow-sm bg-white overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead>Client</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((tx) => (
              <TableRow key={tx.id}>
                <TableCell className="font-medium">{tx.client} <br/><span className="text-xs text-slate-400 font-normal">{tx.service}</span></TableCell>
                <TableCell>R {parseFloat(tx.amount).toLocaleString('en-ZA')}</TableCell>
                <TableCell>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase ${tx.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {tx.status}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}