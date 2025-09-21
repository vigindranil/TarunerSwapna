"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from "recharts"
import {
  ArrowLeft,
  LogOut,
  School,
  Users,
  FileCheck,
  XCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  Phone,
  User,
  Search,
  Download,
  Eye,
} from "lucide-react"
import type { CardType } from "./admin-dashboard"

interface StudentDetails {
  id: string
  name: string
  banglaSikhaId: string
  fatherName: string
  schoolName: string
  accountNumber: string
  ifscCode: string
  branchName: string
  udinNumber: string
  status: string
  applicationDate: string
}

// Mock school data generator with school codes
const generateSchoolData = (district: string, cardType: CardType) => {
  const schoolCodes = ["GHS001", "ZPH002", "MHS003", "RES004", "MOD005", "KGS006", "TWS007", "SWS008"]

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

  return schoolCodes.map((code, index) => {
    const fullName = `${schoolNames[index]} ${district} ${index + 1}`
    const { min, max } = baseValues[cardType]
    const count = Math.floor(Math.random() * (max - min + 1)) + min

    return {
      schoolCode: code,
      school: fullName,
      count,
      lastUpdated: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      status: Math.random() > 0.8 ? "Action Required" : "Up to Date",
      contactPerson: `Principal ${String.fromCharCode(65 + index)}`,
      phone: `+91 ${Math.floor(Math.random() * 9000000000) + 1000000000}`,
    }
  })
}

