import api from '../api/api'

export const getAllHelpDesks = () => api.get('/help-desks/all')
export const getFreeHelpDesks = () => api.get('/help-desks/free')
export const createHelpDesk = (data) => api.post('/help-desks/save', data)
export const updateHelpDesk = (id, data) => api.put(`/help-desks/update/${id}`, data)
export const deleteHelpDesk = (id) => api.delete(`/help-desks/delete/${id}`)
