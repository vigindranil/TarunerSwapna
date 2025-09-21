"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowLeft, LogOut, Search, Download, Filter, Calendar, MapPin, School, Users } from "lucide-react"

interface ReportViewProps {
  onBack: () => void
  onLogout: () => void
}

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
}

export function ReportView({ onBack, onLogout }: ReportViewProps) {
  const [filters, setFilters] = useState({
    district: "All",
    schoolCode: "All",
    status: "Total Student",
    startDate: "",
    endDate: "",
  })

  const [searchTerm, setSearchTerm] = useState("")
  const [filteredData, setFilteredData] = useState<StudentRecord[]>([])
  const [showResults, setShowResults] = useState(false)

  // West Bengal districts
  const districts = [
    "All",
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
    "Paschim Bardhaman",
    "Purba Bardhaman",
    "Cooch Behar",
    "Jalpaiguri",
    "Darjeeling",
    "Kalimpong",
    "Alipurduar",
    "Uttar Dinajpur",
    "Dakshin Dinajpur",
    "Malda",
  ]

  // School codes filtered by district
  const getSchoolCodes = (district: string) => {
    if (district === "All") {
      return [
        "All",
        "KOL001",
        "KOL002",
        "N24P001",
        "N24P002",
        "S24P001",
        "HOW001",
        "HOO001",
        "NAD001",
        "MUR001",
        "BAR001",
      ]
    }
    // Mock school codes based on district
    const districtCodes: { [key: string]: string[] } = {
      Kolkata: ["All", "KOL001", "KOL002", "KOL003", "KOL004"],
      "North 24 Parganas": ["All", "N24P001", "N24P002", "N24P003"],
      "South 24 Parganas": ["All", "S24P001", "S24P002", "S24P003"],
      Howrah: ["All", "HOW001", "HOW002", "HOW003"],
      Hooghly: ["All", "HOO001", "HOO002", "HOO003"],
    }
    return districtCodes[district] || ["All"]
  }

  // Mock data generator
  const generateMockData = (): StudentRecord[] => {
    const mockData: StudentRecord[] = []
    const names = [
      "Rahul Kumar",
      "Priya Sharma",
      "Amit Das",
      "Sneha Roy",
      "Rajesh Ghosh",
      "Anita Banerjee",
      "Suresh Pal",
      "Meera Singh",
    ]
    const fatherNames = [
      "Ram Kumar",
      "Shyam Sharma",
      "Gopal Das",
      "Hari Roy",
      "Krishna Ghosh",
      "Mohan Banerjee",
      "Ravi Pal",
      "Vijay Singh",
    ]
    const statuses: ("Total Student" | "Approved" | "Pending" | "Rejected")[] = [
      "Total Student",
      "Approved",
      "Pending",
      "Rejected",
    ]

    for (let i = 1; i <= 50; i++) {
      mockData.push({
        id: `STU${i.toString().padStart(3, "0")}`,
        name: names[i % names.length],
        banglaSikhaId: `BS${(2024000000 + i).toString()}`,
        fatherName: fatherNames[i % fatherNames.length],
        schoolName: `Government High School ${i}`,
        schoolCode: `GHS${i.toString().padStart(3, "0")}`,
        accountNumber: `${(1234567890 + i).toString()}`,
        ifscCode: `SBIN000${(1000 + i).toString()}`,
        branchName: `Branch ${i}`,
        udinNumber: `UDIN${(20240000 + i).toString()}`,
        district: districts[1 + (i % (districts.length - 1))],
        status: statuses[i % statuses.length],
        submissionDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1)
          .toISOString()
          .split("T")[0],
      })
    }
    return mockData
  }

  const handleSubmit = () => {
    let data = generateMockData()

    // Apply filters
    if (filters.district !== "All") {
      data = data.filter((record) => record.district === filters.district)
    }

    if (filters.schoolCode !== "All") {
      data = data.filter((record) => record.schoolCode === filters.schoolCode)
    }

    if (filters.status !== "Total Student") {
      data = data.filter((record) => record.status === filters.status)
    }

    if (filters.startDate) {
      data = data.filter((record) => record.submissionDate >= filters.startDate)
    }

    if (filters.endDate) {
      data = data.filter((record) => record.submissionDate <= filters.endDate)
    }

    setFilteredData(data)
    setShowResults(true)
  }

  const handleExportToExcel = () => {
    // Mock export functionality
    const csvContent = [
      [
        "Name",
        "Bangla Sikha ID",
        "Father Name",
        "School Name",
        "School Code",
        "Account Number",
        "IFSC Code",
        "Branch Name",
        "UDIN Number",
        "District",
        "Status",
        "Submission Date",
      ],
      ...filteredData.map((record) => [
        record.name,
        record.banglaSikhaId,
        record.fatherName,
        record.schoolName,
        record.schoolCode,
        record.accountNumber,
        record.ifscCode,
        record.branchName,
        record.udinNumber,
        record.district,
        record.status,
        record.submissionDate,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "student_report.csv"
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const filteredSearchData = filteredData.filter(
    (record) =>
      record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.banglaSikhaId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.schoolCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.fatherName.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={onBack}
                className="text-slate-600 hover:text-slate-800 hover:bg-slate-100"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
              <div className="h-6 w-px bg-slate-300" />
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                  Student Reports
                </h1>
                <p className="text-sm text-slate-500 font-medium">Generate and export student data reports</p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={onLogout}
              className="bg-white/50 hover:bg-white/80 border-slate-200 text-slate-700 font-medium"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Card className="bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 backdrop-blur-sm border-0 shadow-2xl shadow-blue-500/10">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mr-3 shadow-lg">
                  <Filter className="w-6 h-6 text-white" />
                </div>
                Advanced Report Filters
              </CardTitle>
              <p className="text-slate-600 font-medium ml-14">
                Configure your search parameters to generate detailed student reports
              </p>
            </CardHeader>
            <CardContent className="pt-2">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                <div className="space-y-3">
                  <Label htmlFor="district" className="text-sm font-bold text-slate-700 flex items-center">
                    <div className="p-1 bg-gradient-to-br from-blue-400 to-blue-600 rounded-md mr-2">
                      <MapPin className="w-3 h-3 text-white" />
                    </div>
                    District
                  </Label>
                  <Select
                    value={filters.district}
                    onValueChange={(value) => {
                      setFilters((prev) => ({ ...prev, district: value, schoolCode: "All" }))
                    }}
                  >
                    <SelectTrigger className="bg-white/90 border-2 border-blue-200/60 hover:border-blue-300 focus:border-blue-500 shadow-md hover:shadow-lg transition-all duration-200 h-12">
                      <SelectValue placeholder="Select District" />
                    </SelectTrigger>
                    <SelectContent className="bg-white/95 backdrop-blur-sm border-blue-200">
                      {districts.map((district) => (
                        <SelectItem key={district} value={district} className="hover:bg-blue-50">
                          {district}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="schoolCode" className="text-sm font-bold text-slate-700 flex items-center">
                    <div className="p-1 bg-gradient-to-br from-green-400 to-green-600 rounded-md mr-2">
                      <School className="w-3 h-3 text-white" />
                    </div>
                    School Code
                  </Label>
                  <Select
                    value={filters.schoolCode}
                    onValueChange={(value) => {
                      setFilters((prev) => ({ ...prev, schoolCode: value }))
                    }}
                  >
                    <SelectTrigger className="bg-white/90 border-2 border-green-200/60 hover:border-green-300 focus:border-green-500 shadow-md hover:shadow-lg transition-all duration-200 h-12">
                      <SelectValue placeholder="Select School" />
                    </SelectTrigger>
                    <SelectContent className="bg-white/95 backdrop-blur-sm border-green-200">
                      {getSchoolCodes(filters.district).map((code) => (
                        <SelectItem key={code} value={code} className="hover:bg-green-50">
                          {code}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="status" className="text-sm font-bold text-slate-700 flex items-center">
                    <div className="p-1 bg-gradient-to-br from-purple-400 to-purple-600 rounded-md mr-2">
                      <Users className="w-3 h-3 text-white" />
                    </div>
                    Status
                  </Label>
                  <Select
                    value={filters.status}
                    onValueChange={(value) => {
                      setFilters((prev) => ({ ...prev, status: value as any }))
                    }}
                  >
                    <SelectTrigger className="bg-white/90 border-2 border-purple-200/60 hover:border-purple-300 focus:border-purple-500 shadow-md hover:shadow-lg transition-all duration-200 h-12">
                      <SelectValue placeholder="Select Status" />
                    </SelectTrigger>
                    <SelectContent className="bg-white/95 backdrop-blur-sm border-purple-200">
                      <SelectItem value="Total Student" className="hover:bg-purple-50">
                        Total Student
                      </SelectItem>
                      <SelectItem value="Approved" className="hover:bg-green-50">
                        Approved
                      </SelectItem>
                      <SelectItem value="Pending" className="hover:bg-yellow-50">
                        Pending
                      </SelectItem>
                      <SelectItem value="Rejected" className="hover:bg-red-50">
                        Rejected
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="startDate" className="text-sm font-bold text-slate-700 flex items-center">
                    <div className="p-1 bg-gradient-to-br from-orange-400 to-orange-600 rounded-md mr-2">
                      <Calendar className="w-3 h-3 text-white" />
                    </div>
                    Start Date
                  </Label>
                  <Input
                    type="date"
                    value={filters.startDate}
                    onChange={(e) => setFilters((prev) => ({ ...prev, startDate: e.target.value }))}
                    className="bg-white/90 border-2 border-orange-200/60 hover:border-orange-300 focus:border-orange-500 shadow-md hover:shadow-lg transition-all duration-200 h-12"
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="endDate" className="text-sm font-bold text-slate-700 flex items-center">
                    <div className="p-1 bg-gradient-to-br from-red-400 to-red-600 rounded-md mr-2">
                      <Calendar className="w-3 h-3 text-white" />
                    </div>
                    End Date
                  </Label>
                  <Input
                    type="date"
                    value={filters.endDate}
                    onChange={(e) => setFilters((prev) => ({ ...prev, endDate: e.target.value }))}
                    className="bg-white/90 border-2 border-red-200/60 hover:border-red-300 focus:border-red-500 shadow-md hover:shadow-lg transition-all duration-200 h-12"
                  />
                </div>
              </div>

              <div className="mt-8 flex justify-center">
                <Button
                  onClick={handleSubmit}
                  className="bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 hover:from-blue-600 hover:via-purple-600 hover:to-indigo-700 text-white font-bold px-12 py-4 text-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 rounded-xl"
                >
                  <Search className="w-5 h-5 mr-3" />
                  Generate Detailed Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results Section */}
        {showResults && (
          <Card className="bg-white/60 backdrop-blur-sm border-slate-200/60 shadow-lg">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-slate-800">
                  Student Report Results ({filteredSearchData.length} records)
                </CardTitle>
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    <Input
                      placeholder="Search students..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white/80 border-slate-200 w-64"
                    />
                  </div>
                  <Button
                    onClick={handleExportToExcel}
                    className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export to Excel
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50/80">
                      <TableHead className="font-semibold text-slate-700">Name</TableHead>
                      <TableHead className="font-semibold text-slate-700">Bangla Sikha ID</TableHead>
                      <TableHead className="font-semibold text-slate-700">Father Name</TableHead>
                      <TableHead className="font-semibold text-slate-700">School Name</TableHead>
                      <TableHead className="font-semibold text-slate-700">School Code</TableHead>
                      <TableHead className="font-semibold text-slate-700">Account Number</TableHead>
                      <TableHead className="font-semibold text-slate-700">IFSC Code</TableHead>
                      <TableHead className="font-semibold text-slate-700">Branch Name</TableHead>
                      <TableHead className="font-semibold text-slate-700">UDIN Number</TableHead>
                      <TableHead className="font-semibold text-slate-700">District</TableHead>
                      <TableHead className="font-semibold text-slate-700">Status</TableHead>
                      <TableHead className="font-semibold text-slate-700">Submission Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSearchData.map((record) => (
                      <TableRow key={record.id} className="hover:bg-slate-50/60">
                        <TableCell className="font-medium text-slate-800">{record.name}</TableCell>
                        <TableCell className="text-slate-600">{record.banglaSikhaId}</TableCell>
                        <TableCell className="text-slate-600">{record.fatherName}</TableCell>
                        <TableCell className="text-slate-600">{record.schoolName}</TableCell>
                        <TableCell className="font-mono text-slate-800 bg-slate-100/60 rounded px-2 py-1">
                          {record.schoolCode}
                        </TableCell>
                        <TableCell className="font-mono text-slate-600">{record.accountNumber}</TableCell>
                        <TableCell className="font-mono text-slate-600">{record.ifscCode}</TableCell>
                        <TableCell className="text-slate-600">{record.branchName}</TableCell>
                        <TableCell className="font-mono text-slate-600">{record.udinNumber}</TableCell>
                        <TableCell className="text-slate-600">{record.district}</TableCell>
                        <TableCell>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              record.status === "Approved"
                                ? "bg-green-100 text-green-800"
                                : record.status === "Pending"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : record.status === "Rejected"
                                    ? "bg-red-100 text-red-800"
                                    : "bg-blue-100 text-blue-800"
                            }`}
                          >
                            {record.status}
                          </span>
                        </TableCell>
                        <TableCell className="text-slate-600">{record.submissionDate}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
