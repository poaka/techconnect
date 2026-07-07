import { useState, useEffect } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { locationService } from '../../services/locationService'
import Modal from '../common/Modal'
import Alert from '../common/Alert'
import LoadingSpinner from '../common/LoadingSpinner'

export default function CityManager() {
  const [cities, setCities] = useState([])
  const [regions, setRegions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', region_id: '' })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    setError('')
    try {
      const [citiesRes, regionsRes] = await Promise.all([
        locationService.getCities(),
        locationService.getRegions()
      ])
      setCities(citiesRes.data || [])
      setRegions(regionsRes.data || [])
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load cities')
    } finally {
      setLoading(false)
    }
  }

  const openCreate = () => {
    setEditing(null)
    setForm({ name: '', region_id: regions[0]?.id?.toString() || '' })
    setModalOpen(true)
  }

  const openEdit = (city) => {
    setEditing(city)
    setForm({
      name: city.name || '',
      region_id: city.region_id?.toString() || ''
    })
    setModalOpen(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) {
      setError('City name is required')
      return
    }
    if (!form.region_id) {
      setError('Region is required')
      return
    }

    setSaving(true)
    setError('')
    setSuccess('')
    try {
      const payload = {
        name: form.name.trim(),
        region_id: parseInt(form.region_id, 10)
      }
      if (editing) {
        await locationService.updateCity(editing.id, payload)
        setSuccess('City updated successfully')
      } else {
        await locationService.createCity(payload)
        setSuccess('City created successfully')
      }
      setModalOpen(false)
      await loadData()
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save city')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (city) => {
    if (!window.confirm(`Delete city "${city.name}"?`)) return

    setError('')
    setSuccess('')
    try {
      await locationService.deleteCity(city.id)
      setSuccess('City deleted successfully')
      await loadData()
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete city')
    }
  }

  const getRegionName = (city) => {
    if (city.regions?.name) return city.regions.name
    const region = regions.find((r) => r.id === city.region_id)
    return region?.name || '—'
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
          <h2 className="text-xl font-bold text-gray-900">Cities</h2>
          <p className="text-gray-600 text-sm">Manage cities within each region</p>
        </div>
        <button
          onClick={openCreate}
          disabled={regions.length === 0}
          className="btn-primary flex items-center space-x-2 disabled:opacity-50"
        >
          <Plus size={18} />
          <span>Add City</span>
        </button>
      </div>

      {regions.length === 0 && (
        <div className="mb-4">
          <Alert type="warning" message="Add at least one region before creating cities." />
        </div>
      )}

      {error && <div className="mb-4"><Alert type="error" message={error} onClose={() => setError('')} /></div>}
      {success && <div className="mb-4"><Alert type="success" message={success} onClose={() => setSuccess('')} /></div>}

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">City</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Region</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {cities.length === 0 ? (
              <tr>
                <td colSpan="3" className="px-6 py-8 text-center text-gray-500">
                  No cities yet. Add your first city.
                </td>
              </tr>
            ) : (
              cities.map((city) => (
                <tr key={city.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{city.name}</td>
                  <td className="px-6 py-4 text-gray-600">{getRegionName(city)}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={() => openEdit(city)}
                        className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg"
                        title="Edit"
                      >
                        <Pencil size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(city)}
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
        title={editing ? 'Edit City' : 'Add City'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input-field"
              placeholder="e.g. Yaoundé"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Region *</label>
            <select
              value={form.region_id}
              onChange={(e) => setForm({ ...form, region_id: e.target.value })}
              className="input-field"
              required
            >
              <option value="">Select a region</option>
              {regions.map((region) => (
                <option key={region.id} value={region.id}>
                  {region.name}
                </option>
              ))}
            </select>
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
