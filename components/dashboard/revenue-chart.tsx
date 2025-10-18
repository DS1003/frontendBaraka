"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { formatCurrency } from '@/lib/currency'

const data = [
  { month: "Jan", revenue: 12000, orders: 45 },
  { month: "Fév", revenue: 15000, orders: 52 },
  { month: "Mar", revenue: 18000, orders: 61 },
  { month: "Avr", revenue: 22000, orders: 73 },
  { month: "Mai", revenue: 25000, orders: 85 },
  { month: "Jun", revenue: 28000, orders: 92 },
  { month: "Jul", revenue: 32000, orders: 108 },
  { month: "Aoû", revenue: 35000, orders: 125 },
  { month: "Sep", revenue: 38000, orders: 134 },
  { month: "Oct", revenue: 42000, orders: 148 },
  { month: "Nov", revenue: 45000, orders: 162 },
  { month: "Déc", revenue: 48000, orders: 175 },
]

export function RevenueChart() {
  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle>Évolution du chiffre d'affaires</CardTitle>
        <CardDescription>Revenus mensuels et nombre de commandes sur l'année</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
              tickFormatter={(value) => formatCurrency(value)}
            />
            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="rounded-lg border bg-card p-2 shadow-md">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col">
                          <span className="text-[0.70rem] uppercase text-muted-foreground">Revenus</span>
                          <span className="font-bold text-foreground">{formatCurrency(payload[0].value)}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[0.70rem] uppercase text-muted-foreground">Commandes</span>
                          <span className="font-bold text-foreground">{payload[0].payload.orders}</span>
                        </div>
                      </div>
                    </div>
                  )
                }
                return null
              }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="hsl(var(--primary))"
              fillOpacity={1}
              fill="url(#colorRevenue)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
