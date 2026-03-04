"use client";

import Header from "@/components/layout/Header";
import { regionalData, overseasData, sectorData } from "@/data/dummy";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const REGION_COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#06b6d4", "#84cc16", "#f97316"];

export default function RegionsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Regional Analysis" subtitle="Vacancy distribution across provinces and overseas destinations" />

      <div className="p-8 space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="stat-card">
            <p className="text-xs text-gray-500 font-medium">Domestic Vacancies</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">8,214</p>
            <p className="text-xs text-gray-500 mt-1">Across 9 provinces</p>
          </div>
          <div className="stat-card">
            <p className="text-xs text-gray-500 font-medium">Overseas Vacancies</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">4,633</p>
            <p className="text-xs text-gray-500 mt-1">8 destination countries</p>
          </div>
          <div className="stat-card">
            <p className="text-xs text-gray-500 font-medium">Highest Growth Region</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">Northern</p>
            <p className="text-xs text-emerald-600 mt-1">+15.8% (construction-led)</p>
          </div>
        </div>

        {/* Domestic Provinces */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Bar Chart */}
          <div className="lg:col-span-2 chart-card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Vacancies by Province</h3>
            <ResponsiveContainer width="100%" height={380}>
              <BarChart data={regionalData} margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="region" tick={{ fontSize: 10 }} angle={-25} textAnchor="end" height={80} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="vacancies" radius={[4, 4, 0, 0]} name="Vacancies">
                  {regionalData.map((_, i) => (
                    <Cell key={i} fill={REGION_COLORS[i % REGION_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Province Share Pie */}
          <div className="chart-card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Province Share</h3>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={regionalData} cx="50%" cy="50%" outerRadius={100} dataKey="vacancies" nameKey="region" label={({ name, share }) => `${share}%`}>
                  {regionalData.map((_, i) => (
                    <Cell key={i} fill={REGION_COLORS[i % REGION_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            {/* Mini legend */}
            <div className="space-y-1.5 mt-2">
              {regionalData.slice(0, 5).map((r, i) => (
                <div key={r.region} className="flex items-center gap-2 text-xs">
                  <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: REGION_COLORS[i] }} />
                  <span className="text-gray-600 flex-1 truncate">{r.region}</span>
                  <span className="text-gray-500">{r.share}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Province Detail Table */}
        <div className="chart-card">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Province Details</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="table-header">Province</th>
                  <th className="table-header">Vacancies</th>
                  <th className="table-header">Share</th>
                  <th className="table-header">Growth</th>
                  <th className="table-header">Top Sector</th>
                  <th className="table-header">Demand Bar</th>
                </tr>
              </thead>
              <tbody>
                {regionalData.map((r, i) => (
                  <tr key={r.region} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="table-cell">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: REGION_COLORS[i] }} />
                        <span className="font-medium text-gray-900">{r.region}</span>
                      </div>
                    </td>
                    <td className="table-cell font-medium">{r.vacancies.toLocaleString()}</td>
                    <td className="table-cell text-gray-500">{r.share}%</td>
                    <td className="table-cell">
                      <span className={`badge ${r.growth >= 10 ? "badge-green" : r.growth >= 0 ? "badge-blue" : "badge-red"}`}>
                        {r.growth > 0 ? "+" : ""}{r.growth}%
                      </span>
                    </td>
                    <td className="table-cell"><span className="badge badge-gray">{r.topSector}</span></td>
                    <td className="table-cell w-32">
                      <div className="w-full h-2 bg-gray-100 rounded-full">
                        <div className="h-2 rounded-full" style={{ width: `${r.share * 2.6}%`, backgroundColor: REGION_COLORS[i] }} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Overseas Destinations */}
        <div className="chart-card">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Overseas Destinations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {overseasData.map((o) => (
              <div key={o.country} className="border border-gray-100 rounded-lg p-4 hover:shadow-sm transition-shadow">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{o.flag}</span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{o.country}</p>
                    <p className="text-xs text-gray-500">{o.topSector}</p>
                  </div>
                </div>
                <div className="flex items-end justify-between">
                  <p className="text-xl font-bold text-gray-900">{o.vacancies.toLocaleString()}</p>
                  <span className={`badge ${o.growth >= 0 ? "badge-green" : "badge-red"}`}>
                    {o.growth > 0 ? "+" : ""}{o.growth}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
