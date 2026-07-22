"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { topIpos2025 } from "../../data/flow-data";

const tooltipStyle = { background: "var(--color-graphite)", border: "1px solid var(--color-rule-dark)", borderRadius: "var(--radius-sm)", color: "var(--color-on-dark)", fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)" };

export function IpoChart() {
  return <div className="sector-chart" role="img" aria-label="Largest VC-backed US IPO exit values in 2025"><ResponsiveContainer width="100%" height="100%"><BarChart data={topIpos2025} margin={{ top: 8, right: 8, left: -16, bottom: 8 }}><CartesianGrid stroke="var(--color-rule)" vertical={false} /><XAxis dataKey="company" tick={{ fill: "var(--color-ink-4)", fontSize: 10 }} axisLine={false} tickLine={false} interval={0} angle={-18} textAnchor="end" height={64} /><YAxis tickFormatter={(value) => `$${value}B`} tick={{ fill: "var(--color-ink-4)", fontSize: 11 }} axisLine={false} tickLine={false} /><Tooltip contentStyle={tooltipStyle} formatter={(value) => [`$${Number(value).toFixed(1)}B`, "Exit value"]} /><Bar dataKey="exitValueB" fill="var(--color-accent)" maxBarSize={42} /></BarChart></ResponsiveContainer></div>;
}
