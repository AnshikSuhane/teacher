import { NextResponse } from "next/server"
import { getGlobalInsights, getWeeklyActivity, activityRecords } from "@/lib/data"

export async function GET(request: Request) {
  const url = new URL(request.url)
  const grade = url.searchParams.get("grade")
  const subject = url.searchParams.get("subject")

  const insights = getGlobalInsights()

  // Filter records based on query params
  let filtered = activityRecords
  if (grade && grade !== "all") {
    filtered = filtered.filter((r) => r.grade === Number(grade))
  }
  if (subject && subject !== "all") {
    filtered = filtered.filter((r) => r.subject === subject)
  }

  const lessons = filtered.filter((r) => r.activity_type === "Lesson Plan").length
  const quizzes = filtered.filter((r) => r.activity_type === "Quiz").length
  const assessments = filtered.filter((r) => r.activity_type === "Question Paper").length
  const teacherIds = new Set(filtered.map((r) => r.teacher_id))

  return NextResponse.json({
    success: true,
    data: {
      activeTeachers: teacherIds.size,
      totalLessons: lessons,
      totalQuizzes: quizzes,
      totalAssessments: assessments,
      weeklyActivity: getWeeklyActivity(),
      filters: {
        availableGrades: insights.allGrades,
        availableSubjects: insights.allSubjects,
      },
      aiInsights: {
        mostActiveTeacher: insights.mostActive.teacher_name,
        leastActiveTeacher: insights.leastActive.teacher_name,
        topSubject: insights.topSubject,
      },
    },
  })
}
