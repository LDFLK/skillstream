"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import { users, auditLog } from "@/data/dummy";

type Tab = "users" | "audit" | "system";

export default function SettingsPage() {
  const [tab, setTab] = useState<Tab>("users");

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Settings & Administration" subtitle="User management, audit logs, and system configuration" />

      <div className="p-8 space-y-6">
        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {(["users", "audit", "system"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                tab === t
                  ? "bg-white text-primary-700 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {t === "users" ? "Users & Roles" : t === "audit" ? "Audit Log" : "System"}
            </button>
          ))}
        </div>

        {/* Users Tab */}
        {tab === "users" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="stat-card">
                <p className="text-xs text-gray-500 font-medium">Total Users</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{users.length}</p>
              </div>
              <div className="stat-card">
                <p className="text-xs text-gray-500 font-medium">Active Users</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{users.filter((u) => u.status === "active").length}</p>
              </div>
              <div className="stat-card">
                <p className="text-xs text-gray-500 font-medium">Roles Defined</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{new Set(users.map((u) => u.role)).size}</p>
              </div>
            </div>

            <div className="chart-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-700">User Accounts (RBAC)</h3>
                <button className="px-3 py-1.5 bg-primary-600 text-white text-xs font-medium rounded-lg hover:bg-primary-700 transition-colors">
                  + Add User
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="table-header">Name</th>
                      <th className="table-header">Email</th>
                      <th className="table-header">Role</th>
                      <th className="table-header">Status</th>
                      <th className="table-header">Last Login</th>
                      <th className="table-header">MFA</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                        <td className="table-cell">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-semibold">
                              {u.name.split(" ").map((n) => n[0]).join("")}
                            </div>
                            <span className="font-medium text-gray-900">{u.name}</span>
                          </div>
                        </td>
                        <td className="table-cell text-gray-500">{u.email}</td>
                        <td className="table-cell">
                          <span className={`badge ${
                            u.role === "Super Admin" ? "badge-red" :
                            u.role === "Admin" ? "badge-yellow" :
                            u.role === "Analyst" ? "badge-blue" :
                            u.role === "Employer" ? "badge-green" : "badge-gray"
                          }`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="table-cell">
                          <span className={`badge ${u.status === "active" ? "badge-green" : "badge-gray"}`}>
                            {u.status}
                          </span>
                        </td>
                        <td className="table-cell text-gray-500">{u.lastLogin}</td>
                        <td className="table-cell">
                          {u.role.includes("Admin") ? (
                            <span className="badge badge-green">Enabled</span>
                          ) : (
                            <span className="text-gray-400 text-xs">Optional</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Audit Tab */}
        {tab === "audit" && (
          <div className="chart-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-700">Audit Trail</h3>
              <span className="text-xs text-gray-400">Immutable, timestamped log of all system actions</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="table-header">Timestamp</th>
                    <th className="table-header">User</th>
                    <th className="table-header">Action</th>
                    <th className="table-header">Detail</th>
                    <th className="table-header">IP Address</th>
                  </tr>
                </thead>
                <tbody>
                  {auditLog.map((a) => (
                    <tr key={a.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                      <td className="table-cell font-mono text-xs text-gray-500">{a.timestamp}</td>
                      <td className="table-cell font-medium text-gray-800">{a.user}</td>
                      <td className="table-cell">
                        <span className={`badge ${
                          a.action === "LOGIN" ? "badge-blue" :
                          a.action === "EXPORT" ? "badge-yellow" :
                          a.action === "CREATE" ? "badge-green" :
                          a.action === "AGENT_RUN" ? "badge-gray" :
                          a.action === "CONFIG" ? "badge-red" : "badge-gray"
                        }`}>
                          {a.action}
                        </span>
                      </td>
                      <td className="table-cell text-gray-600 max-w-xs truncate">{a.detail}</td>
                      <td className="table-cell font-mono text-xs text-gray-400">{a.ip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* System Tab */}
        {tab === "system" && (
          <div className="space-y-6">
            <div className="chart-card">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">System Configuration</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ConfigItem label="Platform Version" value="1.0.0-poc" />
                <ConfigItem label="Deployment" value="Lanka Government Cloud (LGC)" />
                <ConfigItem label="Database" value="PostgreSQL 16 + pgvector" />
                <ConfigItem label="AI/LLM Engine" value="LangChain + LlamaIndex" />
                <ConfigItem label="Agent Schedule" value="Every 6 hours (configurable)" />
                <ConfigItem label="Data Retention" value="36 months" />
                <ConfigItem label="Encryption (Transit)" value="TLS 1.3" />
                <ConfigItem label="Encryption (At Rest)" value="AES-256" />
                <ConfigItem label="Authentication" value="Keycloak (OIDC/SAML)" />
                <ConfigItem label="Languages" value="English, Sinhala, Tamil" />
                <ConfigItem label="PDPA Compliance" value="Enabled — PII redaction active" />
                <ConfigItem label="Accessibility" value="WCAG 2.1 AA" />
              </div>
            </div>

            <div className="chart-card">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">API & Interoperability</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ConfigItem label="API Standard" value="REST + GraphQL (OpenAPI 3.0)" />
                <ConfigItem label="Export Formats" value="JSON, CSV, Parquet" />
                <ConfigItem label="Taxonomy" value="ISCO-08, National Occupation Codes" />
                <ConfigItem label="Open Source License" value="Apache 2.0 (pending TVEC decision)" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ConfigItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start gap-4">
      <p className="text-xs text-gray-500 font-medium w-40 flex-shrink-0">{label}</p>
      <p className="text-sm text-gray-800 font-medium">{value}</p>
    </div>
  );
}
