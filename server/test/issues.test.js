import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import app from '../src/app.js'
import Issue from '../src/models/Issue.js'

let server
let baseUrl

before(async () => {
  server = app.listen(0)
  await new Promise((resolve) => server.once('listening', resolve))
  baseUrl = `http://127.0.0.1:${server.address().port}`
})

after(async () => {
  await new Promise((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve())),
  )
})

async function request(path, options) {
  const response = await fetch(`${baseUrl}${path}`, options)
  const body = response.status === 204 ? null : await response.json()
  return { response, body }
}

function json(body, method = 'POST') {
  return {
    method,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  }
}

test('creates an issue and rejects missing required fields', async () => {
  const originalCreate = Issue.create
  Issue.create = async (data) => ({ _id: 'issue-1', ...data, status: data.status ?? 'open' })
  try {
    const created = await request(
      '/api/issues',
      json({ title: 'Broken streetlight', description: 'Lamp is out' }),
    )
    assert.equal(created.response.status, 201)
    assert.equal(created.body.data.status, 'open')

    const invalid = await request('/api/issues', json({ title: 'Missing details' }))
    assert.equal(invalid.response.status, 400)
    assert.match(invalid.body.error.message, /required/)
  } finally {
    Issue.create = originalCreate
  }
})

test('lists, reads, updates, and deletes issues', async () => {
  const originals = {
    find: Issue.find,
    findById: Issue.findById,
    findByIdAndUpdate: Issue.findByIdAndUpdate,
    findByIdAndDelete: Issue.findByIdAndDelete,
  }
  const record = { _id: '507f1f77bcf86cd799439011', title: 'Pothole', description: 'Large pothole' }
  Issue.find = () => ({ sort: async () => [record] })
  Issue.findById = async () => record
  Issue.findByIdAndUpdate = async (_id, update) => ({ ...record, ...update })
  Issue.findByIdAndDelete = async () => record
  try {
    const listed = await request('/api/issues')
    assert.equal(listed.response.status, 200)
    assert.equal(listed.body.data.length, 1)

    const read = await request(`/api/issues/${record._id}`)
    assert.equal(read.body.data.title, 'Pothole')

    const updated = await request(`/api/issues/${record._id}`, json({ status: 'resolved' }, 'PATCH'))
    assert.equal(updated.body.data.status, 'resolved')

    const deleted = await request(`/api/issues/${record._id}`, { method: 'DELETE' })
    assert.equal(deleted.response.status, 204)

    const invalidId = await request('/api/issues/not-an-id')
    assert.equal(invalidId.response.status, 400)
  } finally {
    Object.assign(Issue, originals)
  }
})

test('returns total and zero-filled counts by status', async () => {
  const originalAggregate = Issue.aggregate
  Issue.aggregate = async () => [{ _id: 'open', count: 2 }, { _id: 'resolved', count: 1 }]
  try {
    const result = await request('/api/issues/stats')
    assert.equal(result.response.status, 200)
    assert.deepEqual(result.body.data, {
      total: 3,
      byStatus: { open: 2, in_progress: 0, resolved: 1, closed: 0 },
    })
  } finally {
    Issue.aggregate = originalAggregate
  }
})

test('returns JSON not-found errors for unknown issues and routes', async () => {
  const originals = { findById: Issue.findById, findByIdAndDelete: Issue.findByIdAndDelete }
  Issue.findById = async () => null
  Issue.findByIdAndDelete = async () => null
  try {
    const missing = await request('/api/issues/507f1f77bcf86cd799439011')
    assert.equal(missing.response.status, 404)

    const unknownRoute = await request('/api/unknown')
    assert.equal(unknownRoute.response.status, 404)
    assert.equal(typeof unknownRoute.body.error.message, 'string')
  } finally {
    Object.assign(Issue, originals)
  }
})

test('health endpoint reports database readiness', async () => {
  const result = await request('/api/health')
  assert.equal(result.response.status, 503)
  assert.equal(result.body.database, 'disconnected')
})
