import * as React from "react"
import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Cell,
  Label,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts"
import type { LabelProps } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const visits = [
  { month: "Jan", desktop: 1860, mobile: 800, tablet: 320 },
  { month: "Feb", desktop: 3050, mobile: 2000, tablet: 410 },
  { month: "Mar", desktop: 2370, mobile: 1200, tablet: 380 },
  { month: "Apr", desktop: 730, mobile: 1900, tablet: 290 },
  { month: "May", desktop: 2090, mobile: 1300, tablet: 450 },
  { month: "Jun", desktop: 2140, mobile: 1600, tablet: 520 },
]

const config = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-2)" },
  tablet: { label: "Tablet", color: "var(--chart-3)" },
} satisfies ChartConfig

const signups = [
  { month: "Jan", signups: 420 },
  { month: "Feb", signups: 460 },
  { month: "Mar", signups: 910 },
  { month: "Apr", signups: 880 },
  { month: "May", signups: 940 },
  { month: "Jun", signups: 1020 },
  { month: "Jul", signups: 990 },
  { month: "Aug", signups: 1110 },
  { month: "Sep", signups: 1240 },
  { month: "Oct", signups: 1210 },
  { month: "Nov", signups: 1380 },
  { month: "Dec", signups: 1460 },
]

const signupConfig = {
  signups: { label: "Sign-ups", color: "var(--chart-1)" },
} satisfies ChartConfig

// Parts of one whole. Each source keeps its colour in every breakdown chart.
const sources = [
  { source: "organic", visits: 4820, fill: "var(--color-organic)" },
  { source: "direct", visits: 2310, fill: "var(--color-direct)" },
  { source: "referral", visits: 1450, fill: "var(--color-referral)" },
  { source: "social", visits: 980, fill: "var(--color-social)" },
  { source: "email", visits: 640, fill: "var(--color-email)" },
]
const sourceTotal = sources.reduce((sum, { visits }) => sum + visits, 0)

const sourceConfig = {
  visits: { label: "Visits" },
  organic: { label: "Organic search", color: "var(--chart-1)" },
  direct: { label: "Direct", color: "var(--chart-2)" },
  referral: { label: "Referral", color: "var(--chart-3)" },
  social: { label: "Social", color: "var(--chart-4)" },
  email: { label: "Email", color: "var(--chart-5)" },
} satisfies ChartConfig

const funnel = [
  { stage: "Visited", people: 12400 },
  { stage: "Signed up", people: 4960 },
  { stage: "Activated", people: 2730 },
  { stage: "Subscribed", people: 1090 },
  { stage: "Renewed", people: 760 },
]

const funnelConfig = {
  people: { label: "People", color: "var(--chart-1)" },
} satisfies ChartConfig

const percent = (value: number, of: number) =>
  `${Math.round((value / of) * 100)}%`

const chartSize = "aspect-auto h-(--grid-240) w-full"
const chartMargin = { top: 8, right: 16, bottom: 0, left: 0 }
const formatTick = (value: number) => value.toLocaleString()

function Frame({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}

const meta = {
  title: "Components/Chart",
  component: ChartContainer,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Wraps a Recharts chart with theme colours, a tooltip and a legend. Name each series in a `ChartConfig` and colour it with `--chart-1` to `--chart-5`, in that order, so a series keeps its colour. Show a legend for two or more series, and none for one. Marks: bars at most 24px wide with 4px rounded data ends, 2px lines, and solid hairline grids. Offer the numbers in a table as well, as in the WithTable story.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-(--grid-640)">
        <Story />
      </div>
    ),
  ],
  args: { config, children: <BarChart data={visits} /> },
} satisfies Meta<typeof ChartContainer>

export default meta
type Story = StoryObj<typeof meta>

export const BarSingleSeries: Story = {
  render: () => (
    <Frame title="Desktop visits" description="January to June">
      <ChartContainer config={config} className={chartSize}>
        <BarChart accessibilityLayer data={visits} margin={chartMargin}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={40}
            tickFormatter={formatTick}
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar
            dataKey="desktop"
            fill="var(--color-desktop)"
            maxBarSize={24}
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ChartContainer>
    </Frame>
  ),
}

export const BarGrouped: Story = {
  render: () => (
    <Frame title="Visits by device" description="January to June">
      <ChartContainer config={config} className={chartSize}>
        <BarChart
          accessibilityLayer
          data={visits}
          margin={chartMargin}
          barSize={24}
          barGap={2}
        >
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={40}
            tickFormatter={formatTick}
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar
            dataKey="desktop"
            fill="var(--color-desktop)"
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="mobile"
            fill="var(--color-mobile)"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ChartContainer>
    </Frame>
  ),
}

