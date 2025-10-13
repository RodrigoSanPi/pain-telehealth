import { AdminLayout } from "@/components/admin/admin-layout"
import { StatsCards } from "@/components/admin/stats-cards"
import { TreatmentCardsTable } from "@/components/admin/treatment-cards-table"
import { KnowledgeBaseTable } from "@/components/admin/knowledge-base-table"
import { ActivityChart } from "@/components/admin/activity-chart"

export default function AdminPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage your Pain Telehealth AI platform</p>
        </div>

        <StatsCards />

        <div className="grid gap-6 lg:grid-cols-2">
          <ActivityChart />
          <div className="lg:col-span-2">
            <TreatmentCardsTable />
          </div>
          <div className="lg:col-span-2">
            <KnowledgeBaseTable />
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
