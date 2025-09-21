import { type NextRequest, NextResponse } from "next/server"

interface StudentRecord {
  id: string
  name: string
  banglaSikhaId: string
  fatherName: string
  schoolName: string
  schoolCode: string
  accountNumber: string
  ifscCode: string
  branchName: string
  udinNumber: string
  district: string
  status: "Total Student" | "Approved" | "Pending" | "Rejected"
  submissionDate: string
  phoneNumber: string
  address: string
  class: string
  section: string
  rollNumber: string
  dateOfBirth: string
  gender: string
  category: string
  religion: string
  motherName: string
  guardianName: string
  guardianPhone: string
  aadharNumber: string
  rationCardNumber: string
  bankName: string
  branchAddress: string
  accountHolderName: string
  micrCode: string
  swiftCode: string
  declarationAmount: number
  approvedAmount: number
  rejectionReason?: string
  approvedBy?: string
  approvedDate?: string
  rejectedBy?: string
  rejectedDate?: string
  createdAt: string
  updatedAt: string
}

// Comprehensive demo data generator
const generateComprehensiveStudentData = (): StudentRecord[] => {
  const students: StudentRecord[] = []

  const firstNames = [
    "Rahul",
    "Priya",
    "Amit",
    "Sneha",
    "Rajesh",
    "Anita",
    "Suresh",
    "Meera",
    "Vikash",
    "Ritu",
    "Deepak",
    "Kavita",
    "Manoj",
    "Sunita",
    "Arun",
    "Geeta",
    "Sanjay",
    "Rekha",
    "Vinod",
    "Seema",
    "Ashok",
    "Usha",
    "Ramesh",
    "Kiran",
    "Mukesh",
    "Shanti",
    "Dinesh",
    "Lata",
    "Naresh",
    "Manju",
    "Yogesh",
    "Nisha",
  ]

  const lastNames = [
    "Kumar",
    "Sharma",
    "Das",
    "Roy",
    "Ghosh",
    "Banerjee",
    "Pal",
    "Singh",
    "Gupta",
    "Verma",
    "Mishra",
    "Pandey",
    "Tiwari",
    "Yadav",
    "Jha",
    "Thakur",
    "Sinha",
    "Chowdhury",
    "Mukherjee",
    "Chakraborty",
    "Dutta",
    "Sen",
    "Bose",
    "Mitra",
  ]

  const districts = [
    "Kolkata",
    "North 24 Parganas",
    "South 24 Parganas",
    "Howrah",
    "Hooghly",
    "Nadia",
    "Murshidabad",
    "Bardhaman",
    "Birbhum",
    "Bankura",
    "Purulia",
    "Medinipur West",
    "Medinipur East",
    "Jhargram",
    "Cooch Behar",
    "Jalpaiguri",
    "Darjeeling",
    "Kalimpong",
    "Alipurduar",
    "Uttar Dinajpur",
    "Dakshin Dinajpur",
    "Malda",
  ]

  const statuses: ("Total Student" | "Approved" | "Pending" | "Rejected")[] = [
    "Approved",
    "Pending",
    "Rejected",
    "Total Student",
  ]

  const classes = ["VI", "VII", "VIII", "IX", "X", "XI", "XII"]
  const sections = ["A", "B", "C", "D"]
  const genders = ["Male", "Female", "Other"]
  const categories = ["General", "OBC", "SC", "ST"]
  const religions = ["Hindu", "Muslim", "Christian", "Sikh", "Buddhist", "Other"]

  const bankNames = [
    "State Bank of India",
    "Punjab National Bank",
    "Bank of Baroda",
    "Canara Bank",
    "Union Bank of India",
    "Indian Bank",
    "Central Bank of India",
    "Bank of India",
    "UCO Bank",
    "Indian Overseas Bank",
    "HDFC Bank",
    "ICICI Bank",
    "Axis Bank",
  ]

  const rejectionReasons = [
    "Incomplete documentation",
    "Invalid bank details",
    "Duplicate application",
    "Age criteria not met",
    "Income certificate missing",
    "Address proof invalid",
  ]

  const approvers = ["Admin Officer 1", "Admin Officer 2", "District Officer", "Block Officer"]

  for (let i = 1; i <= 500; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
    const district = districts[Math.floor(Math.random() * districts.length)]
    const status = statuses[Math.floor(Math.random() * statuses.length)]
    const gender = genders[Math.floor(Math.random() * genders.length)]
    const bankName = bankNames[Math.floor(Math.random() * bankNames.length)]
    const studentClass = classes[Math.floor(Math.random() * classes.length)]
    const section = sections[Math.floor(Math.random() * sections.length)]

    // Generate district-based school code
    const districtCode = district.substring(0, 3).toUpperCase()
    const schoolCode = `${districtCode}${String(Math.floor(Math.random() * 999) + 1).padStart(3, "0")}`

    const submissionDate = new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1)
    const createdAt = submissionDate.toISOString()
    const updatedAt = new Date(submissionDate.getTime() + Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()

    const declarationAmount = Math.floor(Math.random() * 50000) + 10000
    const approvedAmount = status === "Approved" ? declarationAmount * (0.8 + Math.random() * 0.2) : 0

    students.push({
      id: `STU${String(i).padStart(4, "0")}`,
      name: `${firstName} ${lastName}`,
      banglaSikhaId: `BS${2024000000 + i}`,
      fatherName: `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastName}`,
      motherName: `${firstNames.filter((name) => ["Priya", "Sneha", "Anita", "Meera", "Ritu", "Kavita", "Sunita", "Geeta", "Rekha", "Seema", "Usha", "Kiran", "Shanti", "Lata", "Manju", "Nisha"].includes(name))[Math.floor(Math.random() * 16)]} ${lastName}`,
      guardianName: `${firstName} ${lastName}`,
      schoolName: `${district} Government High School ${Math.floor(Math.random() * 50) + 1}`,
      schoolCode: schoolCode,
      accountNumber: `${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      ifscCode: `SBIN${String(Math.floor(Math.random() * 9000) + 1000).padStart(4, "0")}`,
      branchName: `${district} Branch ${Math.floor(Math.random() * 20) + 1}`,
      branchAddress: `${Math.floor(Math.random() * 999) + 1}, Main Road, ${district}, West Bengal - ${Math.floor(Math.random() * 900000) + 700000}`,
      bankName: bankName,
      accountHolderName: `${firstName} ${lastName}`,
      micrCode: `${Math.floor(Math.random() * 900000000) + 100000000}`,
      swiftCode: `SBIN${String(Math.floor(Math.random() * 9000) + 1000)}`,
      udinNumber: `UDIN${20240000 + i}`,
      district: district,
      status: status,
      submissionDate: submissionDate.toISOString().split("T")[0],
      phoneNumber: `+91${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      guardianPhone: `+91${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      address: `${Math.floor(Math.random() * 999) + 1}, ${district} Village, ${district}, West Bengal - ${Math.floor(Math.random() * 900000) + 700000}`,
      class: studentClass,
      section: section,
      rollNumber: String(Math.floor(Math.random() * 50) + 1),
      dateOfBirth: new Date(
        2005 + Math.floor(Math.random() * 10),
        Math.floor(Math.random() * 12),
        Math.floor(Math.random() * 28) + 1,
      )
        .toISOString()
        .split("T")[0],
      gender: gender,
      category: categories[Math.floor(Math.random() * categories.length)],
      religion: religions[Math.floor(Math.random() * religions.length)],
      aadharNumber: `${Math.floor(Math.random() * 9000) + 1000} ${Math.floor(Math.random() * 9000) + 1000} ${Math.floor(Math.random() * 9000) + 1000}`,
      rationCardNumber: `WB${String(Math.floor(Math.random() * 90000000) + 10000000)}`,
      declarationAmount: declarationAmount,
      approvedAmount: Math.floor(approvedAmount),
      rejectionReason:
        status === "Rejected" ? rejectionReasons[Math.floor(Math.random() * rejectionReasons.length)] : undefined,
      approvedBy: status === "Approved" ? approvers[Math.floor(Math.random() * approvers.length)] : undefined,
      approvedDate: status === "Approved" ? updatedAt.split("T")[0] : undefined,
      rejectedBy: status === "Rejected" ? approvers[Math.floor(Math.random() * approvers.length)] : undefined,
      rejectedDate: status === "Rejected" ? updatedAt.split("T")[0] : undefined,
      createdAt: createdAt,
      updatedAt: updatedAt,
    })
  }

  return students
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)

    // Extract filter parameters
    const district = searchParams.get("district") || "All"
    const schoolCode = searchParams.get("schoolCode") || "All"
    const status = searchParams.get("status") || "Total Student"
    const startDate = searchParams.get("startDate") || ""
    const endDate = searchParams.get("endDate") || ""
    const search = searchParams.get("search") || ""
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "50")

    // Generate comprehensive demo data
    let students = generateComprehensiveStudentData()

    // Apply filters
    if (district !== "All") {
      students = students.filter((student) => student.district === district)
    }

    if (schoolCode !== "All") {
      students = students.filter((student) => student.schoolCode === schoolCode)
    }

    if (status !== "Total Student") {
      students = students.filter((student) => student.status === status)
    }

    if (startDate) {
      students = students.filter((student) => student.submissionDate >= startDate)
    }

    if (endDate) {
      students = students.filter((student) => student.submissionDate <= endDate)
    }

    if (search) {
      const searchLower = search.toLowerCase()
      students = students.filter(
        (student) =>
          student.name.toLowerCase().includes(searchLower) ||
          student.banglaSikhaId.toLowerCase().includes(searchLower) ||
          student.schoolCode.toLowerCase().includes(searchLower) ||
          student.fatherName.toLowerCase().includes(searchLower) ||
          student.district.toLowerCase().includes(searchLower),
      )
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedStudents = students.slice(startIndex, endIndex)

    return NextResponse.json({
      success: true,
      data: paginatedStudents,
      pagination: {
        total: students.length,
        page: page,
        limit: limit,
        totalPages: Math.ceil(students.length / limit),
      },
      filters: {
        district,
        schoolCode,
        status,
        startDate,
        endDate,
        search,
      },
    })
  } catch (error) {
    console.error("Error fetching student reports:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch student reports" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { district, schoolCode, status, startDate, endDate, exportFormat } = body

    // Generate and filter data based on request
    let students = generateComprehensiveStudentData()

    // Apply filters (same logic as GET)
    if (district !== "All") {
      students = students.filter((student) => student.district === district)
    }

    if (schoolCode !== "All") {
      students = students.filter((student) => student.schoolCode === schoolCode)
    }

    if (status !== "Total Student") {
      students = students.filter((student) => student.status === status)
    }

    if (startDate) {
      students = students.filter((student) => student.submissionDate >= startDate)
    }

    if (endDate) {
      students = students.filter((student) => student.submissionDate <= endDate)
    }

    if (exportFormat === "excel") {
      // Return data formatted for Excel export
      return NextResponse.json({
        success: true,
        data: students,
        exportFormat: "excel",
        filename: `student_report_${new Date().toISOString().split("T")[0]}.xlsx`,
      })
    }

    return NextResponse.json({
      success: true,
      data: students,
      message: "Report generated successfully",
    })
  } catch (error) {
    console.error("Error generating report:", error)
    return NextResponse.json({ success: false, error: "Failed to generate report" }, { status: 500 })
  }
}
