import { useState, useEffect } from 'react'
import ReportIssue from './components/ReportIssue'
import './App.css'

const API_BASE_URL = import.meta.env.VITE_API_URL || ''

function App() {
  const [showReportForm, setShowReportForm] = useState(false)
  const [showIssues, setShowIssues] = useState(false)

  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [updatingIssueId, setUpdatingIssueId] = useState(null)
  const [deletingIssueId, setDeletingIssueId] = useState(null)

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedStatus, setSelectedStatus] = useState('All')

  const [stats, setStats] = useState({
    total: 0,
    byStatus: {
      open: 0,
      in_progress: 0,
      resolved: 0,
      closed: 0,
    },
  })

  // Fetch dashboard statistics
  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/issues/stats`)
      const result = await response.json()

      if (!response.ok) {
        throw new Error('Unable to load dashboard statistics.')
      }

      setStats(result.data)
    } catch (err) {
      console.error('Statistics error:', err.message)
    }
  }

  useEffect(() => {
    fetchStats()
  }, [showReportForm, showIssues])

  // Fetch issues
  useEffect(() => {
    if (!showIssues) return

    const fetchIssues = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(`${API_BASE_URL}/api/issues`)
        const result = await response.json()

        if (!response.ok) {
          throw new Error('Unable to fetch issues.')
        }

        setIssues(result.data || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchIssues()
  }, [showIssues])

  // Update issue status
  const updateIssueStatus = async (issueId, newStatus) => {
    setUpdatingIssueId(issueId)
    setError('')

    try {
      const response = await fetch(`${API_BASE_URL}/api/issues/${issueId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Unable to update issue status.')
      }

      setIssues((previousIssues) =>
        previousIssues.map((issue) =>
          issue._id === issueId ? result.data : issue,
        ),
      )

      await fetchStats()
    } catch (err) {
      setError(err.message)
    } finally {
      setUpdatingIssueId(null)
    }
  }

  // Delete issue
  const deleteIssue = async (issueId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this issue?',
    )

    if (!confirmed) return

    setDeletingIssueId(issueId)
    setError('')

    try {
      const response = await fetch(`${API_BASE_URL}/api/issues/${issueId}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        let message = 'Unable to delete issue.'

        try {
          const result = await response.json()
          message = result.message || message
        } catch {
          // Use the default error message
        }

        throw new Error(message)
      }

      setIssues((previousIssues) =>
        previousIssues.filter((issue) => issue._id !== issueId),
      )

      await fetchStats()
    } catch (err) {
      setError(err.message)
    } finally {
      setDeletingIssueId(null)
    }
  }

  // Search and filter issues
  const filteredIssues = issues.filter((issue) => {
    const search = searchTerm.toLowerCase()

    const matchesSearch =
      issue.title.toLowerCase().includes(search) ||
      issue.description.toLowerCase().includes(search) ||
      (issue.location || '').toLowerCase().includes(search)

    const matchesCategory =
      selectedCategory === 'All' ||
      issue.category === selectedCategory

    const matchesStatus =
      selectedStatus === 'All' ||
      issue.status === selectedStatus

    return matchesSearch && matchesCategory && matchesStatus
  })

  // Report Issue Page
  if (showReportForm) {
    return (
      <>
        <button
          onClick={() => setShowReportForm(false)}
          style={backButtonStyle}
        >
          ← Back to Home
        </button>

        <ReportIssue />
      </>
    )
  }

  // Explore Issues Page
  if (showIssues) {
    return (
      <div className="app">
        <button
          onClick={() => setShowIssues(false)}
          style={backButtonStyle}
        >
          ← Back to Home
        </button>

        <section style={{ padding: '40px 8%', minHeight: '80vh' }}>
          <div className="section-heading">
            <span>CIVICTRACK COMMUNITY</span>
            <h2>Reported Issues</h2>
            <p>
              Explore public infrastructure problems reported by citizens.
            </p>
          </div>

          {/* Search and Filters */}
          <div style={filterContainerStyle}>
            <input
              type="text"
              placeholder="Search by title, description or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={searchInputStyle}
            />

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={filterSelectStyle}
            >
              <option value="All">All Categories</option>
              <option value="Road Damage">Road Damage</option>
              <option value="Streetlights">Streetlights</option>
              <option value="Water Leakage">Water Leakage</option>
              <option value="Garbage">Garbage</option>
              <option value="Drainage">Drainage</option>
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              style={filterSelectStyle}
            >
              <option value="All">All Statuses</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>

            <button
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('All')
                setSelectedStatus('All')
              }}
              style={clearButtonStyle}
            >
              Clear Filters
            </button>
          </div>

          <p style={{ color: '#64748b', marginTop: '20px' }}>
            Showing {filteredIssues.length} of {issues.length} reports
          </p>

          {loading && (
            <p style={{ textAlign: 'center' }}>Loading issues...</p>
          )}

          {error && (
            <p style={{ textAlign: 'center', color: 'red' }}>
              {error}
            </p>
          )}

          {!loading && !error && issues.length === 0 && (
            <p style={{ textAlign: 'center' }}>
              No issues reported yet.
            </p>
          )}

          {!loading && !error && issues.length > 0 && filteredIssues.length === 0 && (
            <p style={{ textAlign: 'center', marginTop: '40px' }}>
              No matching issues found. Try changing your filters.
            </p>
          )}

          {!loading && !error && filteredIssues.length > 0 && (
            <div style={issueGridStyle}>
              {filteredIssues.map((issue) => (
                <div key={issue._id} style={issueCardStyle}>
                  <span style={statusStyle(issue.status)}>
                    {issue.status.replace('_', ' ').toUpperCase()}
                  </span>

                  <h3>{issue.title}</h3>
                  <p>{issue.description}</p>

                  <div style={{ marginTop: '15px', color: '#64748b' }}>
                    <p>📂 {issue.category || 'Other'}</p>
                    <p>📍 {issue.location || 'Location not provided'}</p>
                  </div>

                  <small style={{ color: '#94a3b8' }}>
                    Reported on:{' '}
                    {new Date(issue.createdAt).toLocaleDateString()}
                  </small>

                  <div style={{ marginTop: '20px' }}>
                    <label
                      htmlFor={`status-${issue._id}`}
                      style={{
                        display: 'block',
                        marginBottom: '8px',
                        fontWeight: '600',
                        color: '#334155',
                      }}
                    >
                      Update Status
                    </label>

                    <select
                      id={`status-${issue._id}`}
                      value={issue.status}
                      disabled={
                        updatingIssueId === issue._id ||
                        deletingIssueId === issue._id
                      }
                      onChange={(e) =>
                        updateIssueStatus(issue._id, e.target.value)
                      }
                      style={statusSelectStyle}
                    >
                      <option value="open">Open</option>
                      <option value="in_progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                      <option value="closed">Closed</option>
                    </select>

                    {updatingIssueId === issue._id && (
                      <small style={{ color: '#168653' }}>
                        Updating...
                      </small>
                    )}

                    {/* Delete Button */}
                    <button
                      type="button"
                      onClick={() => deleteIssue(issue._id)}
                      disabled={
                        deletingIssueId === issue._id ||
                        updatingIssueId === issue._id
                      }
                      style={deleteButtonStyle}
                    >
                      {deletingIssueId === issue._id
                        ? 'Deleting...'
                        : 'Delete Issue'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    )
  }

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">C</span>
          <span>
            Civic<span className="logo-highlight">Track</span>
          </span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#how-it-works">How It Works</a>
          <button className="login-btn">Login</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">
            BUILDING BETTER COMMUNITIES
          </span>

          <h1>
            Your City,<br />
            <span>Our Responsibility.</span>
          </h1>

          <p>
            Report public infrastructure problems, track their progress,
            and help make your community a better place to live.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => setShowReportForm(true)}
            >
              Report an Issue →
            </button>

            <button
              className="secondary-btn"
              onClick={() => setShowIssues(true)}
            >
              Explore Issues
            </button>
          </div>

          {/* Dashboard Statistics */}
          <div className="hero-stats">
            <div>
              <h3>{stats.total}</h3>
              <p>Total Reports</p>
            </div>

            <div>
              <h3>{stats.byStatus.open}</h3>
              <p>Open Issues</p>
            </div>

            <div>
              <h3>{stats.byStatus.resolved}</h3>
              <p>Resolved Issues</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="visual-icon">🏙️</div>
            <h3>Make Your City Better</h3>
            <p>
              Every report brings us one step closer to a better community.
            </p>

            <div className="visual-progress">
              <div className="progress-label">
                <span>Community Impact</span>
                <span>Growing</span>
              </div>

              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories" id="categories">
        <div className="section-heading">
          <span>WHAT CAN YOU REPORT?</span>
          <h2>Help Us Fix What Matters</h2>
          <p>
            Report common public infrastructure problems in your area.
          </p>
        </div>

        <div className="category-grid">
          <div className="category-card">
            <div>🛣️</div>
            <h3>Road Damage</h3>
            <p>Potholes and damaged roads.</p>
          </div>

          <div className="category-card">
            <div>💡</div>
            <h3>Streetlights</h3>
            <p>Broken or non-working lights.</p>
          </div>

          <div className="category-card">
            <div>💧</div>
            <h3>Water Leakage</h3>
            <p>Water pipeline and leakage issues.</p>
          </div>

          <div className="category-card">
            <div>🗑️</div>
            <h3>Garbage</h3>
            <p>Waste accumulation problems.</p>
          </div>

          <div className="category-card">
            <div>🚰</div>
            <h3>Drainage</h3>
            <p>Blocked drains and sewage issues.</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works" id="how-it-works">
        <div className="section-heading">
          <span>SIMPLE PROCESS</span>
          <h2>How CivicTrack Works</h2>
          <p>Three simple steps towards a better city.</p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <span>01</span>
            <h3>Report</h3>
            <p>
              Identify an issue and submit its details through CivicTrack.
            </p>
          </div>

          <div className="step-card">
            <span>02</span>
            <h3>Track</h3>
            <p>
              Follow your reported issue and monitor its progress.
            </p>
          </div>

          <div className="step-card">
            <span>03</span>
            <h3>Resolve</h3>
            <p>
              Stay informed as the reported issue moves towards resolution.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="logo">
          <span className="logo-icon">C</span>
          <span>
            Civic<span className="logo-highlight">Track</span>
          </span>
        </div>

        <p>Building better communities, one report at a time.</p>

        <p className="copyright">
          © 2026 CivicTrack. All rights reserved.
        </p>
      </footer>
    </div>
  )
}

const backButtonStyle = {
  margin: '20px',
  padding: '12px 20px',
  background: '#168653',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
}

const issueGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: '25px',
  marginTop: '40px',
}

const issueCardStyle = {
  background: 'white',
  padding: '25px',
  borderRadius: '14px',
  boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
  border: '1px solid #e5e7eb',
}

const statusStyle = (status) => {
  const colors = {
    open: ['#fef3c7', '#92400e'],
    in_progress: ['#dbeafe', '#1e40af'],
    resolved: ['#dcfce7', '#166534'],
    closed: ['#e2e8f0', '#475569'],
  }

  const [background, color] = colors[status] || colors.open

  return {
    display: 'inline-block',
    padding: '6px 12px',
    borderRadius: '20px',
    background,
    color,
    fontSize: '12px',
    fontWeight: 'bold',
  }
}

const statusSelectStyle = {
  width: '100%',
  padding: '10px',
  border: '1px solid #cbd5e1',
  borderRadius: '8px',
  background: 'white',
  fontSize: '14px',
  cursor: 'pointer',
}

const deleteButtonStyle = {
  width: '100%',
  marginTop: '12px',
  padding: '10px',
  border: 'none',
  borderRadius: '8px',
  background: '#fee2e2',
  color: '#b91c1c',
  fontSize: '14px',
  fontWeight: '600',
  cursor: 'pointer',
}

const filterContainerStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '12px',
  marginTop: '35px',
  alignItems: 'center',
}

const searchInputStyle = {
  flex: '1 1 250px',
  padding: '13px',
  border: '1px solid #cbd5e1',
  borderRadius: '8px',
  fontSize: '14px',
  outline: 'none',
}

const filterSelectStyle = {
  flex: '1 1 150px',
  padding: '13px',
  border: '1px solid #cbd5e1',
  borderRadius: '8px',
  background: 'white',
  fontSize: '14px',
  cursor: 'pointer',
}

const clearButtonStyle = {
  padding: '13px 18px',
  background: '#e8f5ee',
  color: '#168653',
  border: 'none',
  borderRadius: '8px',
  fontWeight: '600',
  cursor: 'pointer',
}

export default App