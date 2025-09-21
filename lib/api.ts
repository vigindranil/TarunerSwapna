// API utility functions for the admin portal

export interface LoginCredentials {
  userId: string
  password: string
  captcha: string
  captchaValue: string
}

export interface LoginResponse {
  success: boolean
  user?: {
    id: string
    name: string
    role: string
  }
  token?: string
  error?: string
}

export interface DashboardStats {
  totalStudents: number
  totalApproved: number
  totalRejected: number
  totalPending: number
  trends: {
    totalStudents: number
    totalApproved: number
    totalRejected: number
    totalPending: number
  }
  lastUpdated: string
}

export interface ChartData {
  day: string
  totalStudents: number
  approved: number
  rejected: number
  pending: number
}

export interface DistrictData {
  district: string
  count: number
  percentage: number
}

export interface SchoolData {
  id: string
  school: string
  count: number
  lastUpdated: string
  status: string
  contactPerson: string
  phone: string
  email: string
  address: string
}

// API functions
export const api = {
  // Authentication
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    })
    return response.json()
  },

  // Dashboard data
  getDashboardStats: async (): Promise<DashboardStats> => {
    const response = await fetch("/api/dashboard/stats")
    return response.json()
  },

  getChartData: async (): Promise<ChartData[]> => {
    const response = await fetch("/api/dashboard/charts")
    return response.json()
  },

  // District data
  getDistrictData: async (cardType: string): Promise<{ type: string; data: DistrictData[]; lastUpdated: string }> => {
    const response = await fetch(`/api/districts?type=${cardType}`)
    return response.json()
  },

  // School data
  getSchoolData: async (
    district: string,
    cardType: string,
  ): Promise<{
    district: string
    type: string
    data: SchoolData[]
    summary: {
      totalCount: number
      averageCount: number
      schoolCount: number
    }
    lastUpdated: string
  }> => {
    const response = await fetch(`/api/schools?district=${encodeURIComponent(district)}&type=${cardType}`)
    return response.json()
  },
}
