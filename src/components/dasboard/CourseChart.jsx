import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function CourseChart({ data }) {
  return (
    <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
      <h2 className="mb-4 font-serif font-bold text-lg text-[#14284B]">Students in each course</h2>
      {data.length === 0 ? (
        <p className="h-72 flex items-center justify-center text-gray-400">No data found</p>
      ) : (
        <ResponsiveContainer width="100%" height={288}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="students" fill="#14284B" radius={[6, 6, 0, 0]} maxBarSize={48} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}