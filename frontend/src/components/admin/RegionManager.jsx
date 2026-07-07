import { useState, useEffect } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { locationService } from '../../services/locationService'
import Modal from '../common/Modal'
import Alert from '../common/Alert'
import LoadingSpinner from '../common/LoadingSpinner'

export default function RegionManager() {
  const [regions, setRegions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [name, setName] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    loadRegions()
  }, [])

  const loadRegions = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await locationService.getRegions()
      setRegions(response.data || [])
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load regions')
    } finally {
      setLoading(false)
    }
  }

  const openCreate = () => {
    setEditing(null)
    setName('')
    setModalOpen(true)
  }

  const openEdit = (region) => {
    setEditing(region)
    setName(region.name || '')
    setModalOpen(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Region name is required')
      return
    }

    setSaving(true)
    setError('')
    setSuccess('')
    try {
      if (editing) {
        await locationService.updateRegion(editing.id, { name: name.trim() })
        setSuccess('Region updated successfully')
      } else {
        await locationService.createRegion({ name: name.trim() })
        setSuccess('Region created successfully')
      }
      setModalOpen(false)
      await loadRegions()
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save region')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (region) => {
    if (!window.confirm(`Delete region "${region.name}"? This will also delete all cities in this region.`)) return

    setError('')
    setSuccess('')
    try {
      await locationService.deleteRegion(region.id)
      setSuccess('Region deleted successfully')
      await loadRegions()
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete region')
    }
  }

  if (loading) {
    return (
      <div className="py-12">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Regions</h2>
          <p className="text-gray-600 text-sm">Manage Cameroon's administrative regions</p>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center space-x-2">
          <Plus size={18} />
          <span>Add Region</span>
        </button>
      </div>

      {error && <div className="mb-4"><Alert type="error" message={error} onClose={() => setError('')} /></div>}
      {success && <div className="mb-4"><Alert type="success" message={success} onClose={() => setSuccess('')} /></div>}

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {regions.length === 0 ? (
              <tr>
                <td colSpan="2" className="px-6 py-8 text-center text-gray-500">
                  No regions yet. Add your first region.
                </td>
              </tr>
            ) : (
              regions.map((region) => (
                <tr key={region.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{region.name}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={() => openEdit(region)}
                        className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg"
                        title="Edit"
                      >
                        <Pencil size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(region)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Region' : 'Add Region'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field"
              placeholder="e.g. Centre"
              required
            />
          </div>
          <div className="flex justify-end space-x-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
              {saving ? 'Saving...' : editing ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