export const BarStacked: Story = {
  render: () => (
    <Frame title="Total visits" description="Stacked by device">
      <ChartContainer config={config} className={chartSize}>
        <BarChart accessibilityLayer data={visits} margin={chartMargin}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={40}
            tickFormatter={formatTick}
          />
          <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar
            dataKey="desktop"
            stackId="visits"
            fill="var(--color-desktop)"
            stroke="var(--card)"
            strokeWidth={2}
            maxBarSize={24}
          />
          <Bar
            dataKey="mobile"
            stackId="visits"
            fill="var(--color-mobile)"
            stroke="var(--card)"
            strokeWidth={2}
            maxBarSize={24}
          />
          <Bar
            dataKey="tablet"
            stackId="visits"
            fill="var(--color-tablet)"
            stroke="var(--card)"
            strokeWidth={2}
            maxBarSize={24}
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ChartContainer>
    </Frame>
  ),
}

function endLabel(name: string) {
  return function EndLabel({ x, y, index }: LabelProps & { index?: number }) {
    if (index !== visits.length - 1) return null
    return (
      <text
        x={Number(x) + 8}
        y={Number(y)}
        dominantBaseline="middle"
        className="fill-foreground text-label-sm"
      >
        {name}
      </text>
    )
  }
}

export const LineWithEndLabels: Story = {
  render: () => (
    <Frame title="Visits by device" description="January to June">
      <ChartContainer config={config} className={chartSize}>
        <LineChart
          accessibilityLayer
          data={visits}
          margin={{ ...chartMargin, right: 64 }}
        >
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={40}
            tickFormatter={formatTick}
          />
          <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Line
            dataKey="desktop"
            stroke="var(--color-desktop)"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, stroke: "var(--card)", strokeWidth: 2 }}
          >
            <LabelList content={endLabel("Desktop")} />
          </Line>
          <Line
            dataKey="mobile"
            stroke="var(--color-mobile)"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, stroke: "var(--card)", strokeWidth: 2 }}
          >
            <LabelList content={endLabel("Mobile")} />
          </Line>
        </LineChart>
      </ChartContainer>
    </Frame>
  ),
}

export const TrendLine: Story = {
  render: () => (
    <Frame title="Sign-ups have more than tripled" description="Sign-ups per month, 2026">
      <ChartContainer config={signupConfig} className={chartSize}>
        <LineChart accessibilityLayer data={signups} margin={chartMargin}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={40}
            tickFormatter={formatTick}
          />
          <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
          <Line
            dataKey="signups"
            stroke="var(--color-signups)"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, stroke: "var(--card)", strokeWidth: 2 }}
          />
        </LineChart>
      </ChartContainer>
    </Frame>
  ),
}

export const TrendArea: Story = {
  render: () => (
    <Frame title="Mobile visits" description="January to June">
      <ChartContainer config={config} className={chartSize}>
        <AreaChart accessibilityLayer data={visits} margin={chartMargin}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={40}
            tickFormatter={formatTick}
          />
          <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
          <Area
            dataKey="mobile"
            stroke="var(--color-mobile)"
            strokeWidth={2}
            fill="var(--color-mobile)"
            fillOpacity={0.1}
            activeDot={{ r: 4, stroke: "var(--card)", strokeWidth: 2 }}
          />
        </AreaChart>
      </ChartContainer>
    </Frame>
  ),
}

const sourceColour = (source: string) =>
  `var(--chart-${sources.findIndex((s) => s.source === source) + 1})`

/** A legend that lists each part with its value and share. */
function BreakdownLegend() {
  return (
    <ul className="grid gap-(--number-spacing-xxs) text-label-sm">
      {sources.map(({ source, visits }) => (
        <li
          key={source}
          className="flex items-center gap-(--number-spacing-xs)"
        >
          <span
            className="size-(--grid-12) shrink-0 rounded-(--number-radius-xxxs) bg-(--swatch)"
            style={{ "--swatch": sourceColour(source) } as React.CSSProperties}
          />
          <span className="flex-1">
            {sourceConfig[source as keyof typeof sourceConfig].label}
          </span>
          <span className="text-(--color-content-secondary) tabular-nums">
            {visits.toLocaleString()}
          </span>
          <span className="w-(--grid-40) text-right tabular-nums">
            {percent(visits, sourceTotal)}
          </span>
        </li>
      ))}
    </ul>
  )
}

export const BreakdownStacked: Story = {
  render: () => (
    <Frame
      title="Almost half of visits come from search"
      description={`${sourceTotal.toLocaleString()} visits by source, November`}
    >
      <div className="flex flex-col gap-(--number-spacing-sm)">
        <ChartContainer
          config={sourceConfig}
          className="aspect-auto h-(--grid-32) w-full"
        >
          <BarChart
            accessibilityLayer
            layout="vertical"
            data={[
              Object.fromEntries(sources.map((s) => [s.source, s.visits])),
            ]}
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
          >
            <XAxis type="number" hide domain={[0, sourceTotal]} />
            <YAxis type="category" hide />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            {sources.map(({ source }, index) => (
              <Bar
                key={source}
                dataKey={source}
                stackId="sources"
                fill={`var(--color-${source})`}
                stroke="var(--card)"
                strokeWidth={2}
                radius={
                  index === 0
                    ? [4, 0, 0, 4]
                    : index === sources.length - 1
                      ? [0, 4, 4, 0]
                      : 0
                }
              />
            ))}
          </BarChart>
        </ChartContainer>
        <BreakdownLegend />
      </div>
    </Frame>
  ),
}

