import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import Logo from './Logo'
import { FaThLarge, FaBook, FaLayerGroup, FaUsers, FaSignOutAlt } from 'react-icons/fa'

const links = [
  { to: '/admin', label: 'Dashboard', icon: FaThLarge },
  { to: '/admin/course', label: 'Courses', icon: FaBook },
  { to: '/admin/batch', label: 'Batches', icon: FaLayerGroup },
  { to: '/admin/student', label: 'Students', icon: FaUsers },
]

export default function Sidebar() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    const result = await Swal.fire({
      icon: 'question', title: 'Are you sure you want to logout?', showCancelButton: true,
      confirmButtonText: 'Yes, logout', confirmButtonColor: '#14284B',
    })
    if (!result.isConfirmed) return
    localStorage.removeItem('isLoggedIn')
    navigate('/')
    Swal.fire({ icon: 'success', title: 'Logged out', timer: 1500, showConfirmButton: false })
  }

  return (
    <aside className="sticky top-0 h-screen w-64 shrink-0 flex flex-col bg-linear-to-b from-[#14284B] to-[#0C1A33] text-white p-4">
      <div className="px-2 py-4">
        <Logo />
      </div>

      <nav className="mt-6 flex-1 space-y-2">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 ${
                isActive ? 'bg-[#E0B657] text-[#14284B] font-semibold' : 'text-blue-100 hover:bg-white/10'
              }`
            }>
            <Icon /> {label}
          </NavLink>
        ))}
      </nav>

      <button onClick={handleLogout} className="flex items-center gap-3 rounded-lg px-4 py-3 text-blue-100 hover:bg-white/10 cursor-pointer">
        <FaSignOutAlt /> Logout
      </button>
    </aside>
  )
}