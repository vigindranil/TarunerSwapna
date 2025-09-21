"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from "recharts"
import {
  ArrowLeft,
  LogOut,
  MapPin,
  BarChart3,
  Grid3X3,
  TableIcon,
  TrendingUp,
  Users,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react"
import type { CardType } from "./admin-dashboard"

interface DistrictViewProps {
  cardType: CardType
  onDistrictClick: (district: string) => void
  onBack: () => void
  onLogout: () => void
}

const districtData = {
  total: [
    { district: "Kolkata", count: 4250, percentage: 22.1, trend: "+5.2%" },
    { district: "North 24 Parganas", count: 3890, percentage: 20.2, trend: "+3.8%" },
    { district: "South 24 Parganas", count: 2850, percentage: 14.8, trend: "+2.1%" },
    { district: "Howrah", count: 2180, percentage: 11.3, trend: "+4.5%" },
    { district: "Hooghly", count: 1950, percentage: 10.1, trend: "+1.9%" },
    { district: "Nadia", count: 1720, percentage: 8.9, trend: "+3.2%" },
    { district: "Murshidabad", count: 1480, percentage: 7.7, trend: "+2.8%" },
    { district: "Bardhaman", count: 990, percentage: 5.1, trend: "+1.5%" },
  ],
  approved: [
    { district: "Kolkata", count: 3680, percentage: 23.7, trend: "+6.1%" },
    { district: "North 24 Parganas", count: 3150, percentage: 20.3, trend: "+4.2%" },
    { district: "South 24 Parganas", count: 2320, percentage: 14.9, trend: "+2.8%" },
    { district: "Howrah", count: 1780, percentage: 11.5, trend: "+5.1%" },
    { district: "Hooghly", count: 1520, percentage: 9.8, trend: "+2.3%" },
    { district: "Nadia", count: 1390, percentage: 9.0, trend: "+3.7%" },
    { district: "Murshidabad", count: 1120, percentage: 7.2, trend: "+3.1%" },
    { district: "Bardhaman", count: 590, percentage: 3.8, trend: "+1.8%" },
  ],
  rejected: [
    { district: "Kolkata", count: 420, percentage: 24.2, trend: "+2.1%" },
    { district: "North 24 Parganas", count: 380, percentage: 21.9, trend: "+1.8%" },
    { district: "South 24 Parganas", count: 290, percentage: 16.7, trend: "+1.2%" },
    { district: "Howrah", count: 250, percentage: 14.4, trend: "+2.3%" },
    { district: "Hooghly", count: 220, percentage: 12.7, trend: "+0.9%" },
    { district: "Nadia", count: 190, percentage: 11.0, trend: "+1.5%" },
    { district: "Murshidabad", count: 160, percentage: 9.2, trend: "+1.1%" },
    { district: "Bardhaman", count: 120, percentage: 6.9, trend: "+0.7%" },
  ],
  pending: [
    { district: "Kolkata", count: 150, percentage: 13.2, trend: "-1.2%" },
    { district: "North 24 Parganas", count: 160, percentage: 14.1, trend: "-0.8%" },
    { district: "South 24 Parganas", count: 140, percentage: 12.3, trend: "-0.5%" },
    { district: "Howrah", count: 150, percentage: 13.2, trend: "-1.1%" },
    { district: "Hooghly", count: 110, percentage: 9.7, trend: "-0.3%" },
    { district: "Nadia", count: 140, percentage: 12.3, trend: "-0.9%" },
    { district: "Murshidabad", count: 140, percentage: 12.3, trend: "-0.6%" },
    { district: "Bardhaman", count: 180, percentage: 15.9, trend: "-1.4%" },
  ],
}

const cardTitles = {
  total: "Total Students",
  approved: "Approved Declarations",
  rejected: "Rejected Students",
  pending: "Pending Declarations",
}

const cardColors = {
  total: "from-blue-500 via-blue-600 to-indigo-700",
  approved: "from-emerald-500 via-green-600 to-teal-700",
  rejected: "from-red-500 via-rose-600 to-pink-700",
  pending: "from-amber-500 via-orange-600 to-yellow-700",
}

const cardBgColors = {
  total: "from-blue-50 via-indigo-50 to-purple-50",
  approved: "from-emerald-50 via-green-50 to-teal-50",
  rejected: "from-red-50 via-rose-50 to-pink-50",
  pending: "from-amber-50 via-orange-50 to-yellow-50",
}

const cardIcons = {
  total: Users,
  approved: CheckCircle,
  rejected: XCircle,
  pending: Clock,
}

export function DistrictView({ cardType, onDistrictClick, onBack, onLogout }: DistrictViewProps) {
  const [activeTab, setActiveTab] = useState("cards")
  const data = districtData[cardType]
  const CardIcon = cardIcons[cardType]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={onBack}
                className="bg-white/50 hover:bg-white/80 border border-slate-200"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
              <div className="flex items-center space-x-3">
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${cardColors[cardType]} rounded-xl flex items-center justify-center shadow-lg`}
                >
                  <CardIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                    District-wise {cardTitles[cardType]}
                  </h1>
                  <p className="text-sm text-slate-500 font-medium">West Bengal Districts - Detailed breakdown</p>
                </div>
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
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <div className="flex justify-center">
            <TabsList className="grid w-fit grid-cols-3 bg-white/70 backdrop-blur-lg border border-white/30 shadow-2xl rounded-2xl p-2 gap-2">
              <TabsTrigger
                value="cards"
                className="flex items-center gap-3 font-semibold px-6 py-3 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:bg-white/50"
              >
                <Grid3X3 className="w-5 h-5" />
                Card View
              </TabsTrigger>
              <TabsTrigger
                value="table"
                className="flex items-center gap-3 font-semibold px-6 py-3 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:bg-white/50"
              >
                <TableIcon className="w-5 h-5" />
                Table View
              </TabsTrigger>
              <TabsTrigger
                value="chart"
                className="flex items-center gap-3 font-semibold px-6 py-3 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:bg-white/50"
              >
                <BarChart3 className="w-5 h-5" />
                Chart View
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="cards" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {data.map((item, index) => (
                <Card
                  key={item.district}
                  className={`cursor-pointer group relative overflow-hidden border-0 shadow-xl bg-gradient-to-br ${cardBgColors[cardType]} hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 rounded-2xl`}
                  onClick={() => onDistrictClick(item.district)}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 relative z-10">
                    <div className="flex-1">
                      <CardTitle className="text-lg font-bold text-slate-800 mb-1">{item.district}</CardTitle>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-semibold px-2 py-1 rounded-full ${
                            item.trend.startsWith("+") ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                          }`}
                        >
                          {item.trend}
                        </span>
                      </div>
                    </div>
                    <div
                      className={`w-14 h-14 bg-gradient-to-br ${cardColors[cardType]} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <MapPin className="h-6 w-6 text-white" />
                    </div>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="text-3xl font-bold text-slate-800 mb-2">{item.count.toLocaleString()}</div>
                    <p className="text-sm text-slate-600 font-semibold mb-4">{item.percentage}% of total</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-slate-500">
                        <span>Progress</span>
                        <span>{item.percentage}%</span>
                      </div>
                      <div className="w-full bg-white/60 rounded-full h-3 shadow-inner">
                        <div
                          className={`h-3 bg-gradient-to-r ${cardColors[cardType]} rounded-full transition-all duration-700 shadow-sm`}
                          style={{ width: `${Math.min(item.percentage * 4, 100)}%` }}
                        />
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-medium">Click to view schools</span>
                      <TrendingUp className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="table" className="space-y-6">
            <Card className="bg-white/70 backdrop-blur-lg border border-white/30 shadow-2xl rounded-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200">
                <div className="flex items-center space-x-4">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${cardColors[cardType]} rounded-xl flex items-center justify-center shadow-lg`}
                  >
                    <TableIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-bold text-slate-800">
                      District-wise {cardTitles[cardType]}
                    </CardTitle>
                    <p className="text-sm text-slate-600 mt-1">West Bengal Districts Overview</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-200 bg-slate-50/50">
                      <TableHead className="font-bold text-slate-700 py-4 px-6">District</TableHead>
                      <TableHead className="text-right font-bold text-slate-700 py-4">Count</TableHead>
                      <TableHead className="text-right font-bold text-slate-700 py-4">Percentage</TableHead>
                      <TableHead className="text-right font-bold text-slate-700 py-4">Trend</TableHead>
                      <TableHead className="text-right font-bold text-slate-700 py-4 px-6">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.map((item, index) => (
                      <TableRow key={item.district} className="border-slate-100 hover:bg-slate-50/70 transition-colors">
                        <TableCell className="font-semibold text-slate-800 py-4 px-6">{item.district}</TableCell>
                        <TableCell className="text-right font-bold text-slate-800 text-lg">
                          {item.count.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right text-slate-600 font-semibold">{item.percentage}%</TableCell>
                        <TableCell className="text-right">
                          <span
                            className={`font-semibold px-3 py-1 rounded-full text-sm ${
                              item.trend.startsWith("+") ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                            }`}
                          >
                            {item.trend}
                          </span>
                        </TableCell>
                        <TableCell className="text-right px-6">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onDistrictClick(item.district)}
                            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-0 hover:from-blue-600 hover:to-indigo-700 font-semibold shadow-md hover:shadow-lg transition-all duration-200"
                          >
                            View Schools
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
            <Card className="bg-white/70 backdrop-blur-lg border border-white/30 shadow-2xl rounded-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200">
                <div className="flex items-center space-x-4">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${cardColors[cardType]} rounded-xl flex items-center justify-center shadow-lg`}
                  >
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-bold text-slate-800">
                      District Comparison - {cardTitles[cardType]}
                    </CardTitle>
                    <p className="text-sm text-slate-600 mt-1">West Bengal Districts Performance Analysis</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <ChartContainer
                  config={{
                    count: {
                      label: "Count",
                      color:
                        cardType === "total"
                          ? "#3b82f6"
                          : cardType === "approved"
                            ? "#10b981"
                            : cardType === "rejected"
                              ? "#ef4444"
                              : "#f59e0b",
                    },
                  }}
                  className="h-[450px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 100 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.6} />
                      <XAxis
                        dataKey="district"
                        angle={-45}
                        textAnchor="end"
                        height={100}
                        tick={{ fill: "#64748b", fontSize: 12, fontWeight: 500 }}
                      />
                      <YAxis tick={{ fill: "#64748b", fontSize: 12, fontWeight: 500 }} />
                      <ChartTooltip content={<ChartTooltipContent />} cursor={{ fill: "rgba(59, 130, 246, 0.1)" }} />
                      <Bar
                        dataKey="count"
                        fill={
                          cardType === "total"
                            ? "#3b82f6"
                            : cardType === "approved"
                              ? "#10b981"
                              : cardType === "rejected"
                                ? "#ef4444"
                                : "#f59e0b"
                        }
                        name="Count"
                        radius={[6, 6, 0, 0]}
                      />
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
