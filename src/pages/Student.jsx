import React from 'react'
import CrudPage from '../components/common/CrudPage'
import { getData } from '../components/common/storage'

export default function Student() {
  return (
    <CrudPage
      storageKey="students"
      title="Student"
      fields={[
        { name: 'name', label: 'Name' },
        { name: 'email', label: 'Email', type: 'email' },
        { name: 'phone', label: 'Phone', type: 'tel' },
        { name: 'batchId', label: 'Batch', options: getData('batches') },
      ]}
    />
  )
}