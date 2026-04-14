import { Sidebar } from "@/components/Sidebar";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className="flex">
        <Sidebar />
        <main className="flex-1 bg-slate-50 h-screen overflow-y-auto p-8">
          {children}
        </main>
      </body>
    </html>
  );
}