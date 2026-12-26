import React, { useState } from 'react'
import Swal from 'sweetalert2'
import { FaEye, FaEdit, FaTrash, FaPlus } from 'react-icons/fa'
import { getData, saveData } from './storage'

const PAGE_SIZE = 5

const success = (title) =>
  Swal.fire({ icon: 'success', title, timer: 1500, showConfirmButton: false })

// fields: { name, label, type?, options? }
// usedBy: { key, field, label } blocks delete while other records use this one
export default function CrudPage({ storageKey, title, fields, usedBy }) {
  const [list, setList] = useState(() => getData(storageKey))
  const [editId, setEditId] = useState(null)
  const [page, setPage] = useState(1)
  const [showForm, setShowForm] = useState(false)

  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE))
  const current = Math.min(page, totalPages)
  const visible = list.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)
  const editing = list.find((item) => item.id === editId)

  const update = (newList) => {
    setList(newList)
    saveData(storageKey, newList)
  }

  // Show the course/batch name instead of its saved id
  const display = (field, item) =>
    field.options
      ? field.options.find((option) => String(option.id) === String(item[field.name]))?.name || '-'
      : item[field.name]

  const openAdd = () => {
    // A batch needs a course, and a student needs a batch
    const missing = fields.find((field) => field.options && field.options.length === 0)
    if (missing) {
      Swal.fire({ icon: 'info', title: `Add a ${missing.label.toLowerCase()} first`, confirmButtonColor: '#14284B' })
      return
    }
    setEditId(null)
    setShowForm(true)
  }

  const openEdit = (id) => {
    setEditId(id)
    setShowForm(true)
  }

  const closeForm = () => {
    setEditId(null)
    setShowForm(false)
  }

  const handleSubmit = (extract) => {
    extract.preventDefault()
    const form = extract.target
    const record = {}
    fields.forEach((field) => { record[field.name] = form.elements[field.name].value.trim() })

    if (Object.values(record).some((value) => !value)) {
      Swal.fire({ icon: 'warning', title: 'Please fill all fields', confirmButtonColor: '#14284B' })
      return
    }
    if (record.email && !/^\S+@\S+\.\S+$/.test(record.email)) {
      Swal.fire({ icon: 'warning', title: 'Enter a valid email', confirmButtonColor: '#14284B' })
      return
    }

    if (editing) {
      update(list.map((item) => (item.id === editId ? { ...record, id: editId } : item)))
      success(`${title} updated`)
    } else {
      const newList = [...list, { ...record, id: Date.now() }]
      update(newList)
      setPage(Math.ceil(newList.length / PAGE_SIZE))
      success(`${title} added`)
    }
    closeForm()
  }

  const handleView = (item) =>
    Swal.fire({
      title,
      text: fields.map((f) => `${f.label}: ${display(f, item)}`).join(' | '),
      confirmButtonColor: '#14284B',
    })

  const handleDelete = async (id) => {
    if (usedBy && getData(usedBy.key).some((r) => String(r[usedBy.field]) === String(id))) {
      Swal.fire({ icon: 'info', title: `Delete its ${usedBy.label} first` })
      return
    }
    const result = await Swal.fire({
      icon: 'warning', title: 'Are you sure?',
      text: `Do you want to delete this ${title.toLowerCase()}?`,
      showCancelButton: true, confirmButtonText: 'Yes, delete', confirmButtonColor: '#B3261E',
    })
    if (result.isConfirmed) {
      update(list.filter((item) => item.id !== id))
      if (editId === id) closeForm()
      success(`${title} deleted`)
    }
  }

  const input = 'mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2.5 outline-none focus:border-[#14284B] focus:bg-white focus:ring-4 focus:ring-[#E0B657]/30'
  const icon = 'rounded-lg border p-2.5 cursor-pointer'
  const pageButton = 'rounded-lg border border-gray-300 px-3 py-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-default'

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button onClick={openAdd} className="flex items-center gap-2 rounded-lg bg-[#14284B] px-6 py-2.5 font-semibold text-white hover:bg-[#24477D] cursor-pointer">
          <FaPlus /> Add {title}
        </button>
      </div>

      {/* The form opens only after clicking Add or Edit */}
      {showForm && (
      <form key={editId || 'new'} noValidate onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-sm border-t-4 border-[#E0B657]">
        {/* <h2 className="mb-4 font-serif font-bold text-lg text-[#14284B]">{editing ? 'Edit' : 'Add'} {title}</h2> */}
        <div className="grid grid-cols-4 gap-4">
          {fields.map((f) => (
            <label key={f.name} className="font-medium text-gray-700">
              {f.label}
              {f.options ? (
                <select name={f.name} defaultValue={editing?.[f.name] || ''} required className={input}>
                  <option value="">Select</option>
                  {f.options.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
                </select>
              ) : (
                <input name={f.name} type={f.type || 'text'} defaultValue={editing?.[f.name] || ''} required className={input} />
              )}
            </label>
          ))}
        </div>
        <div className="mt-5 flex gap-3">
          <button type="submit" className="rounded-lg bg-[#14284B] px-6 py-2.5 font-semibold text-white hover:bg-[#24477D] cursor-pointer">
            {editing ? 'Save changes' : `Save ${title}`}
          </button>
          <button type="button" onClick={closeForm} className={pageButton}>Cancel</button>
        </div>
      </form>
      )}

      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        {list.length === 0 ? (
          <p className="p-10 text-center text-gray-500">No data found</p>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-[#14284B] text-white">
              <tr>
                <th className="px-5 py-3">#</th>
                {fields.map((f) => <th key={f.name} className="px-5 py-3">{f.label}</th>)}
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((item, index) => (
                <tr key={item.id} className="border-b border-gray-100 hover:bg-[#F6F4EF]">
                  <td className="px-5 py-3">{(current - 1) * PAGE_SIZE + index + 1}</td>
                  {fields.map((f) => <td key={f.name} className="px-5 py-3">{display(f, item)}</td>)}
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleView(item)} aria-label="View" className={`${icon} text-[#14284B]`}><FaEye /></button>
                      <button onClick={() => openEdit(item.id)} aria-label="Edit" className={`${icon} text-amber-700`}><FaEdit /></button>
                      <button onClick={() => handleDelete(item.id)} aria-label="Delete" className={`${icon} text-red-700`}><FaTrash /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <div className="flex items-center justify-end gap-2 p-4">
          <p className="mr-auto text-gray-600">Page {current} of {totalPages}</p>
          <button disabled={current === 1} onClick={() => setPage(current - 1)} className={pageButton}>Previous</button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button key={n} onClick={() => setPage(n)} className={`${pageButton} ${n === current ? 'bg-[#14284B] text-white' : ''}`}>{n}</button>
          ))}
          <button disabled={current === totalPages} onClick={() => setPage(current + 1)} className={pageButton}>Next</button>
        </div>
      </div>
    </div>
  )
}