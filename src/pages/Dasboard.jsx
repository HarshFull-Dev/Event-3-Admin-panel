import React from 'react'
import { FaBook, FaLayerGroup, FaUsers } from 'react-icons/fa'
import StatCard from '../components/dasboard/StatCard'
import BatchChart from '../components/dasboard/BatchChart'
import StudentChart from '../components/dasboard/StudentChart'

const getData = (key) => JSON.parse(localStorage.getItem(key)) || []

export default function Dasboard() {
    const courses = getData('courses')   // { id, name }
    const batches = getData('batches')   // { id, name, timing, courseId }
    const students = getData('students') // { id, name, email, phone, batchId }

    const studentsPerBatch = batches.map((batch) => ({
        name: batch.name,
        students: students.filter((s) => String(s.batchId) === String(batch.id)).length,
    }))

    const studentsPerCourse = courses.map((course) => {
        const batchIds = batches
            .filter((b) => String(b.courseId) === String(course.id))
            .map((b) => String(b.id))
        return {
            name: course.name,
            students: students.filter((s) => batchIds.includes(String(s.batchId))).length,
        }
    })

    return (
        <div className="space-y-8">
            <div className="rounded-3xl bg-linear-to-br from-[#24477D] via-[#14284B] to-[#0C1A33] p-8 text-white">
                <h2 className="text-3xl font-serif font-bold">Welcome back, Harsh Pachar</h2>
                <p className="mt-2 text-blue-100">Here is your courses, batches and students overview.</p>
            </div>

            <div className="grid grid-cols-3 gap-6">
                <StatCard title="Total students" value={students.length} icon={FaUsers} to="/admin/student" />
                <StatCard title="Total courses" value={courses.length} icon={FaBook} to="/admin/course" />
                <StatCard title="Total batches" value={batches.length} icon={FaLayerGroup} to="/admin/batch" />
            </div>

            <div className="grid grid-cols-2 gap-6">
                <BatchChart data={studentsPerCourse} />
                <StudentChart data={studentsPerBatch} />
            </div>
        </div>
    )
}