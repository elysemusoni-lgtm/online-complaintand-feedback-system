import api from '../api/api'

export const getAllIssueTypes = () => api.get('/issue-types/all')
export const createIssueType = (data) => api.post('/issue-types/save', data)
export const updateIssueType = (id, data) => api.put(`/issue-types/update/${id}`, data)
export const deleteIssueType = (id) => api.delete(`/issue-types/delete/${id}`)
