import mongoose from 'mongoose'
import Issue, { ISSUE_STATUSES } from '../models/Issue.js'

const allowedFields = new Set([
  'title',
  'description',
  'category',
  'location',
  'status',
])

function validateIssueBody(body, { partial = false } = {}) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    const error = new Error('Request body must be a JSON object')
    error.status = 400
    throw error
  }

  const keys = Object.keys(body)
  const unsupported = keys.filter((key) => !allowedFields.has(key))

  if (unsupported.length) {
    const error = new Error(`Unsupported field(s): ${unsupported.join(', ')}`)
    error.status = 400
    throw error
  }

  if (!partial && (!('title' in body) || !('description' in body))) {
    const error = new Error('Title and description are required')
    error.status = 400
    throw error
  }

  if (partial && keys.length === 0) {
    const error = new Error('At least one issue field is required')
    error.status = 400
    throw error
  }

  if (body.status !== undefined && !ISSUE_STATUSES.includes(body.status)) {
    const error = new Error(`Status must be one of: ${ISSUE_STATUSES.join(', ')}`)
    error.status = 400
    throw error
  }
}

function validateId(id) {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error('Invalid issue ID')
    error.status = 400
    throw error
  }
}

function asyncHandler(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next)
}

function notFoundIssue() {
  const error = new Error('Issue not found')
  error.status = 404
  return error
}

export const listIssues = asyncHandler(async (req, res) => {
  const issues = await Issue.find().sort({ createdAt: -1 })
  res.json({ data: issues })
})

export const createIssue = asyncHandler(async (req, res) => {
  validateIssueBody(req.body)
  const issue = await Issue.create(req.body)
  res.status(201).json({ data: issue })
})

export const getIssue = asyncHandler(async (req, res) => {
  validateId(req.params.id)
  const issue = await Issue.findById(req.params.id)
  if (!issue) throw notFoundIssue()
  res.json({ data: issue })
})

export const updateIssue = asyncHandler(async (req, res) => {
  validateId(req.params.id)
  validateIssueBody(req.body, { partial: true })
  const issue = await Issue.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })
  if (!issue) throw notFoundIssue()
  res.json({ data: issue })
})

export const deleteIssue = asyncHandler(async (req, res) => {
  validateId(req.params.id)
  const issue = await Issue.findByIdAndDelete(req.params.id)
  if (!issue) throw notFoundIssue()
  res.status(204).end()
})

export const getIssueStats = asyncHandler(async (req, res) => {
  const counts = await Issue.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ])
  const byStatus = Object.fromEntries(ISSUE_STATUSES.map((status) => [status, 0]))

  for (const { _id, count } of counts) {
    byStatus[_id] = count
  }

  res.json({
    data: {
      total: Object.values(byStatus).reduce((sum, count) => sum + count, 0),
      byStatus,
    },
  })
})
