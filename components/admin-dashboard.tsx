"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, FileCheck, XCircle, Clock, LogOut, TrendingUp, TrendingDown, BarChart3, FileText } from "lucide-react"
import { DashboardCharts } from "@/components/dashboard-charts"
import { DistrictView } from "@/components/district-view"
import { SchoolView } from "@/components/school-view"
import { ReportView } from "@/components/report-view"

interface AdminDashboardProps {
  onLogout: () => void
}

export type ViewType = "dashboard" | "district" | "school" | "report"
export type CardType = "total" | "approved" | "rejected" | "pending"

export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [currentView, setCurrentView] = useState<ViewType>("dashboard")
  const [selectedCard, setSelectedCard] = useState<CardType | null>(null)
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null)

  // Mock data
  const dashboardData = {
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
  }

  const handleCardClick = (cardType: CardType) => {
    setSelectedCard(cardType)
    setCurrentView("district")
  }

  const handleDistrictClick = (district: string) => {
    setSelectedDistrict(district)
    setCurrentView("school")
  }

  const handleBackToDashboard = () => {
    setCurrentView("dashboard")
    setSelectedCard(null)
    setSelectedDistrict(null)
  }

  const handleBackToDistrict = () => {
    setCurrentView("district")
    setSelectedDistrict(null)
  }

  const handleReportClick = () => {
    setCurrentView("report")
  }

  if (currentView === "report") {
    return <ReportView onBack={handleBackToDashboard} onLogout={onLogout} />
  }

  if (currentView === "school" && selectedDistrict) {
    return (
      <SchoolView
        district={selectedDistrict}
        cardType={selectedCard!}
        onBack={handleBackToDistrict}
        onLogout={onLogout}
      />
    )
  }

  if (currentView === "district" && selectedCard) {
    return (
      <DistrictView
        cardType={selectedCard}
        onDistrictClick={handleDistrictClick}
        onBack={handleBackToDashboard}
        onLogout={onLogout}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                  Taruner Swapna Self Declaration Portal
                </h1>
                <p className="text-sm text-slate-500 font-medium">Educational Administration Dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={handleReportClick}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 border-0 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <FileText className="w-4 h-4 mr-2" />
                Reports
              </Button>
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
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card
            className="gradient-card-blue cursor-pointer card-hover border-0 shadow-lg"
            onClick={() => handleCardClick("total")}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-semibold text-white/90">Total Students</CardTitle>
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Users className="h-5 w-5 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white mb-2">{dashboardData.totalStudents.toLocaleString()}</div>
              <div className="flex items-center text-xs text-white/80">
                <TrendingUp className="w-3 h-3 mr-1" />+{dashboardData.trends.totalStudents}% from last month
              </div>
            </CardContent>
          </Card>

          <Card
            className="gradient-card-green cursor-pointer card-hover border-0 shadow-lg"
            onClick={() => handleCardClick("approved")}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-semibold text-white/90">Self Declarations (Approved)</CardTitle>
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <FileCheck className="h-5 w-5 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white mb-2">{dashboardData.totalApproved.toLocaleString()}</div>
              <div className="flex items-center text-xs text-white/80">
                <TrendingUp className="w-3 h-3 mr-1" />+{dashboardData.trends.totalApproved}% from last month
              </div>
            </CardContent>
          </Card>

          <Card
            className="gradient-card-orange cursor-pointer card-hover border-0 shadow-lg"
            onClick={() => handleCardClick("rejected")}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-semibold">Rejected Students</CardTitle>
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <XCircle className="h-5 w-5 text-red-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">{dashboardData.totalRejected.toLocaleString()}</div>
              <div className="flex items-center text-xs text-gray-600">
                <TrendingDown className="w-3 h-3 mr-1 text-red-500" />
                {dashboardData.trends.totalRejected}% from last month
              </div>
            </CardContent>
          </Card>

          <Card
            className="gradient-card-purple cursor-pointer card-hover border-0 shadow-lg"
            onClick={() => handleCardClick("pending")}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-semibold">Pending for Declaration/Rejection</CardTitle>
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="h-5 w-5 text-orange-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">{dashboardData.totalPending.toLocaleString()}</div>
              <div className="flex items-center text-xs text-gray-600">
                <TrendingDown className="w-3 h-3 mr-1 text-green-500" />
                {dashboardData.trends.totalPending}% from last month
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <DashboardCharts />
      </div>
    </div>
  )
}
