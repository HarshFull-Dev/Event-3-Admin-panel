import React from 'react'
import { PieChart, Pie, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const colors = ['#14284B', '#E0B657', '#3E7CB1', '#8A2536', '#2F7D62', '#7A6C9D']

export default function StudentChart({ data }) {
  // Show only batches that have students, each with its own color
  const slices = data
    .filter((item) => item.students > 0)
    .map((item, index) => ({ ...item, fill: colors[index % colors.length] }))

  return (
    <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
      <h2 className="mb-4 font-serif font-bold text-lg text-[#14284B]">Students in each batch</h2>
      {slices.length === 0 ? (
        <p className="h-72 flex items-center justify-center text-gray-400">No data found</p>
      ) : (
        <ResponsiveContainer width="100%" height={288}>
          <PieChart>
            <Pie data={slices} dataKey="students" nameKey="name" innerRadius={60} outerRadius={100} paddingAngle={2} />
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}