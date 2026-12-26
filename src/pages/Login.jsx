import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import Logo from '../components/common/Logo'
import { FaBook, FaLayerGroup, FaUsers, FaEye, FaEyeSlash } from 'react-icons/fa'

export default function Login() {
  const navigate = useNavigate()
  const [show, setShow] = useState(false)
  // First run: no admin saved yet, so this form creates one
  const admin = JSON.parse(localStorage.getItem('admin'))

  const handleSubmit = async (e) => {
    e.preventDefault()
    const email = e.target.email.value.trim().toLowerCase()
    const password = e.target.password.value

    if (!admin) {
      localStorage.setItem('admin', JSON.stringify({ email, password }))
    } else if (email !== admin.email || password !== admin.password) {
      Swal.fire({ icon: 'error', title: 'Wrong email or password', confirmButtonColor: '#14284B' })
      return
    }
    localStorage.setItem('isLoggedIn', 'true')
    await Swal.fire({
      icon: 'success',
      title: admin ? 'Login successful' : 'Account created',
      timer: 1500,
      showConfirmButton: false,
    })
    navigate('/admin')
  }

  const input = 'w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none focus:border-[#14284B] focus:bg-white focus:ring-4 focus:ring-[#E0B657]/30'
  const features = [[FaUsers, 'Students'], [FaBook, 'Courses'], [FaLayerGroup, 'Batches']]

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[#F6F4EF]">
      <div className="hidden lg:flex flex-col justify-between bg-linear-to-br from-[#24477D] via-[#14284B] to-[#0C1A33] p-12 text-white">
        <Logo />
        <div className="max-w-md">
          <h2 className="text-5xl font-serif font-bold leading-tight">Every student, course and batch in one place.</h2>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {features.map(([Icon, label]) => (
              <div key={label} className="rounded-2xl border border-white/15 bg-white/10 py-5 text-center">
                <Icon className="mx-auto text-2xl text-[#E0B657]" />
                <p className="mt-2">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-blue-200">Student Management Dashboard</p>
      </div>

      <div className="flex items-center justify-center p-6">
        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-5 rounded-3xl bg-white p-10 shadow-xl border-t-4 border-[#E0B657]">
          <h1 className="text-3xl font-serif font-bold text-[#14284B]">
            {admin ? 'Admin login' : 'Create admin account'}
          </h1>
          <label className="block font-medium text-gray-700">
            Email
            <input type="email" name="email" required className={`mt-1 ${input}`} />
          </label>
          <label className="block font-medium text-gray-700">
            Password
            <span className="relative mt-1 block">
              <input type={show ? 'text' : 'password'} name="password" required minLength={6} className={`${input} pr-12`} />
              <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}
                className="absolute right-4 top-4 text-gray-500 cursor-pointer">
                {show ? <FaEyeSlash /> : <FaEye />}
              </button>
            </span>
          </label>
          <button type="submit" className="w-full rounded-xl bg-[#14284B] py-3 font-semibold text-white hover:bg-[#24477D] cursor-pointer">
            {admin ? 'Login' : 'Create account'}
          </button>
        </form>
      </div>
    </div>
  )
}