import { NextResponse } from "next/server"

export async function GET() {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300))

  const chartData = [
    {
      day: "Mon",
      totalStudents: 2200,
      approved: 1800,
      rejected: 250,
      pending: 150,
      date: "2024-01-15",
    },
    {
      day: "Tue",
      totalStudents: 2400,
      approved: 1950,
      rejected: 280,
      pending: 170,
      date: "2024-01-16",
    },
    {
      day: "Wed",
      totalStudents: 2100,
      approved: 1700,
      rejected: 220,
      pending: 180,
      date: "2024-01-17",
    },
    {
      day: "Thu",
      totalStudents: 2600,
      approved: 2100,
      rejected: 320,
      pending: 180,
      date: "2024-01-18",
    },
    {
      day: "Fri",
      totalStudents: 2300,
      approved: 1850,
      rejected: 290,
      pending: 160,
      date: "2024-01-19",
    },
    {
      day: "Sat",
      totalStudents: 1800,
      approved: 1450,
      rejected: 200,
      pending: 150,
      date: "2024-01-20",
    },
    {
      day: "Sun",
      totalStudents: 1600,
      approved: 1300,
      rejected: 180,
      pending: 120,
      date: "2024-01-21",
    },
  ]

  const analytics = {
    weeklyTrends: {
      totalGrowth: 5.2,
      approvalRate: 82.1,
      rejectionRate: 12.3,
      pendingRate: 5.6,
    },
    peakDays: ["Thursday", "Tuesday"],
    lowDays: ["Sunday", "Saturday"],
    averageDaily: {
      students: 2114,
      approved: 1736,
      rejected: 249,
      pending: 159,
    },
  }

  return NextResponse.json({
    chartData,
    analytics,
    lastUpdated: new Date().toISOString(),
  })
}
