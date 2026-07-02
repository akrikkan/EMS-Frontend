import { defineStore } from 'pinia'
import { getDashboardSummary } from '@/api/employee.api'

/**
 * useDashboardSummaryStore
 *
 * Fetches the aggregate figures (total employees, managers, salary, tax,
 * payroll) that power the dashboard cards row. A separate store from
 * useEmployeeStore since it's fetched independently of the paginated list
 * and — on the backend — is cached/invalidated on its own cycle
 * (see EmployeeRepository::aggregates() + ClearDashboardSummaryCache).
 */
export const useDashboardSummaryStore = defineStore('dashboardSummary', {
  state: () => ({
    summary: {
      total_employees: 0,
      total_managers: 0,
      total_salary: 0,
      total_tax: 0,
      total_payroll: 0,
    },
    isLoading: false,
    hasLoadedOnce: false,
    errorMessage: null,
  }),

  actions: {
    async fetchSummary() {
      this.isLoading = true
      this.errorMessage = null

      try {
        const response = await getDashboardSummary()
        this.summary = response.data.data
      } catch (error) {
        this.errorMessage = error.message || 'Failed to load dashboard summary.'
      } finally {
        this.isLoading = false
        this.hasLoadedOnce = true
      }
    },
  },
})
