"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { useAuth } from "@/lib/auth-context"
import { getTeacherById, getActivitiesByTeacher, getClassBreakdown, getWeeklyActivity, exportToCSV } from "@/lib/data"
import { StatCard } from "@/components/stat-card"
import { ClassBreakdownChart } from "@/components/class-breakdown-chart"
import { WeeklyActivityChart } from "@/components/weekly-activity-chart"
import { RecentActivity } from "@/components/recent-activity"
import { BookOpen, HelpCircle, FileText, Download, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export default function TeacherDashboardPage() {
  const { user } = useAuth()
  const teacherId = user?.teacher_id
  const teacher = teacherId ? getTeacherById(teacherId) : null
  const activities = teacherId ? getActivitiesByTeacher(teacherId) : []
  const classBreakdown = teacherId ? getClassBreakdown(teacherId) : []
  const weeklyData = teacherId ? getWeeklyActivity(teacherId) : []

  const handleExport = () => {
    if (!teacherId || !teacher) return
    const csv = exportToCSV(teacherId)
    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${teacher.teacher_name.replace(/\s+/g, "_")}_my_report.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (!teacher) {
    return (
      <DashboardLayout requiredRole="teacher">
        <div className="flex flex-1 flex-col items-center justify-center p-8">
          <BarChart3 className="mb-4 h-12 w-12 text-muted-foreground" />
          <p className="text-lg font-medium text-foreground">Welcome!</p>
          <p className="text-sm text-muted-foreground">
            Your teacher profile is not linked yet. Contact your admin.
          </p>
        </div>
      </DashboardLayout>
    )
  }

  const initials = teacher.teacher_name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()

  return (
    <DashboardLayout requiredRole="teacher">
      <div className="flex flex-col gap-6 p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-14 w-14 bg-primary text-primary-foreground">
              <AvatarFallback className="bg-primary text-primary-foreground text-lg font-bold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{teacher.teacher_name}</h1>
              <p className="text-sm text-muted-foreground">My Dashboard</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {teacher.subjects.map((s) => (
                  <Badge key={s} variant="secondary" className="text-xs bg-secondary text-secondary-foreground">
                    {s}
                  </Badge>
                ))}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Grades: {teacher.grades.sort((a, b) => a - b).map((g) => `Class ${g}`).join(", ")}
              </p>
            </div>
          </div>
          <Button onClick={handleExport} variant="outline" className="gap-2 text-foreground">
            <Download className="h-4 w-4" />
            Export My Report
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard label="Lessons Created" value={teacher.lessons} icon={BookOpen} variant="accent" />
          <StatCard label="Quizzes Conducted" value={teacher.quizzes} icon={HelpCircle} />
          <StatCard label="Assessments Assigned" value={teacher.assessments} icon={FileText} />
          <StatCard label="Total Activities" value={teacher.totalActivities} icon={BarChart3} />
        </div>

        {/* Charts */}
        <div className="grid gap-6 lg:grid-cols-2">
          <WeeklyActivityChart data={weeklyData} />
          <ClassBreakdownChart data={classBreakdown} />
        </div>

        {/* Recent Activity */}
        <RecentActivity activities={activities} limit={10} />
      </div>
    </DashboardLayout>
  )
}
