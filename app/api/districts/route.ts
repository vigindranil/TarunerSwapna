import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const cardType = searchParams.get("type") || "total"

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 400))

  const districtData = {
    total: [
      { district: "Kolkata", count: 3250, percentage: 21.1, code: "KOL", schools: 245 },
      { district: "North 24 Parganas", count: 2890, percentage: 18.7, code: "N24P", schools: 198 },
      { district: "South 24 Parganas", count: 2150, percentage: 13.9, code: "S24P", schools: 167 },
      { district: "Howrah", count: 1980, percentage: 12.8, code: "HOW", schools: 145 },
      { district: "Hooghly", count: 1750, percentage: 11.4, code: "HUG", schools: 132 },
      { district: "Nadia", count: 1620, percentage: 10.5, code: "NAD", schools: 118 },
      { district: "Murshidabad", count: 1280, percentage: 8.3, code: "MUR", schools: 95 },
      { district: "Bardhaman", count: 890, percentage: 5.8, code: "BAR", schools: 78 },
      { district: "Birbhum", count: 720, percentage: 4.7, code: "BIR", schools: 65 },
      { district: "Malda", count: 650, percentage: 4.2, code: "MAL", schools: 58 },
      { district: "West Midnapore", count: 580, percentage: 3.8, code: "WMD", schools: 52 },
      { district: "East Midnapore", count: 490, percentage: 3.2, code: "EMD", schools: 45 },
    ],
    approved: [
      { district: "Kolkata", count: 2680, percentage: 21.7, code: "KOL", schools: 201 },
      { district: "North 24 Parganas", count: 2350, percentage: 19.0, code: "N24P", schools: 165 },
      { district: "South 24 Parganas", count: 1720, percentage: 13.9, code: "S24P", schools: 138 },
      { district: "Howrah", count: 1580, percentage: 12.8, code: "HOW", schools: 118 },
      { district: "Hooghly", count: 1420, percentage: 11.5, code: "HUG", schools: 108 },
      { district: "Nadia", count: 1290, percentage: 10.4, code: "NAD", schools: 95 },
      { district: "Murshidabad", count: 1020, percentage: 8.3, code: "MUR", schools: 78 },
      { district: "Bardhaman", count: 720, percentage: 5.8, code: "BAR", schools: 62 },
      { district: "Birbhum", count: 580, percentage: 4.7, code: "BIR", schools: 52 },
      { district: "Malda", count: 520, percentage: 4.2, code: "MAL", schools: 45 },
      { district: "West Midnapore", count: 460, percentage: 3.7, code: "WMD", schools: 42 },
      { district: "East Midnapore", count: 290, percentage: 2.3, code: "EMD", schools: 35 },
    ],
    rejected: [
      { district: "Kolkata", count: 420, percentage: 22.2, code: "KOL", schools: 32 },
      { district: "North 24 Parganas", count: 380, percentage: 20.1, code: "N24P", schools: 25 },
      { district: "South 24 Parganas", count: 290, percentage: 15.3, code: "S24P", schools: 22 },
      { district: "Howrah", count: 250, percentage: 13.2, code: "HOW", schools: 18 },
      { district: "Hooghly", count: 220, percentage: 11.6, code: "HUG", schools: 16 },
      { district: "Nadia", count: 190, percentage: 10.1, code: "NAD", schools: 15 },
      { district: "Murshidabad", count: 120, percentage: 6.3, code: "MUR", schools: 12 },
      { district: "Bardhaman", count: 110, percentage: 5.8, code: "BAR", schools: 10 },
      { district: "Birbhum", count: 95, percentage: 5.0, code: "BIR", schools: 8 },
      { district: "Malda", count: 85, percentage: 4.5, code: "MAL", schools: 7 },
      { district: "West Midnapore", count: 75, percentage: 4.0, code: "WMD", schools: 6 },
      { district: "East Midnapore", count: 20, percentage: 1.1, code: "EMD", schools: 5 },
    ],
    pending: [
      { district: "Kolkata", count: 150, percentage: 12.7, code: "KOL", schools: 12 },
      { district: "North 24 Parganas", count: 160, percentage: 13.6, code: "N24P", schools: 8 },
      { district: "South 24 Parganas", count: 140, percentage: 11.9, code: "S24P", schools: 7 },
      { district: "Howrah", count: 150, percentage: 12.7, code: "HOW", schools: 9 },
      { district: "Hooghly", count: 110, percentage: 9.3, code: "HUG", schools: 8 },
      { district: "Nadia", count: 140, percentage: 11.9, code: "NAD", schools: 8 },
      { district: "Murshidabad", count: 140, percentage: 11.9, code: "MUR", schools: 5 },
      { district: "Bardhaman", count: 60, percentage: 5.1, code: "BAR", schools: 6 },
      { district: "Birbhum", count: 45, percentage: 3.8, code: "BIR", schools: 5 },
      { district: "Malda", count: 45, percentage: 3.8, code: "MAL", schools: 6 },
      { district: "West Midnapore", count: 45, percentage: 3.8, code: "WMD", schools: 4 },
      { district: "East Midnapore", count: 180, percentage: 15.3, code: "EMD", schools: 5 },
    ],
  }

  const data = districtData[cardType as keyof typeof districtData] || districtData.total

  return NextResponse.json({
    type: cardType,
    data,
    summary: {
      totalDistricts: data.length,
      totalCount: data.reduce((sum, item) => sum + item.count, 0),
      totalSchools: data.reduce((sum, item) => sum + item.schools, 0),
    },
    lastUpdated: new Date().toISOString(),
  })
}
