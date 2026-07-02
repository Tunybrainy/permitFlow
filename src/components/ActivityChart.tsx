

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { day: "Mon", newApps: 100, closed: 60 },
  { day: "Tue", newApps: 140, closed: 80 },
  { day: "Wed", newApps: 120, closed: 50 },
  { day: "Thu", newApps: 170, closed: 90 },
  { day: "Fri", newApps: 130, closed: 70 },
  { day: "Sat", newApps: 190, closed: 100 },
  { day: "Sun", newApps: 160, closed: 80 },
]

const chartConfig = {
  newApps: {
    label: "New Apps",
    color: "#4338CA",
  },
  closed: {
    label: "Closed",
    color: "#94a3b8",
  },
}

export function PermitTrendsChart() {
  return (
    <div className="lg:col-span-2 rounded-2xl bg-surface-container-lowest p-4 md:p-6 lg:p-8 ring-1 ring-outline-variant/10 overflow-hidden">
      {/* Header */}
      <div className="mb-6 md:mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h4 className="text-xl font-bold tracking-tight">
            Permit Trends
          </h4>

          <p className="text-sm text-on-surface-variant">
            Daily application volume vs. completions
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-primary" />

            <span className="text-[10px] font-bold uppercase tracking-tighter text-on-surface-variant">
              New Apps
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-secondary" />

            <span className="text-[10px] font-bold uppercase tracking-tighter text-on-surface-variant">
              Closed
            </span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <ChartContainer config={chartConfig} className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient
                id="fillNewApps"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#4338CA"
                  stopOpacity={0.3}
                />

                <stop
                  offset="100%"
                  stopColor="#4338CA"
                  stopOpacity={0}
                />
              </linearGradient>

              <linearGradient
                id="fillClosed"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#94a3b8"
                  stopOpacity={0.3}
                />

                <stop
                  offset="100%"
                  stopColor="#94a3b8"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              strokeOpacity={0.1}
            />

            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              tick={{
                fontSize: 10,
                fontWeight: 700,
              }}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              tick={{
                fontSize: 10,
                fontWeight: 700,
              }}
            />

            <Tooltip
              cursor={false}
              content={<ChartTooltipContent />}
            />

            {/* Closed */}
            <Area
              type="monotone"
              dataKey="closed"
              stroke="#94a3b8"
              strokeWidth={2}
              fill="url(#fillClosed)"
            />

            {/* New Apps */}
            <Area
              type="monotone"
              dataKey="newApps"
              stroke="#4338CA"
              strokeWidth={3}
              fill="url(#fillNewApps)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  )
}