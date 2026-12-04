import { useContext } from "react";
import { Authcontext } from "../auth.context";
import { loginUser, logout } from "../auth/services/authServices";

export const useAuth = () => {

  const context = useContext(Authcontext)
  const { user, setUser, loading, setLoading } = context;

  const handleLogin = async ({ email, password }) => {
    try {
      const data = await loginUser({ email, password })
      setUser(data)
    }
    catch (error) {
      return Promise.reject(error)
    }

  }

  const handleRegister = async ({ username, email, password }) => {
    try {
      const data = await loginUser({ username, email, password })
      setUser(data)
    }
    catch (error) {
      return Promise.reject(error)
    }
  }

  const handleLogout = async () => {
    setLoading(true)
    try {
      await logout()
      setUser(null)
    } catch (error) {
      return Promise.reject(error)
    } finally {
      setLoading(false)
    }
  }

  return ({ user, loading, handleLogin, handleRegister, handleLogout })
}
