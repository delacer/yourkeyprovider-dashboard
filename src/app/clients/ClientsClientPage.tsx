"use client"

import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Search, MapPin, ChevronRight, User } from "lucide-react";
import Link from "next/link";

interface ClientData {
  name: string;
  address: string;
  totalJobs: number;
}

export default function ClientsClientPage({ initialClients = [] }: { initialClients: ClientData[] }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredClients = initialClients.filter(client => 
    client.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.address?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Clients</h1>
          <p className="text-slate-500">Search your South African customer base.</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Search name or address..." 
            className="pl-9 bg-white shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="border rounded-xl bg-white shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/50">
              <TableHead>Customer Name</TableHead>
              <TableHead>Primary Address</TableHead>
              <TableHead className="text-center">Total Jobs</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredClients.length > 0 ? (
              filteredClients.map((client, index) => (
                <TableRow key={index} className="hover:bg-slate-50/50 transition-colors">
                  <TableCell className="font-semibold text-slate-900">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-slate-300" />
                      {client.name}
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-600">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {client.address}
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full text-xs font-bold border border-blue-100">
                      {client.totalJobs}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Link href={`/clients/${encodeURIComponent(client.name)}`}>
                      <button className="text-blue-600 hover:text-blue-800 font-medium text-sm inline-flex items-center gap-1 group">
                        View History 
                        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </Link>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="h-32 text-center text-slate-500 italic">
                  No clients found matching "{searchTerm}"
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}