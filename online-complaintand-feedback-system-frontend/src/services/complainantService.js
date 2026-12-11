import api from '../api/api'

export const getAllComplainants = () => api.get('/complainants/all')
export const getComplainantsByOrganisation = (organisation) =>
  api.get('/complainants/by-organisation', { params: { organisation } })
export const getComplainantsOfSupportAgent = (supportAgentId) =>
  api.get(`/complainants/of-support-agent/${supportAgentId}`)
export const getComplainantById = (id) => api.get(`/complainants/${id}`)
export const createComplainant = (data) => api.post('/complainants/save', data)
export const updateComplainant = (id, data) => api.put(`/complainants/update/${id}`, data)
export const deleteComplainant = (id) => api.delete(`/complainants/delete/${id}`)
