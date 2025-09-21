import { type NextRequest, NextResponse } from "next/server"

interface School {
  id: string
  name: string
  code: string
  district: string
  districtCode: string
  type: string
  established: number
  principalName: string
  contactNumber: string
  email: string
  address: string
  pincode: string
  totalStudents: number
  approvedStudents: number
  pendingStudents: number
  rejectedStudents: number
  totalTeachers: number
  infrastructure: {
    classrooms: number
    laboratories: number
    library: boolean
    playground: boolean
    computerLab: boolean
  }
}

const generateSchoolsForDistrict = (district: string, districtCode: string, count: number): School[] => {
  const schools: School[] = []
  const schoolTypes = [
    "Government High School",
    "Government Primary School",
    "Madhyamik Siksha Kendra",
    "Higher Secondary School",
  ]
  const principalNames = [
    "Dr. Rajesh Kumar",
    "Mrs. Priya Sharma",
    "Mr. Amit Das",
    "Dr. Sneha Roy",
    "Mr. Suresh Ghosh",
    "Mrs. Anita Banerjee",
    "Dr. Manoj Pal",
    "Mrs. Kavita Singh",
    "Mr. Deepak Gupta",
    "Dr. Sunita Verma",
    "Mr. Arun Mishra",
    "Mrs. Geeta Pandey",
  ]

  for (let i = 1; i <= count; i++) {
    const schoolType = schoolTypes[Math.floor(Math.random() * schoolTypes.length)]
    const totalStudents = Math.floor(Math.random() * 800) + 200
    const approvedStudents = Math.floor(totalStudents * (0.7 + Math.random() * 0.2))
    const pendingStudents = Math.floor((totalStudents - approvedStudents) * 0.6)
    const rejectedStudents = totalStudents - approvedStudents - pendingStudents

    schools.push({
      id: `${districtCode}${String(i).padStart(3, "0")}`,
      name: `${district} ${schoolType} ${i}`,
      code: `${districtCode}${String(i).padStart(3, "0")}`,
      district: district,
      districtCode: districtCode,
      type: schoolType,
      established: 1950 + Math.floor(Math.random() * 70),
      principalName: principalNames[Math.floor(Math.random() * principalNames.length)],
      contactNumber: `+91${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      email: `${districtCode.toLowerCase()}${String(i).padStart(3, "0")}@wbschool.edu.in`,
      address: `${Math.floor(Math.random() * 999) + 1}, School Road, ${district}, West Bengal`,
      pincode: `${Math.floor(Math.random() * 900000) + 700000}`,
      totalStudents: totalStudents,
      approvedStudents: approvedStudents,
      pendingStudents: pendingStudents,
      rejectedStudents: rejectedStudents,
      totalTeachers: Math.floor(totalStudents / 25) + Math.floor(Math.random() * 10),
      infrastructure: {
        classrooms: Math.floor(totalStudents / 40) + Math.floor(Math.random() * 5),
        laboratories: Math.floor(Math.random() * 4),
        library: Math.random() > 0.2,
        playground: Math.random() > 0.3,
        computerLab: Math.random() > 0.4,
      },
    })
  }

  return schools
}

const getAllSchools = (): School[] => {
  const districtData = [
    { name: "Kolkata", code: "KOL", count: 25 },
    { name: "North 24 Parganas", code: "N24P", count: 35 },
    { name: "South 24 Parganas", code: "S24P", count: 30 },
    { name: "Howrah", code: "HOW", count: 20 },
    { name: "Hooghly", code: "HOO", count: 25 },
    { name: "Nadia", code: "NAD", count: 28 },
    { name: "Murshidabad", code: "MUR", count: 32 },
    { name: "Bardhaman", code: "BAR", count: 30 },
    { name: "Birbhum", code: "BIR", count: 22 },
    { name: "Bankura", code: "BAN", count: 24 },
  ]

  let allSchools: School[] = []

  districtData.forEach((district) => {
    const schools = generateSchoolsForDistrict(district.name, district.code, district.count)
    allSchools = [...allSchools, ...schools]
  })

  return allSchools
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const district = searchParams.get("district")
    const search = searchParams.get("search") || ""

    let schools = getAllSchools()

    // Filter by district if specified
    if (district && district !== "All") {
      schools = schools.filter((school) => school.district === district)
    }

    // Filter by search term
    if (search) {
      const searchLower = search.toLowerCase()
      schools = schools.filter(
        (school) =>
          school.name.toLowerCase().includes(searchLower) ||
          school.code.toLowerCase().includes(searchLower) ||
          school.district.toLowerCase().includes(searchLower) ||
          school.principalName.toLowerCase().includes(searchLower),
      )
    }

    return NextResponse.json({
      success: true,
      data: schools,
      total: schools.length,
    })
  } catch (error) {
    console.error("Error fetching schools:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch schools" }, { status: 500 })
  }
}
