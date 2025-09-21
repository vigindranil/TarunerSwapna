import { NextResponse } from "next/server"

export async function GET() {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  const stats = {
    totalStudents: 15420,
    totalApproved: 12350,
    totalRejected: 1890,
    totalPending: 1180,
    trends: {
      totalStudents: 5.2,
      totalApproved: 8.1,
      totalRejected: -2.3,
      totalPending: -12.5,
    },
    weeklyData: [
      { week: "Week 1", students: 2180, approved: 1850, rejected: 220, pending: 110 },
      { week: "Week 2", students: 2340, approved: 1980, rejected: 240, pending: 120 },
      { week: "Week 3", students: 2150, approved: 1820, rejected: 210, pending: 120 },
      { week: "Week 4", students: 2280, approved: 1920, rejected: 230, pending: 130 },
    ],
    districtSummary: {
      totalDistricts: 23,
      activeDistricts: 23,
      completedDistricts: 18,
      pendingDistricts: 5,
    },
    schoolSummary: {
      totalSchools: 1247,
      activeSchools: 1198,
      completedSchools: 987,
      pendingSchools: 211,
    },
    lastUpdated: new Date().toISOString(),
    systemStatus: "operational",
    dataQuality: 98.5,
  }

  return NextResponse.json(stats)
}
