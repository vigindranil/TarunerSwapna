"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { RefreshCw, Shield, User, Lock } from "lucide-react"

interface LoginFormProps {
  onLogin: () => void
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [userId, setUserId] = useState("")
  const [password, setPassword] = useState("")
  const [captcha, setCaptcha] = useState("")
  const [captchaValue, setCaptchaValue] = useState(generateCaptcha())
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  function generateCaptcha() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
    let result = ""
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return result
  }

  const refreshCaptcha = () => {
    setCaptchaValue(generateCaptcha())
    setCaptcha("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (!userId || !password || !captcha) {
      setError("All fields are required")
      setIsLoading(false)
      return
    }

    if (captcha.toUpperCase() !== captchaValue) {
      setError("Invalid captcha")
      setIsLoading(false)
      refreshCaptcha()
      return
    }

    // Demo credentials
    if (userId === "admin" && password === "admin123") {
      onLogin()
    } else {
      setError("Invalid credentials")
    }

    setIsLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-500"></div>

      <div className="relative z-10 w-full max-w-md p-4">
        <Card className="backdrop-blur-xl bg-white/95 border-0 shadow-2xl shadow-black/20 overflow-hidden">
          {/* Colorful top accent */}
          <div className="h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500"></div>

          <CardHeader className="text-center space-y-4 pb-6">
            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <Shield className="w-8 h-8 text-white" />
            </div>

            <div className="space-y-2">
              <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Taruner Swapna
              </CardTitle>
              <CardDescription className="text-lg font-medium text-gray-600">
                Self Declaration Admin Portal
              </CardDescription>
              <p className="text-sm text-gray-500">Secure access to administrative dashboard</p>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="userId" className="flex items-center gap-2 text-gray-700 font-medium">
                  <div className="w-5 h-5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                    <User className="w-3 h-3 text-white" />
                  </div>
                  User ID
                </Label>
                <Input
                  id="userId"
                  type="text"
                  placeholder="Enter your user ID"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  className="h-12 border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 bg-gray-50/50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="flex items-center gap-2 text-gray-700 font-medium">
                  <div className="w-5 h-5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <Lock className="w-3 h-3 text-white" />
                  </div>
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200 bg-gray-50/50"
                />
              </div>

              <div className="space-y-3">
                <Label htmlFor="captcha" className="flex items-center gap-2 text-gray-700 font-medium">
                  <div className="w-5 h-5 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center">
                    <Shield className="w-3 h-3 text-white" />
                  </div>
                  Security Verification
                </Label>

                <div className="flex gap-3">
                  <div className="flex-1 flex items-center gap-3">
                    <div className="bg-gradient-to-r from-gray-100 to-gray-200 px-4 py-3 rounded-lg border-2 border-gray-200 font-mono text-xl font-bold tracking-wider text-gray-800 shadow-inner">
                      {captchaValue}
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={refreshCaptcha}
                      className="h-12 w-12 border-2 border-gray-200 hover:border-green-500 hover:bg-green-50 transition-all duration-200 bg-transparent"
                    >
                      <RefreshCw className="w-4 h-4 text-green-600" />
                    </Button>
                  </div>
                </div>

                <Input
                  id="captcha"
                  type="text"
                  placeholder="Enter the code above"
                  value={captcha}
                  onChange={(e) => setCaptcha(e.target.value)}
                  className="h-12 border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 bg-gray-50/50"
                />
              </div>

              {error && (
                <Alert variant="destructive" className="border-red-200 bg-red-50">
                  <AlertDescription className="text-red-700">{error}</AlertDescription>
                </Alert>
              )}

              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Signing in...
                  </div>
                ) : (
                  "Sign In to Dashboard"
                )}
              </Button>
            </form>

            <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200">
              <div className="text-center space-y-2">
                <p className="text-sm font-semibold text-gray-700 flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  Demo Credentials
                </p>
                <div className="space-y-1">
                  <p className="text-sm text-gray-600">
                    User ID: <code className="bg-blue-100 text-blue-800 px-2 py-1 rounded font-mono">admin</code>
                  </p>
                  <p className="text-sm text-gray-600">
                    Password:{" "}
                    <code className="bg-purple-100 text-purple-800 px-2 py-1 rounded font-mono">admin123</code>
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
