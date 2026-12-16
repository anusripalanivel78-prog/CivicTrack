import { Router } from 'express'
import {
  createIssue,
  deleteIssue,
  getIssue,
  getIssueStats,
  listIssues,
  updateIssue,
} from '../controllers/issueController.js'

const router = Router()

router.get('/stats', getIssueStats)
router.route('/').get(listIssues).post(createIssue)
router.route('/:id').get(getIssue).patch(updateIssue).delete(deleteIssue)

export default router
