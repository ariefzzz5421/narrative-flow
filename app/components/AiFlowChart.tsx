"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { aiFlow } from "../../data/flow-data";

const tooltipStyle = { background: "var(--color-graphite)", border: "1px solid var(--color-rule-dark)", borderRadius: "var(--radius-sm)", color: "var(--color-on-dark)", fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)" };

export function AiFlowChart() {
  return <div className="sector-chart" role="img" aria-label="US AI venture value and share checkpoints from 2015 through H1 2026"><ResponsiveContainer width="100%" height="100%"><LineChart data={aiFlow} margin={{ top: 16, right: 12, left: -14, bottom: 4 }}><CartesianGrid stroke="var(--color-rule)" vertical={false} /><XAxis dataKey="year" tick={{ fill: "var(--color-ink-4)", fontSize: 11 }} axisLine={false} tickLine={false} /><YAxis yAxisId="share" domain={[0, 100]} tickFormatter={(value) => `${value}%`} tick={{ fill: "var(--color-ink-4)", fontSize: 11 }} axisLine={false} tickLine={false} /><YAxis yAxisId="value" orientation="right" tickFormatter={(value) => `$${value}B`} tick={{ fill: "var(--color-ink-4)", fontSize: 11 }} axisLine={false} tickLine={false} /><Tooltip contentStyle={tooltipStyle} formatter={(value, name) => [name === "AI share" ? `${Number(value).toFixed(1)}%` : `$${Number(value).toFixed(1)}B`, name]} /><Line yAxisId="share" type="monotone" dataKey="share" name="AI share" stroke="var(--color-accent)" strokeWidth={3} dot={{ fill: "var(--color-paper)", stroke: "var(--color-accent)", strokeWidth: 2, r: 4 }} /><Line yAxisId="value" type="monotone" dataKey="valueB" name="AI value" stroke="var(--color-ink-3)" strokeWidth={2} strokeDasharray="5 5" dot={false} /></LineChart></ResponsiveContainer></div>;
}
