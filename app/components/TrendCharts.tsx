"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { aiFlow, annualFlows, globalEvents } from "../../data/flow-data";

const tooltipStyle = {
  background: "var(--color-graphite)",
  border: "1px solid var(--color-rule-dark)",
  borderRadius: "var(--radius-md)",
  color: "var(--color-paper)",
  fontFamily: "var(--font-mono)",
  fontSize: "var(--text-xs)",
};

export function TwentyYearChart() {
  return (
    <div className="chart-wrap" role="img" aria-label="Global and US venture capital deal value from 2006 to 2025">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={annualFlows} margin={{ top: 12, right: 8, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="globalFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-accent)" stopOpacity={0.18} />
              <stop offset="100%" stopColor="var(--color-accent)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--color-rule)" vertical={false} />
          <XAxis dataKey="year" tick={{ fill: "var(--color-ink-4)", fontSize: 11 }} axisLine={false} tickLine={false} minTickGap={22} />
          <YAxis tick={{ fill: "var(--color-ink-4)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}B`} />
          <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`$${Number(value).toFixed(2)}B`]} />
          {globalEvents.map((event) => (
            <ReferenceLine
              key={event.code}
              x={event.year}
              stroke="var(--color-warning)"
              strokeDasharray="3 5"
              strokeOpacity={0.6}
              label={{ value: event.code, position: "insideTopLeft", fill: "var(--color-warning)", fontSize: 9 }}
            />
          ))}
          <Area type="monotone" dataKey="globalDealValueB" name="Global" stroke="var(--color-accent)" fill="url(#globalFill)" strokeWidth={2} />
          <Line type="monotone" dataKey="usDealValueB" name="US" stroke="var(--color-ink)" strokeWidth={2} dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function AiConcentrationChart() {
  return (
    <div className="chart-wrap compact" role="img" aria-label="Selected US AI and machine learning venture-share checkpoints from 2015 to 2025">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={aiFlow} margin={{ top: 12, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid stroke="var(--color-rule-dark)" vertical={false} />
          <XAxis dataKey="year" tick={{ fill: "var(--color-paper-3)", fontSize: 11 }} axisLine={false} tickLine={false} minTickGap={20} />
          <YAxis tick={{ fill: "var(--color-paper-3)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(value) => `${value}%`} domain={[0, 100]} />
          <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${Number(value).toFixed(1)}%`, "AI share"]} />
          <Line type="monotone" dataKey="share" name="AI share" stroke="var(--color-accent-soft)" strokeWidth={2.5} dot={{ fill: "var(--color-graphite)", stroke: "var(--color-accent-soft)", r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
