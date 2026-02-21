"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { useAuth } from "@/lib/auth-context"
import { getTeacherById, getActivitiesByTeacher } from "@/lib/data"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { RecentActivity } from "@/components/recent-activity"
import { User, Mail, BookOpen, Calendar } from "lucide-react"

export default function TeacherProfilePage() {
  const { user } = useAuth()
  const teacher = user?.teacher_id ? getTeacherById(user.teacher_id) : null
  const activities = user?.teacher_id ? getActivitiesByTeacher(user.teacher_id) : []

  if (!teacher) {
    return (
      <DashboardLayout requiredRole="teacher">
        <div className="flex flex-1 items-center justify-center p-8">
          <p className="text-muted-foreground">Profile not available.</p>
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
        <h1 className="text-2xl font-bold text-foreground">My Profile</h1>

        <div className="rounded-xl border border-border bg-card p-6 text-card-foreground">
          <div className="flex items-center gap-4 mb-6">
            <Avatar className="h-16 w-16 bg-primary text-primary-foreground">
              <AvatarFallback className="bg-primary text-primary-foreground text-xl font-bold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-bold text-foreground">{teacher.teacher_name}</h2>
              <p className="text-sm text-muted-foreground">{user?.email}</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
              <User className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Teacher ID</p>
                <p className="text-sm font-medium text-foreground">{teacher.teacher_id}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
              <Mail className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="text-sm font-medium text-foreground">{user?.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
              <BookOpen className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Subjects</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {teacher.subjects.map((s) => (
                    <Badge key={s} variant="secondary" className="text-xs bg-secondary text-secondary-foreground">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
              <Calendar className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Grades Taught</p>
                <p className="text-sm font-medium text-foreground">
                  {teacher.grades.sort((a, b) => a - b).map((g) => `Class ${g}`).join(", ")}
                </p>
              </div>
            </div>
          </div>
        </div>

        <RecentActivity activities={activities} limit={10} />
      </div>
    </DashboardLayout>
  )
}
