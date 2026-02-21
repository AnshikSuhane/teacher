import { NextResponse } from "next/server"
import { activityRecords } from "@/lib/data"

export async function GET(request: Request) {
  const url = new URL(request.url)
  const grade = url.searchParams.get("grade")
  const subject = url.searchParams.get("subject")
  const teacherId = url.searchParams.get("teacherId")
  const limit = url.searchParams.get("limit")

  let filtered = [...activityRecords]

  if (grade && grade !== "all") {
    filtered = filtered.filter((r) => r.grade === Number(grade))
  }
  if (subject && subject !== "all") {
    filtered = filtered.filter((r) => r.subject === subject)
  }
  if (teacherId) {
    filtered = filtered.filter((r) => r.teacher_id === teacherId)
  }

  // Sort by date descending
  filtered.sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  )

  if (limit) {
    filtered = filtered.slice(0, Number(limit))
  }

  return NextResponse.json({
    success: true,
    data: filtered,
    total: filtered.length,
  })
}
