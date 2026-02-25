import { useState, useEffect } from 'react'
import LoginScreen from './components/LoginScreen'
import MainLayout from './components/MainLayout'

const SESSION_KEY = 'pt_auth'
const CORRECT_PASSWORD = 'Pinetree@123'

export default function App() {
  const [authed, setAuthed] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY) === '1') setAuthed(true)
  }, [])

  const handleLogin = (pw) => {
    if (pw === CORRECT_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, '1')
      setAuthed(true)
      return true
    }
    return false
  }

  return authed ? <MainLayout /> : <LoginScreen onLogin={handleLogin} />
}
