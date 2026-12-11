import api from '../api/api'

export const createFeedback = (complaintId, data) =>
  api.post('/feedbacks/save', data, { params: { complaintId } })
export const getFeedbacksByComplainant = (email) =>
  api.get(`/feedbacks/complainant/${encodeURIComponent(email)}`)
export const deleteFeedback = (id) => api.delete(`/feedbacks/delete/${id}`)
