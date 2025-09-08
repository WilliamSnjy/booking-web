import { BrowserRouter, Routes, Route } from "react-router-dom"
import './App.css'
import ProtectedRoute from './utils/protectedRoute'
import Login from "./pages/Login"
import Register from "./pages/Register"
import LandingPage from "./pages/LandingPage"
import JadwalUser from "./pages/JadwalUser"
import RescheduleJadwal from "./pages/RescheduleJadwal"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />}/>
        <Route path="/register" element={<Register />}/>
        <Route path="/booking" element={<ProtectedRoute><LandingPage /></ProtectedRoute>}/>
        <Route path="/booking/user" element={<ProtectedRoute><JadwalUser /></ProtectedRoute>}/>
        <Route path="/booking/reschedule/:id" element={<ProtectedRoute><RescheduleJadwal /></ProtectedRoute>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
