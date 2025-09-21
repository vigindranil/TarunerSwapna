"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Legend } from "recharts"
import { TrendingUp, Calendar } from "lucide-react"

const chartData = [
  {
    day: "Mon",
    totalStudents: 2200,
    approved: 1800,
    rejected: 250,
    pending: 150,
  },
  {
    day: "Tue",
    totalStudents: 2400,
    approved: 1950,
    rejected: 280,
    pending: 170,
  },
  {
    day: "Wed",
    totalStudents: 2100,
    approved: 1700,
    rejected: 220,
    pending: 180,
  },
  {
    day: "Thu",
    totalStudents: 2600,
    approved: 2100,
    rejected: 320,
    pending: 180,
  },
  {
    day: "Fri",
    totalStudents: 2300,
    approved: 1850,
    rejected: 290,
    pending: 160,
  },
  {
    day: "Sat",
    totalStudents: 1800,
    approved: 1450,
    rejected: 200,
    pending: 150,
  },
  {
    day: "Sun",
    totalStudents: 1600,
    approved: 1300,
    rejected: 180,
    pending: 120,
  },
]

export function DashboardCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="lg:col-span-2 bg-white/60 backdrop-blur-sm border-white/20 shadow-xl">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl font-bold text-slate-800">Weekly Analytics Overview</CardTitle>
                <CardDescription className="text-slate-600 font-medium">
                  Student declaration statistics for the last 7 days
                </CardDescription>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-sm text-slate-500">
              <Calendar className="w-4 h-4" />
              <span>Last 7 days</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              totalStudents: {
                label: "Total Students",
                color: "#3b82f6",
              },
              approved: {
                label: "Approved",
                color: "#10b981",
              },
              rejected: {
                label: "Rejected",
                color: "#ef4444",
              },
              pending: {
                label: "Pending",
                color: "#f59e0b",
              },
            }}
            className="h-[450px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.6} />
                <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={{ stroke: "#cbd5e1" }} />
                <YAxis tick={{ fill: "#64748b", fontSize: 12 }} axisLine={{ stroke: "#cbd5e1" }} />
                <ChartTooltip content={<ChartTooltipContent />} cursor={{ fill: "rgba(59, 130, 246, 0.1)" }} />
                <Legend wrapperStyle={{ paddingTop: "20px" }} />
                <Bar dataKey="totalStudents" fill="#3b82f6" name="Total Students" radius={[4, 4, 0, 0]} />
                <Bar dataKey="approved" fill="#10b981" name="Approved" radius={[4, 4, 0, 0]} />
                <Bar dataKey="rejected" fill="#ef4444" name="Rejected" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pending" fill="#f59e0b" name="Pending" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 border-blue-200 shadow-lg">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold text-blue-900">Weekly Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-blue-700">Total Processed</span>
            <span className="font-bold text-blue-900">14,400</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-green-700">Success Rate</span>
            <span className="font-bold text-green-800">85.2%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-orange-700">Pending Rate</span>
            <span className="font-bold text-orange-800">11.3%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-red-700">Rejection Rate</span>
            <span className="font-bold text-red-800">3.5%</span>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-green-50 to-emerald-100 border-green-200 shadow-lg">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold text-green-900">Performance Metrics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-green-700">Daily Average</span>
            <span className="font-bold text-green-900">2,057</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-blue-700">Peak Day</span>
            <span className="font-bold text-blue-800">Thursday</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-purple-700">Growth Rate</span>
            <span className="font-bold text-purple-800">+12.4%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-indigo-700">Efficiency</span>
            <span className="font-bold text-indigo-800">94.8%</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
