<script setup>
// Import Vue Composition API functions
import { ref, onMounted } from 'vue'

// Import employee management components
import EmployeeTable from '@/views/EmployeeView/Components/EmployeeTable.vue'
import EmployeeDialog from '@/views/EmployeeView/Components/EmployeeDialog.vue'
import DeleteDialog from '@/views/EmployeeView/Components/DeleteDialog.vue'

// Import Pinia stores
import { useEmployeeStore } from '@/stores/employee.store'
import { useDashboardSummaryStore } from '@/stores/dashboard.store'

// Import snackbar composable
import { provideSnackbar } from '@/composables/useSnackbar'

// Import utility functions
import { formatCurrency, timeOfDayGreeting } from '@/utils/formatters'

// Initialize employee store
const employeeStore = useEmployeeStore()

// Initialize dashboard summary store
const dashboardStore = useDashboardSummaryStore()

// Initialize snackbar
const snackbar = provideSnackbar()

// Control employee dialog visibility
const isDialogOpen = ref(false)

// Control delete dialog visibility
const isDeleteDialogOpen = ref(false)

// Control form submission state
const isSubmitting = ref(false)

// Store selected employee
const activeEmployee = ref(null)

// Store employee selected for deletion
const employeeToDelete = ref(null)

// Load employee and dashboard data on component mount
onMounted(async () => {
  await Promise.all([
    employeeStore.fetchEmployees({ page: 1 }),
    dashboardStore.fetchSummary(),
  ])
})

// Handle table pagination and sorting
function handleOptionsUpdate({ page, itemsPerPage, sortBy }) {
  employeeStore.perPage = itemsPerPage

  const [sort] = sortBy ?? []

  // Apply sorting options
  if (sort) {
    employeeStore.sortBy = sort.key
    employeeStore.sortDir = sort.order
  }

  // Reset sorting
  else {
    employeeStore.sortBy = null
  }

  // Load employee list
  employeeStore.fetchEmployees({ page })
}

// Search employees
function handleSearch(phone) {
  employeeStore.search(phone)
}

// Clear employee search
function handleClearSearch() {
  employeeStore.clearSearch()
}

// Filter employees by designation
function handleFilterChange(designation) {
  employeeStore.setDesignationFilter(designation)
}

// Open create employee dialog
function openCreateDialog() {
  activeEmployee.value = null
  isDialogOpen.value = true
}

// Open edit employee dialog
function openEditDialog(employee) {
  activeEmployee.value = employee
  isDialogOpen.value = true
}

// Open delete confirmation dialog
function openDeleteDialog(employee) {
  employeeToDelete.value = employee
  isDeleteDialogOpen.value = true
}

// Refresh employee and dashboard data
async function refreshAfterMutation() {
  await Promise.all([
    employeeStore.refresh(),
    dashboardStore.fetchSummary(),
  ])
}

// Refresh dashboard
async function handleRefresh() {
  await refreshAfterMutation()
  snackbar.show('Dashboard refreshed.', 'success')
}

// Handle employee form submission
async function handleFormSubmit(payload) {
  isSubmitting.value = true

  try {
    // Update existing employee
    if (activeEmployee.value) {
      await employeeStore.editEmployee(activeEmployee.value.id, payload)
      snackbar.show('Employee updated successfully.', 'success')
    }

    // Create new employee
    else {
      await employeeStore.addEmployee(payload)
      snackbar.show('Employee added successfully.', 'success')
    }

    // Close dialog and refresh data
    isDialogOpen.value = false
    await refreshAfterMutation()
  }

  // Handle submission errors
  catch (error) {
    snackbar.show(error.message || 'Something went wrong.', 'error')
  }

  // Reset loading state
  finally {
    isSubmitting.value = false
  }
}

// Handle employee deletion
async function handleDeleteConfirm() {
  // Stop if no employee is selected
  if (!employeeToDelete.value) return

  isSubmitting.value = true

  try {
    // Delete employee
    await employeeStore.removeEmployee(employeeToDelete.value.id)

    snackbar.show('Employee deleted successfully.', 'success')

    // Close dialog and refresh data
    isDeleteDialogOpen.value = false
    await refreshAfterMutation()
  }

  // Handle deletion errors
  catch (error) {
    snackbar.show(error.message || 'Failed to delete employee.', 'error')
  }

  // Reset loading state
  finally {
    isSubmitting.value = false
  }
}

