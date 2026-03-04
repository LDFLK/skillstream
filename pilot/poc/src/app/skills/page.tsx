"use client";

import Header from "@/components/layout/Header";
import { skillsData, skillCategories, emergingRoles } from "@/data/dummy";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";

const GROWTH_COLORS = (g: number) =>
  g >= 30 ? "#ef4444" : g >= 20 ? "#f59e0b" : g >= 10 ? "#3b82f6" : "#6b7280";

export default function SkillsPage() {
  // Bubble data for scatter
  const bubbleData = skillsData.slice(0, 15).map((s) => ({
    x: s.demand,
    y: s.growth,
    z: s.demand,
    name: s.skill,
    category: s.category,
  }));

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Skills Analysis" subtitle="Demand trends, emerging skills, and skill cluster insights" />

      <div className="p-8 space-y-6">
        {/* Top Row: Demand Bar + Bubble */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Demand Bar Chart */}
          <div className="chart-card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Top 15 Skills by Demand</h3>
            <ResponsiveContainer width="100%" height={420}>
              <BarChart data={skillsData.slice(0, 15)} layout="vertical" margin={{ left: 140 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="skill" tick={{ fontSize: 11 }} width={140} />
                <Tooltip />
                <Bar dataKey="demand" radius={[0, 4, 4, 0]} name="Vacancies">
                  {skillsData.slice(0, 15).map((s, i) => (
                    <Cell key={i} fill={GROWTH_COLORS(s.growth)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-4 mt-2 text-[10px] text-gray-500">
              <span className="flex items-center gap-1"><span className="w-3 h-2 rounded bg-red-500" /> &ge;30% growth</span>
              <span className="flex items-center gap-1"><span className="w-3 h-2 rounded bg-amber-500" /> 20-30%</span>
              <span className="flex items-center gap-1"><span className="w-3 h-2 rounded bg-blue-500" /> 10-20%</span>
              <span className="flex items-center gap-1"><span className="w-3 h-2 rounded bg-gray-500" /> &lt;10%</span>
            </div>
          </div>

          {/* Demand vs Growth Scatter */}
          <div className="chart-card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Demand vs Growth Rate</h3>
            <ResponsiveContainer width="100%" height={420}>
              <ScatterChart margin={{ bottom: 20, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" dataKey="x" name="Demand" tick={{ fontSize: 11 }} label={{ value: "Demand (vacancies)", position: "insideBottom", offset: -10, fontSize: 11 }} />
                <YAxis type="number" dataKey="y" name="Growth %" tick={{ fontSize: 11 }} label={{ value: "Growth %", angle: -90, position: "insideLeft", fontSize: 11 }} />
                <ZAxis type="number" dataKey="z" range={[80, 400]} />
                <Tooltip
                  content={({ payload }) => {
                    if (!payload?.length) return null;
                    const d = payload[0].payload;
                    return (
                      <div className="bg-white shadow-lg rounded-lg px-3 py-2 border text-xs">
                        <p className="font-semibold">{d.name}</p>
                        <p className="text-gray-500">Demand: {d.x} | Growth: {d.y}%</p>
                      </div>
                    );
                  }}
                />
                <Scatter data={bubbleData}>
                  {bubbleData.map((s, i) => (
                    <Cell key={i} fill={GROWTH_COLORS(s.y)} fillOpacity={0.7} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Row 2: Skill Categories Radar + Emerging Roles */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Skill Categories */}
          <div className="lg:col-span-2 chart-card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Skill Categories</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Radar */}
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={skillCategories.slice(0, 8)} cx="50%" cy="50%" outerRadius="70%">
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="category" tick={{ fontSize: 10 }} />
                  <PolarRadiusAxis tick={{ fontSize: 9 }} />
                  <Radar dataKey="totalDemand" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.15} name="Total Demand" />
                </RadarChart>
              </ResponsiveContainer>

              {/* Category Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="table-header">Category</th>
                      <th className="table-header">Demand</th>
                      <th className="table-header">Growth</th>
                    </tr>
                  </thead>
                  <tbody>
                    {skillCategories.map((c) => (
                      <tr key={c.category} className="border-b border-gray-50">
                        <td className="table-cell font-medium text-gray-800">{c.category}</td>
                        <td className="table-cell">{c.totalDemand.toLocaleString()}</td>
                        <td className="table-cell">
                          <span className={`badge ${c.avgGrowth >= 25 ? "badge-red" : c.avgGrowth >= 15 ? "badge-yellow" : "badge-blue"}`}>
                            +{c.avgGrowth}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Emerging Roles */}
          <div className="chart-card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Emerging Roles</h3>
            <p className="text-xs text-gray-400 mb-4">New role signals detected by Gen-AI</p>
            <div className="space-y-4">
              {emergingRoles.map((r) => (
                <div key={r.title} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {r.mentions}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800">{r.title}</p>
                    <p className="text-xs text-gray-500">{r.sector}</p>
                  </div>
                  <span className="badge badge-green text-[10px]">+{r.weeklyGrowth}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full Skills Table */}
        <div className="chart-card">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Complete Skills Demand Table</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="table-header">#</th>
                  <th className="table-header">Skill</th>
                  <th className="table-header">Category</th>
                  <th className="table-header">Demand</th>
                  <th className="table-header">Growth</th>
                  <th className="table-header">Trend</th>
                </tr>
              </thead>
              <tbody>
                {skillsData.map((s, i) => (
                  <tr key={s.skill} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="table-cell text-gray-400">{i + 1}</td>
                    <td className="table-cell font-medium text-gray-900">{s.skill}</td>
                    <td className="table-cell"><span className="badge badge-gray">{s.category}</span></td>
                    <td className="table-cell">{s.demand.toLocaleString()}</td>
                    <td className="table-cell">
                      <span className={`font-medium ${s.growth >= 25 ? "text-red-600" : s.growth >= 15 ? "text-amber-600" : "text-blue-600"}`}>
                        +{s.growth}%
                      </span>
                    </td>
                    <td className="table-cell">
                      <div className="w-16 h-4 flex items-end gap-px">
                        {[40, 55, 48, 65, 72, 68, 80, 85].map((h, j) => (
                          <div key={j} className="flex-1 bg-primary-400 rounded-t-sm" style={{ height: `${h}%` }} />
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
