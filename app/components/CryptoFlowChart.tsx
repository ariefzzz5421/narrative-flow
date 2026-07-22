"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { cryptoCategories2026 } from "../../data/flow-data";

const tooltipStyle = { background: "var(--color-graphite)", border: "1px solid var(--color-rule-dark)", borderRadius: "var(--radius-sm)", color: "var(--color-on-dark)", fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)" };

export function CryptoFlowChart() {
  return <div className="sector-chart" role="img" aria-label="Global crypto startup funding categories in Q1 2026"><ResponsiveContainer width="100%" height="100%"><BarChart data={cryptoCategories2026} layout="vertical" margin={{ top: 8, right: 24, left: 12, bottom: 8 }}><CartesianGrid stroke="var(--color-rule)" horizontal={false} /><XAxis type="number" tickFormatter={(value) => `$${value}B`} tick={{ fill: "var(--color-ink-4)", fontSize: 11 }} axisLine={false} tickLine={false} /><YAxis type="category" dataKey="sector" width={138} tick={{ fill: "var(--color-ink-3)", fontSize: 11 }} axisLine={false} tickLine={false} /><Tooltip contentStyle={tooltipStyle} formatter={(value) => [`$${Number(value).toFixed(2)}B`, "Capital"]} /><Bar dataKey="valueB" fill="var(--color-accent)" maxBarSize={30} /></BarChart></ResponsiveContainer></div>;
}
