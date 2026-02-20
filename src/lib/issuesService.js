// src/lib/issuesService.js
import {
  ref,
  push,
  set,
  onValue,
  update,
  query,
  orderByChild,
  get
} from 'firebase/database'
import { db } from './firebase'

// Submit a new issue
export async function submitIssue({ category, description, latitude, longitude }) {
  const issuesRef = ref(db, 'issues')
  const newIssueRef = push(issuesRef)

  await set(newIssueRef, {
    category,
    description,
    latitude,
    longitude,
    status: 'Reported',
    createdAt: Date.now()
  })

  return newIssueRef.key
}

// One-time fetch of all issues
export async function getAllIssues() {
  const issuesRef = query(ref(db, 'issues'), orderByChild('createdAt'))
  const snapshot = await get(issuesRef)

  if (!snapshot.exists()) return []

  const issues = []
  snapshot.forEach((child) => {
    issues.push({ id: child.key, ...child.val() })
  })

  return issues.reverse()
}

// Real-time listener
export function subscribeToIssues(callback) {
  const issuesRef = ref(db, 'issues')

  const unsubscribe = onValue(issuesRef, (snapshot) => {
    if (!snapshot.exists()) {
      callback([])
      return
    }

    const issues = []
    snapshot.forEach((child) => {
      issues.push({ id: child.key, ...child.val() })
    })

    issues.sort((a, b) => b.createdAt - a.createdAt)
    callback(issues)
  })

  return unsubscribe
}

// Update status
export async function updateIssueStatus(id, status) {
  const issueRef = ref(db, `issues/${id}`)
  await update(issueRef, { status })
}