"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, MessageSquare, FileText, Database } from "lucide-react"

const stats = [
  {
    title: "Total Users",
    value: "1,284",
    change: "+12.5%",
    icon: Users,
    color: "text-blue-500",
  },
  {
    title: "Active Sessions",
    value: "342",
    change: "+8.2%",
    icon: MessageSquare,
    color: "text-green-500",
  },
  {
    title: "Treatment Cards",
    value: "156",
    change: "+4.1%",
    icon: FileText,
    color: "text-purple-500",
  },
  {
    title: "KB Entries",
    value: "2,847",
    change: "+15.3%",
    icon: Database,
    color: "text-orange-500",
  },
]

export function StatsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="border-border/50 bg-card/50 backdrop-blur">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-500">{stat.change}</span> from last month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
