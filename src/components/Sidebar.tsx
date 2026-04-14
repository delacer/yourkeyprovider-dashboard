import { 
  LayoutDashboard, 
  Wrench, 
  Package, 
  Calendar, 
  Users, 
  MessageSquare, 
  TrendingUp 
} from "lucide-react";
import Link from "next/link";

const navItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/" },
  { icon: Wrench, label: "Jobs", href: "/jobs" },
  { icon: Calendar, label: "Appointments", href: "/schedule" },
  { icon: Package, label: "Inventory", href: "/inventory" },
  { icon: Users, label: "Clients", href: "/clients" },
  { icon: MessageSquare, label: "Chat", href: "/chat" },
  { icon: TrendingUp, label: "Reports", href: "/reports" },
];

export function Sidebar() {
  return (
    // bg-[#0f172a] is a rich, deep Navy Blue
    <div className="w-64 border-r border-slate-800 bg-[#0f172a] h-screen p-4 flex flex-col sticky top-0 text-white shadow-xl">
      <div className="flex items-center gap-2 px-2 mb-8">
        <div className="bg-blue-500 p-1.5 rounded-lg shadow-sm">
          <Wrench className="w-5 h-5 text-white" />
        </div>
        <span className="font-bold text-lg tracking-tight text-white leading-tight">
          YourKeyProvider Locksmiths
        </span>
      </div>
      
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex items-center gap-3 px-3 py-2 rounded-md text-slate-400 hover:bg-slate-800 hover:text-white transition-all font-medium group"
          >
            <item.icon className="w-5 h-5 transition-colors group-hover:text-blue-400" />
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Region Badge */}
      <div className="mt-auto p-3 bg-slate-900/50 rounded-xl border border-slate-800">
        <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Region</p>
        <p className="text-sm font-medium text-slate-300">South Africa (ZAR)</p>
      </div>
    </div>
  );
}