const generateStudentData = (schoolCode: string, schoolName: string, count: number): StudentDetails[] => {
  const firstNames = ["Amit", "Priya", "Rahul", "Sneha", "Arjun", "Kavya", "Ravi", "Meera", "Suresh", "Anita"]
  const lastNames = ["Kumar", "Sharma", "Patel", "Singh", "Gupta", "Verma", "Yadav", "Mishra", "Joshi", "Agarwal"]
  const fatherNames = [
    "Ramesh",
    "Suresh",
    "Mahesh",
    "Dinesh",
    "Naresh",
    "Mukesh",
    "Rajesh",
    "Umesh",
    "Ganesh",
    "Hitesh",
  ]
  const branches = ["State Bank Main", "HDFC Central", "ICICI Park Street", "Axis College Road", "PNB Market"]
  const statuses = ["Approved", "Pending", "Rejected", "Under Review"]

  return Array.from({ length: count }, (_, index) => {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
    const fatherName = fatherNames[Math.floor(Math.random() * fatherNames.length)]
    const branch = branches[Math.floor(Math.random() * branches.length)]

    return {
      id: `STU${schoolCode}${String(index + 1).padStart(3, "0")}`,
      name: `${firstName} ${lastName}`,
      banglaSikhaId: `BS${Math.floor(Math.random() * 900000) + 100000}`,
      fatherName: `${fatherName} ${lastName}`,
      schoolName,
      accountNumber: `${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      ifscCode: `SBIN000${Math.floor(Math.random() * 9000) + 1000}`,
      branchName: branch,
      udinNumber: `UDIN${Math.floor(Math.random() * 900000000) + 100000000}`,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      applicationDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    }
  })
}

const cardTitles = {
  total: "Total Students",
  approved: "Approved Declarations",
  rejected: "Rejected Students",
  pending: "Pending Declarations",
}

const cardIcons = {
  total: Users,
  approved: FileCheck,
  rejected: XCircle,
  pending: Clock,
}

type SchoolViewProps = {
  district: string
  cardType: CardType
  onBack: () => void
  onLogout: () => void
}

export function SchoolView({ district, cardType, onBack, onLogout }: SchoolViewProps) {
  const [activeTab, setActiveTab] = useState("cards")
  const [selectedSchool, setSelectedSchool] = useState<string | null>(null)
  const [studentSearch, setStudentSearch] = useState("")

  const schoolData = generateSchoolData(district, cardType)
  const Icon = cardIcons[cardType]

  const selectedSchoolData = selectedSchool ? schoolData.find((s) => s.schoolCode === selectedSchool) : null

  const studentData = selectedSchoolData
    ? generateStudentData(selectedSchoolData.schoolCode, selectedSchoolData.school, selectedSchoolData.count)
    : []

  const filteredStudents = studentData.filter(
    (student) =>
      student.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
      student.banglaSikhaId.toLowerCase().includes(studentSearch.toLowerCase()) ||
      student.fatherName.toLowerCase().includes(studentSearch.toLowerCase()),
  )

  const exportToExcel = () => {
    const csvContent = [
      [
        "Name",
        "Bangla Sikha ID",
        "Father Name",
        "School Name",
        "A/C Number",
        "IFSC Code",
        "Branch Name",
        "UDIN Number",
        "Status",
        "Application Date",
      ],
      ...filteredStudents.map((student) => [
        student.name,
        student.banglaSikhaId,
        student.fatherName,
        student.schoolName,
        student.accountNumber,
        student.ifscCode,
        student.branchName,
        student.udinNumber,
        student.status,
        student.applicationDate,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${selectedSchoolData?.schoolCode}_students.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  if (selectedSchool && selectedSchoolData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <div className="flex items-center gap-6">
                <Button
                  variant="ghost"
                  onClick={() => setSelectedSchool(null)}
                  className="hover:bg-blue-50 hover:text-blue-700 transition-all duration-200"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Schools
                </Button>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent">
                    {selectedSchoolData.schoolCode} - Student Details
                  </h1>
                  <p className="text-sm text-slate-600 mt-1">{selectedSchoolData.school}</p>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={onLogout}
                className="border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 transition-all duration-200 bg-transparent"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b border-slate-200">
              <div className="flex justify-between items-center">
                <CardTitle className="text-xl font-bold text-slate-800">
                  Student Details - {selectedSchoolData.schoolCode}
                </CardTitle>
                <div className="flex gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <Input
                      placeholder="Search students..."
                      value={studentSearch}
                      onChange={(e) => setStudentSearch(e.target.value)}
                      className="pl-10 w-64 bg-white border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                  <Button
                    onClick={exportToExcel}
                    className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white border-0 shadow-md"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export Excel
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50 hover:bg-slate-50">
                      <TableHead className="font-semibold text-slate-700">Name</TableHead>
                      <TableHead className="font-semibold text-slate-700">Bangla Sikha ID</TableHead>
                      <TableHead className="font-semibold text-slate-700">Father Name</TableHead>
                      <TableHead className="font-semibold text-slate-700">A/C Number</TableHead>
                      <TableHead className="font-semibold text-slate-700">IFSC Code</TableHead>
                      <TableHead className="font-semibold text-slate-700">Branch Name</TableHead>
                      <TableHead className="font-semibold text-slate-700">UDIN Number</TableHead>
                      <TableHead className="font-semibold text-slate-700">Status</TableHead>
                      <TableHead className="font-semibold text-slate-700">Application Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStudents.map((student) => (
                      <TableRow key={student.id} className="hover:bg-blue-50/50 transition-colors">
                        <TableCell className="font-medium text-slate-800">{student.name}</TableCell>
                        <TableCell className="text-slate-700 font-mono">{student.banglaSikhaId}</TableCell>
                        <TableCell className="text-slate-700">{student.fatherName}</TableCell>
                        <TableCell className="text-slate-700 font-mono">{student.accountNumber}</TableCell>
                        <TableCell className="text-slate-700 font-mono">{student.ifscCode}</TableCell>
                        <TableCell className="text-slate-700">{student.branchName}</TableCell>
                        <TableCell className="text-slate-700 font-mono">{student.udinNumber}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              student.status === "Approved"
                                ? "default"
                                : student.status === "Rejected"
                                  ? "destructive"
                                  : "secondary"
                            }
                            className={
                              student.status === "Approved"
                                ? "bg-green-100 text-green-700 border-green-200"
                                : student.status === "Rejected"
                                  ? "bg-red-100 text-red-700 border-red-200"
                                  : "bg-yellow-100 text-yellow-700 border-yellow-200"
                            }
                          >
                            {student.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-slate-700">{student.applicationDate}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              {filteredStudents.length === 0 && (
                <div className="text-center py-12 text-slate-500">
                  <Users className="h-12 w-12 mx-auto mb-4 text-slate-300" />
                  <p className="text-lg font-medium">No students found</p>
                  <p className="text-sm">Try adjusting your search criteria</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Calculate summary stats
  const totalCount = schoolData.reduce((sum, school) => sum + school.count, 0)
  const averageCount = Math.round(totalCount / schoolData.length)
  const highestSchool = schoolData.reduce((max, school) => (school.count > max.count ? school : max))
  const lowestSchool = schoolData.reduce((min, school) => (school.count < min.count ? school : min))

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-6">
              <Button
                variant="ghost"
                onClick={onBack}
                className="hover:bg-blue-50 hover:text-blue-700 transition-all duration-200"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Districts
              </Button>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent">
                  {district} - School-wise {cardTitles[cardType]}
                </h1>
                <p className="text-sm text-slate-600 mt-1">Detailed breakdown by school with comprehensive analytics</p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={onLogout}
              className="border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 transition-all duration-200 bg-transparent"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-100">Total Count</CardTitle>
              <Icon className="h-6 w-6 text-blue-200" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{totalCount.toLocaleString()}</div>
              <p className="text-xs text-blue-200 mt-1">Across {schoolData.length} schools</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-emerald-100">Average per School</CardTitle>
              <School className="h-6 w-6 text-emerald-200" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{averageCount}</div>
              <p className="text-xs text-emerald-200 mt-1">Mean value</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-100">Highest</CardTitle>
              <TrendingUp className="h-6 w-6 text-orange-200" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{highestSchool.count}</div>
              <p className="text-xs text-orange-200 mt-1 truncate">{highestSchool.school}</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-100">Lowest</CardTitle>
              <TrendingDown className="h-6 w-6 text-purple-200" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{lowestSchool.count}</div>
              <p className="text-xs text-purple-200 mt-1 truncate">{lowestSchool.school}</p>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white/80 backdrop-blur-md border border-slate-200 shadow-sm">
            <TabsTrigger
              value="cards"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-500 data-[state=active]:text-white transition-all duration-200"
            >
              Card View
            </TabsTrigger>
            <TabsTrigger
              value="table"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-500 data-[state=active]:text-white transition-all duration-200"
            >
              Data Table
            </TabsTrigger>
            <TabsTrigger
              value="chart"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-500 data-[state=active]:text-white transition-all duration-200"
            >
              Comparison Chart
            </TabsTrigger>
          </TabsList>

          <TabsContent value="cards" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {schoolData.map((school, index) => {
                const gradients = [
                  "from-blue-500 to-cyan-500",
                  "from-emerald-500 to-teal-500",
                  "from-orange-500 to-red-500",
                  "from-purple-500 to-pink-500",
                  "from-indigo-500 to-blue-500",
                  "from-green-500 to-emerald-500",
                ]
                const gradient = gradients[index % gradients.length]

                return (
                  <Card
                    key={school.schoolCode}
                    className="group hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-white/90 backdrop-blur-sm border-0 shadow-lg overflow-hidden cursor-pointer"
                    onClick={() => setSelectedSchool(school.schoolCode)}
                  >
                    <div className={`h-2 bg-gradient-to-r ${gradient}`} />
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg font-bold text-slate-800 group-hover:text-slate-900 transition-colors">
                            {school.schoolCode}
                          </CardTitle>
                          <p className="text-sm text-slate-600 mt-1 leading-tight">{school.school}</p>
                        </div>
                        <Badge
                          variant={school.status === "Action Required" ? "destructive" : "secondary"}
                          className={
                            school.status === "Action Required"
                              ? "bg-red-100 text-red-700 border-red-200"
                              : "bg-green-100 text-green-700 border-green-200"
                          }
                        >
                          {school.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-3xl font-bold text-slate-800">{school.count.toLocaleString()}</span>
                        <div className={`p-3 rounded-full bg-gradient-to-r ${gradient} shadow-lg`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <User className="h-4 w-4 text-slate-400" />
                          <span className="font-medium">Contact:</span>
                          <span>{school.contactPerson}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Phone className="h-4 w-4 text-slate-400" />
                          <span className="font-medium">Phone:</span>
                          <span>{school.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Clock className="h-4 w-4 text-slate-400" />
                          <span className="font-medium">Updated:</span>
                          <span>{school.lastUpdated}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-blue-600 font-medium pt-2 border-t border-slate-100">
                          <Eye className="h-4 w-4" />
                          <span>Click to view student details</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="table" className="space-y-6">
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b border-slate-200">
                <CardTitle className="text-xl font-bold text-slate-800">
                  School-wise {cardTitles[cardType]} - {district}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50 hover:bg-slate-50">
                      <TableHead className="font-semibold text-slate-700">School Code</TableHead>
                      <TableHead className="font-semibold text-slate-700">School Name</TableHead>
                      <TableHead className="text-right font-semibold text-slate-700">Count</TableHead>
                      <TableHead className="font-semibold text-slate-700">Contact Person</TableHead>
                      <TableHead className="font-semibold text-slate-700">Phone</TableHead>
                      <TableHead className="font-semibold text-slate-700">Last Updated</TableHead>
                      <TableHead className="font-semibold text-slate-700">Status</TableHead>
                      <TableHead className="font-semibold text-slate-700">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {schoolData.map((school, index) => (
                      <TableRow key={school.schoolCode} className="hover:bg-blue-50/50 transition-colors">
                        <TableCell className="font-bold text-lg text-slate-800">{school.schoolCode}</TableCell>
                        <TableCell className="font-medium max-w-xs">
                          <div className="truncate text-slate-700" title={school.school}>
                            {school.school}
                          </div>
                        </TableCell>
                        <TableCell className="text-right font-bold text-lg text-slate-800">
                          {school.count.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-slate-700">{school.contactPerson}</TableCell>
                        <TableCell className="text-slate-700">{school.phone}</TableCell>
                        <TableCell className="text-slate-700">{school.lastUpdated}</TableCell>
                        <TableCell>
                          <Badge
                            variant={school.status === "Action Required" ? "destructive" : "secondary"}
                            className={
                              school.status === "Action Required"
                                ? "bg-red-100 text-red-700 border-red-200"
                                : "bg-green-100 text-green-700 border-green-200"
                            }
                          >
                            {school.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            onClick={() => setSelectedSchool(school.schoolCode)}
                            className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white border-0 shadow-sm"
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View Students
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="chart" className="space-y-6">
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b border-slate-200">
                <CardTitle className="text-xl font-bold text-slate-800">
                  School Comparison - {cardTitles[cardType]}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <ChartContainer
                  config={{
                    count: {
                      label: "Count",
                      color: "hsl(217, 91%, 60%)",
                    },
                  }}
                  className="h-[500px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={schoolData} margin={{ top: 20, right: 30, left: 20, bottom: 100 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis
                        dataKey="school"
                        angle={-45}
                        textAnchor="end"
                        height={120}
                        interval={0}
                        fontSize={10}
                        stroke="#64748b"
                      />
                      <YAxis stroke="#64748b" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="count" fill="url(#colorGradient)" name="Count" radius={[4, 4, 0, 0]} />
                      <defs>
                        <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3b82f6" />
                          <stop offset="100%" stopColor="#1d4ed8" />
                        </linearGradient>
                      </defs>
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
