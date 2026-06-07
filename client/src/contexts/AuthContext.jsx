import React, { createContext, useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext()
export const useAuth = () => useContext(AuthContext)

const FILE_URL = "http://localhost:3000/api/auth/"

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) setUser(JSON.parse(storedUser))
    setIsLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      const response = await fetch(FILE_URL + "login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message)
      }
      setUser(data.user)
      localStorage.setItem("user", JSON.stringify(data.user))
      navigate("/profile")

      return { success: true }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  const register = async (username, email, password) => {
    try {
      const response = await fetch(FILE_URL + "register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password })
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message)
      }
      navigate("/login")

      return { success: true }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  const logout = () => {
    const confirmed = window.confirm("Are you sure you want to log out?")
    if (!confirmed) return;

    setUser(null)
    localStorage.removeItem("user")
    navigate("/login")
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}