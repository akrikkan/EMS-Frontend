import { defineStore } from 'pinia'
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  searchEmployee,
} from '@/api/employee.api'

/**
 * useEmployeeStore
 *
 * Owns every piece of state related to the employee list: the current
 * page of rows, pagination metadata, loading/error state, and the active
 * search/sort/filter criteria. EmployeeManagement.vue and EmployeeTable.vue
 * both read from this single store rather than each holding their own copy
 * of "what page/sort/filter is active" — which is exactly the kind of
 * shared, cross-component server state Pinia is for (as opposed to
 * useSnackbar's provide/inject, which stays a composable because it's
 * purely ephemeral UI state scoped to one component subtree).
 *
 * Server-side pagination/search/sort/filter: every mutation of these
 * criteria re-queries the backend — this store never filters or sorts an
 * already-loaded array client-side.
 */
export const useEmployeeStore = defineStore('employees', {
  state: () => ({
    employees: [],
    meta: { current_page: 1, per_page: 15, total: 0, last_page: 1 },
    isLoading: false,
    hasLoadedOnce: false,
    errorMessage: null,

    // Active list criteria — kept here (not in the component) so any
    // consumer can read "what's currently applied" without prop drilling.
    searchPhone: '',
    sortBy: null,
    sortDir: 'desc',
    designationFilter: null,
    perPage: 15,
  }),

  getters: {
    isEmpty: (state) => !state.isLoading && state.employees.length === 0,
    isSearchActive: (state) => state.searchPhone.trim() !== '',
    isFilterActive: (state) => Boolean(state.designationFilter),
  },

  actions: {
    /**
     * Fetches a page of employees using whatever search/sort/filter
     * criteria are currently set on the store. This is the ONE method
     * that talks to the API for reads — search(), sortByColumn(),
     * setDesignationFilter(), and pagination all just update criteria
     * and call this.
     */
    async fetchEmployees({ page = 1 } = {}) {
      this.isLoading = true
      this.errorMessage = null

      const params = {
        page,
        perPage: this.perPage,
        sortBy: this.sortBy,
        sortDir: this.sortDir,
        designation: this.designationFilter,
      }

      try {
        const response = this.isSearchActive
          ? await searchEmployee({ phone: this.searchPhone, ...params })
          : await getEmployees(params)

        this.employees = response.data.data.items
        this.meta = response.data.data.meta
      } catch (error) {
        this.errorMessage = error.message || 'Failed to load employees.'
        this.employees = []
      } finally {
        this.isLoading = false
        this.hasLoadedOnce = true
      }
    },

    async changePage(page, perPage = this.perPage) {
      this.perPage = perPage
      await this.fetchEmployees({ page })
    },

    /**
     * Applies server-side sorting. `direction` is whatever
     * v-data-table-server's `update:options` sortBy entry provides
     * ('asc' | 'desc'); passing null column clears sorting entirely.
     */
    async sortByColumn(column, direction = 'desc') {
      this.sortBy = column
      this.sortDir = direction
      await this.fetchEmployees({ page: 1 })
    },

    async setDesignationFilter(designation) {
      this.designationFilter = designation || null
      await this.fetchEmployees({ page: 1 })
    },

    async search(phone) {
      this.searchPhone = phone.trim()
      await this.fetchEmployees({ page: 1 })
    },

    async clearSearch() {
      this.searchPhone = ''
      await this.fetchEmployees({ page: 1 })
    },

    async addEmployee(payload) {
      const response = await createEmployee(payload)
      return response.data
    },

    async editEmployee(id, payload) {
      const response = await updateEmployee(id, payload)
      return response.data
    },

    async removeEmployee(id) {
      const response = await deleteEmployee(id)
      return response.data
    },

    /**
     * Re-fetches the current page after a create/update/delete, staying
     * on the same page/sort/filter the user was already looking at.
     */
    async refresh() {
      await this.fetchEmployees({ page: this.meta.current_page })
    },
  },
})
