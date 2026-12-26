import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Dasboard from './pages/Dasboard'
import Login from './pages/Login'
import Course from './pages/Course'
import Batch from './pages/Batch'
import Student from './pages/Student'
import ProtectedRoute from './components/common/ProtectedRoute'
import Layout from './components/common/Layout'

export default function App() {
  const routers = createBrowserRouter([
    {
      path: "/",
      element: <Login />
    },
    {
      path: "/admin",
      element: <ProtectedRoute><Layout /></ProtectedRoute>,
      children: [
        { index: true, element: <Dasboard /> },
        { path: "course", element: <Course /> },
        { path: "batch", element: <Batch /> },
        { path: "student", element: <Student /> }
      ]
    }
  ])
  return (
    <RouterProvider router={routers} />
  )
}