function funnelLabel({ x, y, width, height, index }: LabelProps & { index?: number }) {
  if (index === undefined) return null
  const { people } = funnel[index]
  return (
    <text
      x={Number(x) + Number(width) + 8}
      y={Number(y) + Number(height) / 2}
      dominantBaseline="middle"
      className="fill-foreground text-label-sm tabular-nums"
    >
      {people.toLocaleString()}
      <tspan dx={8} className="fill-muted-foreground">
        {percent(people, funnel[0].people)}
      </tspan>
    </text>
  )
}

export const BreakdownFunnel: Story = {
  render: () => (
    <Frame
      title="6% of visitors renew"
      description="People at each step, with the share of everyone who visited"
    >
      <ChartContainer config={funnelConfig} className={chartSize}>
        <BarChart
          accessibilityLayer
          layout="vertical"
          data={funnel}
          margin={{ top: 0, right: 96, bottom: 0, left: 0 }}
          barCategoryGap={8}
        >
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="stage"
            tickLine={false}
            axisLine={false}
            width={80}
          />
          <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
          <Bar
            dataKey="people"
            fill="var(--color-people)"
            maxBarSize={24}
            radius={[0, 4, 4, 0]}
          >
            <LabelList content={funnelLabel} />
          </Bar>
        </BarChart>
      </ChartContainer>
    </Frame>
  ),
}

export const BreakdownVertical: Story = {
  render: () => (
    <Frame title="Search brings the most visits" description="Visits by source, November">
      <ChartContainer config={sourceConfig} className={chartSize}>
        <BarChart
          accessibilityLayer
          data={sources.map(({ source, visits }) => ({ source, visits }))}
          margin={{ ...chartMargin, top: 24 }}
        >
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="source"
            tickLine={false}
            axisLine={false}
            tickFormatter={(source: keyof typeof sourceConfig) =>
              String(sourceConfig[source]?.label ?? source)
            }
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={40}
            tickFormatter={formatTick}
          />
          <ChartTooltip
            content={<ChartTooltipContent nameKey="visits" hideIndicator />}
          />
          <Bar
            dataKey="visits"
            fill="var(--chart-1)"
            maxBarSize={24}
            radius={[4, 4, 0, 0]}
          >
            <LabelList
              dataKey="visits"
              position="top"
              offset={8}
              formatter={(value) => Number(value).toLocaleString()}
              className="fill-foreground text-label-sm"
            />
          </Bar>
        </BarChart>
      </ChartContainer>
    </Frame>
  ),
}

export const Donut: Story = {
  render: () => (
    <Frame title="Almost half of visits come from search" description="Visits by source, November">
      <div className="flex flex-wrap items-center gap-(--number-spacing-md)">
        <ChartContainer
          config={sourceConfig}
          className="aspect-square size-(--grid-200) shrink-0"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent nameKey="source" hideLabel />}
            />
            <Pie
              data={sources}
              dataKey="visits"
              nameKey="source"
              startAngle={90}
              endAngle={-270}
              innerRadius={64}
              outerRadius={96}
              stroke="var(--card)"
              strokeWidth={2}
            >
              {sources.map(({ source }) => (
                <Cell key={source} fill={`var(--color-${source})`} />
              ))}
              <Label
                content={({ viewBox }) => {
                  if (!viewBox || !("cx" in viewBox)) return null
                  return (
                    <text
                      x={viewBox.cx}
                      y={viewBox.cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      <tspan
                        x={viewBox.cx}
                        dy="-0.4em"
                        className="fill-foreground text-heading-lg"
                      >
                        {sourceTotal.toLocaleString()}
                      </tspan>
                      <tspan
                        x={viewBox.cx}
                        dy="1.6em"
                        className="fill-muted-foreground text-label-sm"
                      >
                        Visits
                      </tspan>
                    </text>
                  )
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="max-w-(--grid-320) min-w-(--grid-200) flex-1">
          <BreakdownLegend />
        </div>
      </div>
    </Frame>
  ),
}

export const WithTable: Story = {
  render: () => (
    <Frame title="Desktop visits" description="January to June">
      <div className="flex flex-col gap-(--number-spacing-sm)">
        <ChartContainer config={config} className={chartSize}>
          <BarChart accessibilityLayer data={visits} margin={chartMargin}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis
            tickLine={false}
            axisLine={false}
            width={40}
            tickFormatter={formatTick}
          />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar
              dataKey="desktop"
              fill="var(--color-desktop)"
              maxBarSize={24}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
        <details className="text-body-md">
          <summary className="cursor-pointer">Show as a table</summary>
          <Table density="compact" className="mt-(--number-spacing-xs)">
            <TableHeader>
              <TableRow>
                <TableHead>Month</TableHead>
                <TableHead numeric>Visits</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visits.map(({ month, desktop }) => (
                <TableRow key={month}>
                  <TableCell>{month}</TableCell>
                  <TableCell numeric>{desktop.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </details>
      </div>
    </Frame>
  ),
}
