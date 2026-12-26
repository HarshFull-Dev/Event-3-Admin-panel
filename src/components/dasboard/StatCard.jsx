import React from 'react'
import { Link } from 'react-router-dom'

export default function StatCard({ title, value, icon: Icon, to }) {
  return (
    <Link to={to} className="flex items-center justify-between rounded-2xl bg-white border-t-4 border-[#E0B657] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div>
        <p className="text-gray-500">{title}</p>
        <p className="mt-1 text-4xl font-serif font-bold text-[#14284B]">{value}</p>
      </div>
      <div className="rounded-2xl bg-[#14284B] p-4 text-2xl text-[#E0B657]">
        <Icon />
      </div>
    </Link>
  )
}