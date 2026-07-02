import apiClient from './axios'






export function getEmployees({ page = 1, perPage = 15, sortBy = null, sortDir = 'desc', designation = null } = {}) {
  return apiClient.get('/employees', {
    params: {
      page,
      per_page: perPage,
      sort_by: sortBy || undefined,
      sort_dir: sortDir,
      designation: designation || undefined,
    },
  })
}


export function createEmployee(payload) {
  return apiClient.post('/employees', payload)
}


export function updateEmployee(id, payload) {
  return apiClient.put(`/employees/${id}`, payload)
}


export function deleteEmployee(id) {
  return apiClient.delete(`/employees/${id}`)
}


export function searchEmployee({ phone, page = 1, perPage = 15, sortBy = null, sortDir = 'desc', designation = null }) {
  return apiClient.get('/employees/search', {
    params: {
      phone,
      page,
      per_page: perPage,
      sort_by: sortBy || undefined,
      sort_dir: sortDir,
      designation: designation || undefined,
    },
  })
}


export function getDashboardSummary() {
  return apiClient.get('/employees/dashboard-summary')
}
