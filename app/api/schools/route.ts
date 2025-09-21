import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const district = searchParams.get("district") || "Unknown"
  const cardType = searchParams.get("type") || "total"

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 600))

  const schoolNames = [
    "Government High School",
    "Zilla Parishad High School",
    "Municipal High School",
    "Residential School",
    "Model School",
    "Kasturba Gandhi School",
    "Tribal Welfare School",
    "Social Welfare School",
  ]

  const baseValues = {
    total: { min: 150, max: 450 },
    approved: { min: 120, max: 380 },
    rejected: { min: 10, max: 50 },
    pending: { min: 5, max: 40 },
  }

  const { min, max } = baseValues[cardType as keyof typeof baseValues] || baseValues.total

  const schoolData = schoolNames.map((name, index) => {
    const fullName = `${name} ${district} ${index + 1}`
    const count = Math.floor(Math.random() * (max - min + 1)) + min

    return {
      id: `${district}-${index + 1}`,
      school: fullName,
      count,
      lastUpdated: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      status: Math.random() > 0.8 ? "Action Required" : "Up to Date",
      contactPerson: `Principal ${String.fromCharCode(65 + index)}`,
      phone: `+91 ${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      email: `principal${index + 1}@${district.toLowerCase()}.edu.in`,
      address: `${name} Campus, ${district} District, Telangana`,
    }
  })

  return NextResponse.json({
    district,
    type: cardType,
    data: schoolData,
    summary: {
      totalCount: schoolData.reduce((sum, school) => sum + school.count, 0),
      averageCount: Math.round(schoolData.reduce((sum, school) => sum + school.count, 0) / schoolData.length),
      schoolCount: schoolData.length,
    },
    lastUpdated: new Date().toISOString(),
  })
}
