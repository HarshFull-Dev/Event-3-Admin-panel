import React from 'react'
import CrudPage from '../components/common/CrudPage'
import { getData } from '../components/common/storage'

export default function Batch() {
  return (
    <CrudPage
      storageKey="batches"
      title="Batch"
      fields={[
        { name: 'name', label: 'Batch name' },
        { name: 'timing', label: 'Timing', type: 'time' },
        { name: 'courseId', label: 'Course', options: getData('courses') },
      ]}
      usedBy={{ key: 'students', field: 'batchId', label: 'students' }}
    />
  )
}