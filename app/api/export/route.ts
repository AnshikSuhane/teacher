import { NextResponse } from "next/server"
import { activityRecords, exportToCSV, getTeacherById } from "@/lib/data"

export async function GET(request: Request) {
  const url = new URL(request.url)
  const teacherId = url.searchParams.get("teacherId")

  if (teacherId) {
    // Export single teacher
    const teacher = getTeacherById(teacherId)
    if (!teacher) {
      return NextResponse.json(
        { success: false, error: "Teacher not found" },
        { status: 404 }
      )
    }

    const csv = exportToCSV(teacherId)
    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${teacher.teacher_name.replace(/\s+/g, "_")}_report.csv"`,
      },
    })
  }

  // Export all teachers
  const header = "Teacher ID,Teacher Name,Grade,Subject,Activity Type,Created At"
  const rows = activityRecords
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .map(
      (r) =>
        `${r.teacher_id},${r.teacher_name},${r.grade},${r.subject},${r.activity_type},${r.created_at}`
    )
  const csv = [header, ...rows].join("\n")

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="savra_all_teachers_report.csv"',
    },
  })
}
