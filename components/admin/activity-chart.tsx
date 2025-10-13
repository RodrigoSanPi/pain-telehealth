"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts"

const data = [
  { month: "Jan", users: 186 },
  { month: "Feb", users: 305 },
  { month: "Mar", users: 237 },
  { month: "Apr", users: 273 },
  { month: "May", users: 409 },
  { month: "Jun", users: 514 },
  { month: "Jul", users: 621 },
  { month: "Aug", users: 742 },
  { month: "Sep", users: 891 },
  { month: "Oct", users: 1024 },
  { month: "Nov", users: 1156 },
  { month: "Dec", users: 1284 },
]

export function ActivityChart() {
  return (
    <Card className="lg:col-span-2 border-border/50 bg-card/50 backdrop-blur">
      <CardHeader>
        <CardTitle>Monthly User Activity</CardTitle>
        <CardDescription>Total active users per month in 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="month" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
            />
            <Bar dataKey="users" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
