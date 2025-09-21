"use client"

import { useState } from "react"
import { LoginForm } from "@/components/login-form"
import { AdminDashboard } from "@/components/admin-dashboard"

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const handleLogin = () => {
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
  }

  return (
    <main className="min-h-screen bg-background">
      {!isAuthenticated ? <LoginForm onLogin={handleLogin} /> : <AdminDashboard onLogout={handleLogout} />}
    </main>
  )
}
