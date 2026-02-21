import { NextResponse } from "next/server"
import { getTeachers, getGlobalInsights } from "@/lib/data"

export async function GET() {
  const teachers = getTeachers()
  const insights = getGlobalInsights()

  return NextResponse.json({
    success: true,
    data: {
      teachers,
      summary: {
        activeTeachers: insights.activeTeachers,
        totalLessons: insights.totalLessons,
        totalQuizzes: insights.totalQuizzes,
        totalAssessments: insights.totalAssessments,
      },
    },
  })
}
