"use client";

import Header from "@/components/layout/Header";
import {
  kpiSummary,
  monthlyTrends,
  sectorData,
  skillsData,
  regionalData,
  contractTypes,
  vacancies,
  anomalyAlerts,
  seniorityData,
} from "@/data/dummy";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const PIE_COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function DashboardPage() {
  const unresolvedAlerts = anomalyAlerts.filter((a) => !a.acknowledged);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="Dashboard"
        subtitle="National Labour Market Intelligence — Real-time Overview"
      />

      <div className="p-8 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard
            label="Total Active Vacancies"
            value={kpiSummary.totalVacancies.toLocaleString()}
            change={`+${kpiSummary.vacancyGrowthPct}%`}
            positive
            icon="briefcase"
          />
          <KpiCard
            label="Active Employers"
            value={kpiSummary.activeEmployers.toLocaleString()}
            change={`+${kpiSummary.employerGrowthPct}%`}
            positive
            icon="building"
          />
          <KpiCard
            label="Skills Identified"
            value={kpiSummary.skillsIdentified.toLocaleString()}
            change="24 sectors tracked"
            neutral
            icon="chart"
          />
          <KpiCard
            label="Avg. Confidence Score"
            value={`${kpiSummary.avgConfidence}%`}
            change={`${kpiSummary.dataSourcesActive} active sources`}
            neutral
            icon="check"
          />
        </div>

        {/* Alerts Banner */}
        {unresolvedAlerts.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-amber-800">
                {unresolvedAlerts.length} Unresolved Alert
                {unresolvedAlerts.length > 1 ? "s" : ""}
              </span>
            </div>
            <div className="space-y-1">
              {unresolvedAlerts.map((a) => (
                <p key={a.id} className="text-xs text-amber-700">
                  {a.message}
                </p>
              ))}
            </div>
          </div>
        )}

        {/* Row 1: Vacancy Trend + Sector Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Vacancy Trend (2/3 width) */}
          <div className="lg:col-span-2 chart-card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Vacancy Trend (12 Months)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyTrends}>
                <defs>
                  <linearGradient id="gDom" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gOvs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="domestic"
                  stackId="1"
                  stroke="#3b82f6"
                  fill="url(#gDom)"
                  name="Domestic"
                />
                <Area
                  type="monotone"
                  dataKey="overseas"
                  stackId="1"
                  stroke="#10b981"
                  fill="url(#gOvs)"
                  name="Overseas"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Sector Pie (1/3 width) */}
          <div className="chart-card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              By Sector
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={sectorData.slice(0, 5)}
                  cx="50%"
                  cy="45%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="vacancies"
                  nameKey="sector"
                >
                  {sectorData.slice(0, 5).map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i]} />
                  ))}
                </Pie>
                <Legend
                  verticalAlign="bottom"
                  iconSize={8}
                  wrapperStyle={{ fontSize: 11 }}
                />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Row 2: Top Skills + Contract Type + Seniority */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Top Skills */}
          <div className="lg:col-span-2 chart-card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Top 10 Skills in Demand
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={skillsData.slice(0, 10)}
                layout="vertical"
                margin={{ left: 120 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis
                  type="category"
                  dataKey="skill"
                  tick={{ fontSize: 11 }}
                  width={120}
                />
                <Tooltip />
                <Bar dataKey="demand" fill="#3b82f6" radius={[0, 4, 4, 0]} name="Demand" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Contract + Seniority stacked */}
          <div className="space-y-6">
            <div className="chart-card">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Contract Type
              </h3>
              <div className="space-y-2">
                {contractTypes.map((ct) => (
                  <div key={ct.type}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">{ct.type}</span>
                      <span className="text-gray-500">{ct.share}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full">
                      <div
                        className="h-2 bg-primary-500 rounded-full"
                        style={{ width: `${ct.share}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="chart-card">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Seniority Level
              </h3>
              <div className="space-y-2">
                {seniorityData.slice(0, 4).map((s) => (
                  <div key={s.level}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">{s.level}</span>
                      <span className="text-gray-500">{s.share}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full">
                      <div
                        className="h-2 bg-emerald-500 rounded-full"
                        style={{ width: `${s.share}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Row 3: Regional Top + Recent Vacancies */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Regional */}
          <div className="chart-card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Top Regions
            </h3>
            <div className="space-y-3">
              {regionalData.slice(0, 6).map((r) => (
                <div key={r.region} className="flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">
                      {r.region}
                    </p>
                    <p className="text-xs text-gray-500">
                      {r.vacancies.toLocaleString()} vacancies
                    </p>
                  </div>
                  <span
                    className={`badge ${
                      r.growth >= 10
                        ? "badge-green"
                        : r.growth >= 0
                        ? "badge-blue"
                        : "badge-red"
                    }`}
                  >
                    {r.growth > 0 ? "+" : ""}
                    {r.growth}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Vacancies Table */}
          <div className="lg:col-span-2 chart-card overflow-hidden">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Latest Vacancies
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="table-header">Title</th>
                    <th className="table-header">Company</th>
                    <th className="table-header">Sector</th>
                    <th className="table-header">Location</th>
                    <th className="table-header">Conf.</th>
                  </tr>
                </thead>
                <tbody>
                  {vacancies.slice(0, 8).map((v) => (
                    <tr
                      key={v.id}
                      className="border-b border-gray-50 hover:bg-gray-50/50"
                    >
                      <td className="table-cell font-medium text-gray-900">
                        {v.title}
                      </td>
                      <td className="table-cell">{v.company}</td>
                      <td className="table-cell">
                        <span className="badge badge-blue">{v.sector}</span>
                      </td>
                      <td className="table-cell text-gray-500">
                        {v.country === "Sri Lanka" ? v.region : v.country}
                      </td>
                      <td className="table-cell">
                        <span
                          className={`badge ${
                            v.confidence >= 95
                              ? "badge-green"
                              : v.confidence >= 85
                              ? "badge-yellow"
                              : "badge-red"
                          }`}
                        >
                          {v.confidence}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- KPI Card Component ---
function KpiCard({
  label,
  value,
  change,
  positive,
  neutral,
  icon,
}: {
  label: string;
  value: string;
  change: string;
  positive?: boolean;
  neutral?: boolean;
  icon: string;
}) {
  const iconBg =
    icon === "briefcase"
      ? "bg-blue-50 text-blue-600"
      : icon === "building"
      ? "bg-emerald-50 text-emerald-600"
      : icon === "chart"
      ? "bg-violet-50 text-violet-600"
      : "bg-amber-50 text-amber-600";

  return (
    <div className="stat-card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-gray-500 font-medium">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg}`}>
          {icon === "briefcase" && (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /></svg>
          )}
          {icon === "building" && (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22v-4h6v4" /><path d="M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01M8 14h.01M16 14h.01M12 14h.01" /></svg>
          )}
          {icon === "chart" && (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3v18h18" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" /></svg>
          )}
          {icon === "check" && (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
          )}
        </div>
      </div>
      <p
        className={`text-xs mt-2 font-medium ${
          neutral
            ? "text-gray-500"
            : positive
            ? "text-emerald-600"
            : "text-red-600"
        }`}
      >
        {change}
      </p>
    </div>
  );
}
