"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import { vacancies, sectorData } from "@/data/dummy";

const sectors = ["All Sectors", ...sectorData.map((s) => s.sector)];
const countries = ["All Countries", "Sri Lanka", "UAE", "Saudi Arabia", "Qatar", "South Korea", "Japan"];
const statuses = ["All", "active", "expired", "filled"];

export default function VacanciesPage() {
  const [search, setSearch] = useState("");
  const [sector, setSector] = useState("All Sectors");
  const [country, setCountry] = useState("All Countries");
  const [status, setStatus] = useState("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = vacancies.filter((v) => {
    if (search && !v.title.toLowerCase().includes(search.toLowerCase()) && !v.company.toLowerCase().includes(search.toLowerCase())) return false;
    if (sector !== "All Sectors" && v.sector !== sector) return false;
    if (country !== "All Countries" && v.country !== country) return false;
    if (status !== "All" && v.status !== status) return false;
    return true;
  });

  const selected = selectedId ? vacancies.find((v) => v.id === selectedId) : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Vacancy Explorer" subtitle={`${filtered.length} vacancies matching filters`} />

      <div className="p-8">
        {/* Filters */}
        <div className="chart-card mb-6">
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-xs text-gray-500 mb-1 font-medium">Search</label>
              <input
                type="text"
                placeholder="Search by title or company..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1 font-medium">Sector</label>
              <select value={sector} onChange={(e) => setSector(e.target.value)} className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                {sectors.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1 font-medium">Country</label>
              <select value={country} onChange={(e) => setCountry(e.target.value)} className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                {countries.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1 font-medium">Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)} className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                {statuses.map((s) => <option key={s} value={s}>{s === "All" ? "All Statuses" : s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Table */}
          <div className="lg:col-span-2 chart-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="table-header">ID</th>
                    <th className="table-header">Title</th>
                    <th className="table-header">Company</th>
                    <th className="table-header">Location</th>
                    <th className="table-header">Posted</th>
                    <th className="table-header">Conf.</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((v) => (
                    <tr
                      key={v.id}
                      onClick={() => setSelectedId(v.id)}
                      className={`border-b border-gray-50 cursor-pointer transition-colors ${selectedId === v.id ? "bg-primary-50" : "hover:bg-gray-50/50"}`}
                    >
                      <td className="table-cell text-xs text-gray-400 font-mono">{v.id}</td>
                      <td className="table-cell font-medium text-gray-900">{v.title}</td>
                      <td className="table-cell">{v.company}</td>
                      <td className="table-cell text-gray-500">{v.country === "Sri Lanka" ? v.region : v.country}</td>
                      <td className="table-cell text-gray-500">{v.postedDate}</td>
                      <td className="table-cell">
                        <span className={`badge ${v.confidence >= 95 ? "badge-green" : v.confidence >= 85 ? "badge-yellow" : "badge-red"}`}>
                          {v.confidence}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Detail Panel */}
          <div className="chart-card">
            {selected ? (
              <div className="space-y-4">
                <div>
                  <span className={`badge ${selected.status === "active" ? "badge-green" : selected.status === "filled" ? "badge-blue" : "badge-gray"} mb-2`}>
                    {selected.status.toUpperCase()}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">{selected.title}</h3>
                  <p className="text-sm text-gray-500">{selected.company}</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <DetailItem label="Sector" value={selected.sector} />
                  <DetailItem label="Country" value={selected.country} />
                  <DetailItem label="Region" value={selected.region} />
                  <DetailItem label="Contract" value={selected.contractType} />
                  <DetailItem label="Seniority" value={selected.seniority} />
                  <DetailItem label="Salary" value={selected.salaryRange} />
                  <DetailItem label="Source" value={selected.source} />
                  <DetailItem label="Posted" value={selected.postedDate} />
                </div>

                <div>
                  <p className="text-xs text-gray-500 font-medium mb-2">Skills Required</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.skills.map((s) => (
                      <span key={s} className="badge badge-blue">{s}</span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
                  <span className="text-xs text-gray-500">Confidence:</span>
                  <div className="flex-1 h-2 bg-gray-100 rounded-full">
                    <div
                      className={`h-2 rounded-full ${selected.confidence >= 95 ? "bg-emerald-500" : selected.confidence >= 85 ? "bg-amber-500" : "bg-red-500"}`}
                      style={{ width: `${selected.confidence}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-gray-700">{selected.confidence}%</span>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-400 text-sm">
                Select a vacancy to view details
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] text-gray-400 uppercase font-semibold">{label}</p>
      <p className="text-sm text-gray-700">{value}</p>
    </div>
  );
}
