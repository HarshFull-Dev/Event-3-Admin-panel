import React from 'react'
import { useLocation } from 'react-router-dom'
import { FaUserCircle } from 'react-icons/fa'

const titles = {
    '/admin': 'Dashboard',
    '/admin/course': 'Courses',
    '/admin/batch': 'Batches',
    '/admin/student': 'Students',
}

export default function Header() {
    const { pathname } = useLocation()

    return (
        <header className="sticky top-0 z-10 flex items-center justify-between bg-white border-b-2 border-[#E0B657] px-8 py-4">
            <div>
                <p className="text-sm text-gray-500">Student Management Dashboard</p>
                <h1 className="text-2xl font-serif font-bold text-[#14284B]">{titles[pathname] || 'Admin'}</h1>
            </div>
            <div className="flex items-center gap-2 text-[#14284B] font-semibold">
                <FaUserCircle className="text-3xl" /> Harsh Pachar
            </div>
        </header>
    )
}