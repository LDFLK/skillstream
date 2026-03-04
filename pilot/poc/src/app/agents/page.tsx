"use client";

import Header from "@/components/layout/Header";
import { agentRuns, dataSources, kpiSummary } from "@/data/dummy";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Aggregate by source for chart
const sourceAgg = dataSources.map((ds) => ({
  name: ds.name,
  records: ds.records,
  reliability: ds.reliability,
}));

export default function AgentsPage() {
  const totalCollectedToday = agentRuns
    .filter((r) => r.timestamp.startsWith("2026-03-04"))
    .reduce((s, r) => s + r.recordsCollected, 0);
  const totalDuplicatesToday = agentRuns
    .filter((r) => r.timestamp.startsWith("2026-03-04"))
    .reduce((s, r) => s + r.duplicatesFound, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="Agent Management"
        subtitle="AI agent runs, data source monitoring, and quality metrics"
      />

      <div className="p-8 space-y-6">
        {/* KPI Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="stat-card">
            <p className="text-xs text-gray-500 font-medium">
              Collected Today
            </p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {totalCollectedToday}
            </p>
            <p className="text-xs text-gray-500 mt-1">records</p>
          </div>
          <div className="stat-card">
            <p className="text-xs text-gray-500 font-medium">
              Duplicates Removed
            </p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {totalDuplicatesToday}
            </p>
            <p className="text-xs text-emerald-600 mt-1">de-duplicated</p>
          </div>
          <div className="stat-card">
            <p className="text-xs text-gray-500 font-medium">
              Active Sources
            </p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {kpiSummary.dataSourcesActive}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              of {dataSources.length} configured
            </p>
          </div>
          <div className="stat-card">
            <p className="text-xs text-gray-500 font-medium">
              Avg Confidence
            </p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {kpiSummary.avgConfidence}%
            </p>
            <p className="text-xs text-emerald-600 mt-1">across all records</p>
          </div>
        </div>

        {/* Source Chart + Sources Table */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 chart-card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Records by Source
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={sourceAgg}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10 }}
                  angle={-20}
                  textAnchor="end"
                  height={60}
                />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar
                  dataKey="records"
                  fill="#3b82f6"
                  radius={[4, 4, 0, 0]}
                  name="Records"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Data Sources
            </h3>
            <div className="space-y-3">
              {dataSources.map((ds) => (
                <div
                  key={ds.name}
                  className="flex items-center gap-3"
                >
                  <span
                    className={`w-2 h-2 rounded-full flex-shrink-0 ${
                      ds.status === "active"
                        ? "bg-emerald-500"
                        : "bg-gray-400"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">
                      {ds.name}
                    </p>
                    <p className="text-[10px] text-gray-400">
                      {ds.type} &middot; {ds.records.toLocaleString()} records
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium text-gray-700">
                      {ds.reliability}%
                    </p>
                    <p className="text-[10px] text-gray-400">reliable</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Agent Run History */}
        <div className="chart-card">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">
            Recent Agent Runs
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="table-header">Run ID</th>
                  <th className="table-header">Timestamp</th>
                  <th className="table-header">Source</th>
                  <th className="table-header">Collected</th>
                  <th className="table-header">Duplicates</th>
                  <th className="table-header">PII Redacted</th>
                  <th className="table-header">Low Conf.</th>
                  <th className="table-header">Errors</th>
                  <th className="table-header">Status</th>
                  <th className="table-header">Duration</th>
                </tr>
              </thead>
              <tbody>
                {agentRuns.map((r) => (
                  <tr
                    key={r.id}
                    className="border-b border-gray-50 hover:bg-gray-50/50"
                  >
                    <td className="table-cell font-mono text-xs text-gray-400">
                      {r.id}
                    </td>
                    <td className="table-cell text-gray-600">{r.timestamp}</td>
                    <td className="table-cell font-medium text-gray-800">
                      {r.source}
                    </td>
                    <td className="table-cell font-medium">
                      {r.recordsCollected}
                    </td>
                    <td className="table-cell text-gray-500">
                      {r.duplicatesFound}
                    </td>
                    <td className="table-cell">
                      {r.piiRedacted > 0 ? (
                        <span className="badge badge-yellow">
                          {r.piiRedacted}
                        </span>
                      ) : (
                        <span className="text-gray-400">0</span>
                      )}
                    </td>
                    <td className="table-cell">
                      {r.lowConfidence > 0 ? (
                        <span className="text-amber-600 font-medium">
                          {r.lowConfidence}
                        </span>
                      ) : (
                        <span className="text-gray-400">0</span>
                      )}
                    </td>
                    <td className="table-cell">
                      {r.errors > 0 ? (
                        <span className="badge badge-red">{r.errors}</span>
                      ) : (
                        <span className="text-gray-400">0</span>
                      )}
                    </td>
                    <td className="table-cell">
                      <span
                        className={`badge ${
                          r.status === "success"
                            ? "badge-green"
                            : r.status === "partial"
                            ? "badge-yellow"
                            : "badge-red"
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="table-cell text-gray-500">{r.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Agent Pipeline Visualization */}
        <div className="chart-card">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">
            Data Pipeline Overview
          </h3>
          <div className="flex items-center justify-center gap-2 py-8 overflow-x-auto">
            <PipelineStep label="Sources" detail="18 active" color="bg-blue-500" />
            <Arrow />
            <PipelineStep label="AI Agent" detail="Collect & Parse" color="bg-violet-500" />
            <Arrow />
            <PipelineStep label="Extract" detail="Structured Fields" color="bg-indigo-500" />
            <Arrow />
            <PipelineStep label="Classify" detail="ISCO / Sectors" color="bg-purple-500" />
            <Arrow />
            <PipelineStep label="Quality" detail="De-dup & Validate" color="bg-amber-500" />
            <Arrow />
            <PipelineStep label="Store" detail="PostgreSQL" color="bg-emerald-500" />
            <Arrow />
            <PipelineStep label="Dashboards" detail="Analytics & API" color="bg-blue-600" />
          </div>
        </div>
      </div>
    </div>
  );
}

function PipelineStep({
  label,
  detail,
  color,
}: {
  label: string;
  detail: string;
  color: string;
}) {
  return (
    <div className="flex flex-col items-center">
      <div
        className={`w-16 h-16 rounded-xl ${color} flex items-center justify-center shadow-sm`}
      >
        <span className="text-white text-xs font-bold text-center leading-tight px-1">
          {label}
        </span>
      </div>
      <p className="text-[10px] text-gray-500 mt-1 text-center">{detail}</p>
    </div>
  );
}

function Arrow() {
  return (
    <svg
      className="w-6 h-6 text-gray-300 flex-shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M5 12h14m-4-4 4 4-4 4" />
    </svg>
  );
}
