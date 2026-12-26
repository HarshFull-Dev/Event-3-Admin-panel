import React from 'react'
import CrudPage from '../components/common/CrudPage'

export default function Course() {
  return (
    <CrudPage
      storageKey="courses"
      title="Course"
      fields={[{ name: 'name', label: 'Course name' }]}
      usedBy={{ key: 'batches', field: 'courseId', label: 'batches' }}
    />
  )
}