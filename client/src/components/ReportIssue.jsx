import { useState } from 'react'
import './ReportIssue.css'

const API_BASE_URL = import.meta.env.VITE_API_URL || ''

function ReportIssue() {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    location: '',
  })

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setLoading(true)
    setMessage('')

    try {
      const response = await fetch(`${API_BASE_URL}/api/issues`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to submit report.')
      }

      setMessage('Your issue has been reported successfully!')
      setMessageType('success')

      setFormData({
        title: '',
        category: '',
        description: '',
        location: '',
      })
    } catch (error) {
      setMessage(error.message || 'Something went wrong. Please try again.')
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="report-container">
      <div className="report-heading">
        <span>MAKE YOUR COMMUNITY BETTER</span>
        <h1>Report an Issue</h1>
        <p>Help us identify and resolve public infrastructure problems.</p>
      </div>

      <form className="report-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Issue Title *</label>
          <input
            type="text"
            name="title"
            placeholder="e.g. Large pothole near main road"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Issue Category *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="" disabled>Select a category</option>
            <option value="Road Damage">Road Damage</option>
            <option value="Streetlight">Streetlight</option>
            <option value="Water Leakage">Water Leakage</option>
            <option value="Garbage">Garbage Accumulation</option>
            <option value="Drainage">Drainage Problem</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Description *</label>
          <textarea
            name="description"
            placeholder="Describe the problem in detail..."
            rows="5"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Location *</label>
          <input
            type="text"
            name="location"
            placeholder="Enter the location of the issue"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </div>

        {message && (
          <p className={`form-message ${messageType}`}>
            {message}
          </p>
        )}

        <button
          type="submit"
          className="submit-report-btn"
          disabled={loading}
        >
          {loading ? 'Submitting...' : 'Submit Report →'}
        </button>
      </form>
    </div>
  )
}

export default ReportIssue