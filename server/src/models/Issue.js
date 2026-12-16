import mongoose from 'mongoose'

export const ISSUE_STATUSES = ['open', 'in_progress', 'resolved', 'closed']

const issueSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title must be 200 characters or fewer'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    category: {
      type: String,
      trim: true,
      maxlength: [100, 'Category must be 100 characters or fewer'],
    },
    location: {
      type: String,
      trim: true,
      maxlength: [200, 'Location must be 200 characters or fewer'],
    },
    status: {
      type: String,
      enum: ISSUE_STATUSES,
      default: 'open',
    },
  },
  { timestamps: true },
)

const Issue = mongoose.model('Issue', issueSchema)

export default Issue
