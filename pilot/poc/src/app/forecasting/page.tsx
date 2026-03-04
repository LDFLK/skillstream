"use client";

import Header from "@/components/layout/Header";
import {
  monthlyTrends,
  forecastData,
  sectorForecasts,
  anomalyAlerts,
} from "@/data/dummy";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  BarChart,
  Bar,
  Cell,
  Legend,
  ReferenceLine,
} from "recharts";

// Merge historical + forecast
const combinedData = [
  ...monthlyTrends.slice(-4).map((m) => ({
    month: m.month,
    actual: m.total,
    forecast: null as number | null,
    lower: null as number | null,
    upper: null as number | null,
  })),
  ...forecastData,
];

export default function ForecastingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="Forecasting & Alerts"
        subtitle="Demand projections, nowcasting, and anomaly detection"
      />

      <div className="p-8 space-y-6">
        {/* Forecast Chart */}
        <div className="chart-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-700">
              Total Vacancy Forecast (6 Months)
            </h3>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <span className="w-3 h-0.5 bg-primary-600" /> Actual
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-0.5 bg-primary-400 border-dashed" style={{ borderTop: "2px dashed #60a5fa" }} /> Forecast
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-2 bg-primary-100 rounded" /> 80% CI
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={combinedData}>
              <defs>
                <linearGradient id="gCI" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} domain={[8000, 17000]} />
              <Tooltip />
              <ReferenceLine x="Mar 2026" stroke="#94a3b8" strokeDasharray="3 3" label={{ value: "Now", position: "top", fontSize: 10 }} />
              <Area type="monotone" dataKey="upper" stroke="none" fill="url(#gCI)" name="Upper CI" />
              <Area type="monotone" dataKey="lower" stroke="none" fill="#ffffff" name="Lower CI" />
              <Line type="monotone" dataKey="actual" stroke="#1d4ed8" strokeWidth={2.5} dot={{ r: 4 }} name="Actual" connectNulls={false} />
              <Line type="monotone" dataKey="forecast" stroke="#60a5fa" strokeWidth={2} strokeDasharray="6 3" dot={{ r: 3 }} name="Forecast" connectNulls={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Sector Forecasts + Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sector Forecasts */}
          <div className="lg:col-span-2 chart-card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Sector-Level Forecasts
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="table-header">Sector</th>
                    <th className="table-header">Current</th>
                    <th className="table-header">3-Month</th>
                    <th className="table-header">6-Month</th>
                    <th className="table-header">Trend</th>
                    <th className="table-header">Change</th>
                  </tr>
                </thead>
                <tbody>
                  {sectorForecasts.map((s) => {
                    const change6m = (
                      ((s.forecast6m - s.current) / s.current) *
                      100
                    ).toFixed(1);
                    return (
                      <tr
                        key={s.sector}
                        className="border-b border-gray-50 hover:bg-gray-50/50"
                      >
                        <td className="table-cell font-medium text-gray-900">
                          {s.sector}
                        </td>
                        <td className="table-cell">
                          {s.current.toLocaleString()}
                        </td>
                        <td className="table-cell font-medium">
                          {s.forecast3m.toLocaleString()}
                        </td>
                        <td className="table-cell font-medium">
                          {s.forecast6m.toLocaleString()}
                        </td>
                        <td className="table-cell">
                          <span
                            className={`badge ${
                              s.trend === "rising"
                                ? "badge-green"
                                : s.trend === "stable"
                                ? "badge-blue"
                                : "badge-red"
                            }`}
                          >
                            {s.trend === "rising"
                              ? "Rising"
                              : s.trend === "stable"
                              ? "Stable"
                              : "Declining"}
                          </span>
                        </td>
                        <td className="table-cell">
                          <span
                            className={`text-sm font-medium ${
                              Number(change6m) > 0
                                ? "text-emerald-600"
                                : "text-red-600"
                            }`}
                          >
                            {Number(change6m) > 0 ? "+" : ""}
                            {change6m}%
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mini forecast bars */}
            <div className="mt-6">
              <h4 className="text-xs font-semibold text-gray-500 uppercase mb-3">
                6-Month Projection by Sector
              </h4>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={sectorForecasts}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="sector" tick={{ fontSize: 10 }} angle={-15} textAnchor="end" height={60} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="current" fill="#93c5fd" name="Current" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="forecast6m" fill="#3b82f6" name="6-Month Forecast" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Anomaly Alerts */}
          <div className="chart-card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Anomaly Alerts
            </h3>
            <div className="space-y-3">
              {anomalyAlerts.map((a) => (
                <div
                  key={a.id}
                  className={`p-3 rounded-lg border ${
                    a.severity === "high"
                      ? "border-red-200 bg-red-50"
                      : a.severity === "medium"
                      ? "border-amber-200 bg-amber-50"
                      : "border-blue-200 bg-blue-50"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        a.severity === "high"
                          ? "bg-red-500"
                          : a.severity === "medium"
                          ? "bg-amber-500"
                          : "bg-blue-500"
                      } ${!a.acknowledged ? "animate-pulse" : ""}`}
                    />
                    <span
                      className={`text-xs font-semibold uppercase ${
                        a.severity === "high"
                          ? "text-red-700"
                          : a.severity === "medium"
                          ? "text-amber-700"
                          : "text-blue-700"
                      }`}
                    >
                      {a.type === "surge"
                        ? "Surge"
                        : a.type === "decline"
                        ? "Decline"
                        : "New Signal"}
                    </span>
                    <span className="text-[10px] text-gray-400 ml-auto">
                      {a.date}
                    </span>
                  </div>
                  <p
                    className={`text-xs ${
                      a.severity === "high"
                        ? "text-red-700"
                        : a.severity === "medium"
                        ? "text-amber-700"
                        : "text-blue-700"
                    }`}
                  >
                    {a.message}
                  </p>
                  {!a.acknowledged && (
                    <button className="mt-2 text-[10px] text-gray-500 hover:text-gray-700 underline">
                      Acknowledge
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