// Define dashboard summary cards
const summaryCards = [
  {
    key: 'total_employees',
    label: 'Total Employees',
    icon: 'mdi-account-group',
    format: (v) => v,
    gradient: 'card-gradient--teal',
  },
  {
    key: 'total_managers',
    label: 'Managers',
    icon: 'mdi-account-tie',
    format: (v) => v,
    gradient: 'card-gradient--sand',
  },
  {
    key: 'total_salary',
    label: 'Monthly Payroll (Gross)',
    icon: 'mdi-cash-multiple',
    format: formatCurrency,
    gradient: 'card-gradient--forest',
  },
  {
    key: 'total_tax',
    label: 'Monthly Tax',
    icon: 'mdi-receipt-text-outline',
    format: formatCurrency,
    gradient: 'card-gradient--amber',
  },
  {
    key: 'total_payroll',
    label: 'Monthly Net Payroll',
    icon: 'mdi-bank-outline',
    format: formatCurrency,
    gradient: 'card-gradient--deep',
  },
]

// Generate greeting message
const greeting = timeOfDayGreeting()
</script>

<template>
  <!-- Employee dashboard -->
  <div class="employee-dashboard">
    <!-- Dashboard hero section -->
    <section class="dashboard-hero">
      <!-- Hero content -->
      <div class="dashboard-hero__text">
        <p class="dashboard-hero__eyebrow">{{ greeting }},</p>

        <h1 class="ems-title-lg dashboard-hero__title">
          Employee Management Dashboard
        </h1>

        <p class="dashboard-hero__subtitle">
          Manage employees, payroll and salary information efficiently.
        </p>
      </div>

      <!-- Hero illustration -->
      <svg class="dashboard-hero__illustration" viewBox="0 0 300 220" fill="none" aria-hidden="true">
        <circle cx="220" cy="70" r="90" fill="white" fill-opacity="0.08" />
        <circle cx="240" cy="150" r="50" fill="white" fill-opacity="0.1" />
        <rect x="90" y="70" width="110" height="80" rx="14" fill="white" fill-opacity="0.14" />
        <rect x="110" y="90" width="70" height="10" rx="5" fill="white" fill-opacity="0.35" />
        <rect x="110" y="110" width="50" height="10" rx="5" fill="white" fill-opacity="0.25" />
        <circle cx="170" cy="45" r="20" fill="white" fill-opacity="0.3" />
      </svg>
    </section>

    <!-- Dashboard loading state -->
    <div
      v-if="!dashboardStore.hasLoadedOnce && dashboardStore.isLoading"
      class="employee-dashboard__cards"
    >
      <!-- Summary card skeleton loaders -->
      <v-skeleton-loader
        v-for="n in 5"
        :key="n"
        type="card"
        class="employee-dashboard__card employee-dashboard__card--skeleton"
      />
    </div>

    <!-- Dashboard summary cards -->
    <div
      v-else
      class="employee-dashboard__cards"
    >
      <!-- Summary card -->
      <div
        v-for="card in summaryCards"
        :key="card.key"
        class="stat-card"
        :class="card.gradient"
        :style="card.gridColumn ? { gridColumn: card.gridColumn, gridRow: card.gridRow } : null"
      >
        <!-- Card icon -->
        <div class="stat-card__icon">
          <v-icon :icon="card.icon" size="26" />
        </div>

        <!-- Card label -->
        <span class="stat-card__label">
          {{ card.label }}
        </span>

        <!-- Card value -->
        <div class="stat-card__value">
          {{ card.format(dashboardStore.summary[card.key]) }}
        </div>
      </div>
    </div>

    <!-- Employee table section -->
    <v-card class="employee-table-card" variant="flat">
      <!-- Table header -->
      <div class="employee-table-card__header">
        <div>
          <h2 class="ems-title-card">Employee Directory</h2>

          <p class="ems-text-muted mb-0">
            All employees, searchable and filterable in real time.
          </p>
        </div>
      </div>

      <!-- Employee table -->
      <EmployeeTable
        :employees="employeeStore.employees"
        :total-items="employeeStore.meta.total"
        :items-per-page="employeeStore.perPage"
        :loading="employeeStore.isLoading"
        :designation-filter="employeeStore.designationFilter"
        @update:options="handleOptionsUpdate"
        @search="handleSearch"
        @clear="handleClearSearch"
        @filter="handleFilterChange"
        @refresh="handleRefresh"
        @edit="openEditDialog"
        @delete="openDeleteDialog"
        @add="openCreateDialog"
      />
    </v-card>

    <!-- Employee form dialog -->
    <EmployeeDialog
      v-model="isDialogOpen"
      :employee="activeEmployee"
      :loading="isSubmitting"
      @submit="handleFormSubmit"
    />

    <!-- Employee delete dialog -->
    <DeleteDialog
      v-model="isDeleteDialogOpen"
      :employee-name="employeeToDelete?.name"
      :loading="isSubmitting"
      @confirm="handleDeleteConfirm"
    />

    <!-- Application notification -->
    <v-snackbar
      v-model="snackbar.isVisible.value"
      :color="snackbar.color.value"
      timeout="3500"
      location="bottom right"
      rounded="lg"
    >
      {{ snackbar.text.value }}
    </v-snackbar>
  </div>
</template>