import api from '../api/api'

export const getAllComplaints = () => api.get('/complaints/all')
export const getComplaintsByStatus = (status) =>
  api.get('/complaints/by-status', { params: { status } })
export const getComplaintById = (id) => api.get(`/complaints/${id}`)
export const createComplaint = (data) => api.post('/complaints/save', data)
export const changeComplaintStatus = (id, status) =>
  api.patch(`/complaints/${id}/status`, null, { params: { status } })
export const deleteComplaint = (id) => api.delete(`/complaints/delete/${id}`)
