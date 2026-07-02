<script setup>
// Import Vue Composition API functions
import { computed, ref } from 'vue'

// Import Vuetify display composable
import { useDisplay } from 'vuetify'

// Import employee components
import EmployeeSearch from '@/views/EmployeeView/Components/EmployeeSearch.vue'
import EmployeeCard from '@/views/EmployeeView/Components/EmployeeCard.vue'

// Import utility functions
import { formatCurrency, designationColor, initials } from '@/utils/formatters'

// Import export utility functions
import { exportEmployeesToExcel, exportEmployeesToPdf } from '@/utils/exportEmployees'

// Import snackbar composable
import { useSnackbarInjection } from '@/composables/useSnackbar'

// Define component props
const props = defineProps({
  // Receive employee list
  employees: { type: Array, required: true },

  // Receive total employee count
  totalItems: { type: Number, required: true },

  // Receive items per page
  itemsPerPage: { type: Number, default: 15 },

  // Control loading state
  loading: { type: Boolean, default: false },

  // Receive selected designation filter
  designationFilter: { type: String, default: null },
})

// Define component events
const emit = defineEmits([
  'update:options',
  'search',
  'clear',
  'filter',
  'refresh',
  'edit',
  'delete',
  'add',
])

// Get responsive display information
const { mobile } = useDisplay()

// Initialize snackbar
const snackbar = useSnackbarInjection()

// Define available employee designations
const DESIGNATIONS = ['Intern', 'Associate', 'Senior', 'Manager']

// Control export loading state
const isExporting = ref(false)

// Define table headers
const headers = [
  { title: 'Employee', key: 'name', sortable: true },
  { title: 'Email', key: 'email', sortable: true },
  { title: 'Phone', key: 'phone', sortable: false },
  { title: 'Status', key: 'designation', sortable: true },
  { title: 'Monthly Salary', key: 'monthly_salary_package', align: 'end', sortable: true },
  { title: 'Monthly Net', key: 'monthly_net_salary', align: 'end', sortable: true },
  { title: 'Yearly Net', key: 'yearly_net_salary', align: 'end', sortable: true },
  { title: 'Actions', key: 'actions', sortable: false, align: 'end' },
]

// Manage designation filter
const filterModel = computed({
  get: () => props.designationFilter,
  set: (value) => emit('filter', value),
})

// Handle table option updates
function handleOptionsUpdate(options) {
  emit('update:options', options)
}

// Export employee data
async function handleExport(format) {
  // Check whether employee data exists
  if (!props.employees.length) {
    snackbar.show('There are no rows on this page to export.', 'warning')
    return
  }

  isExporting.value = true

  try {
    // Export employee data to Excel
    if (format === 'excel') {
      await exportEmployeesToExcel(props.employees)
    }

    // Export employee data to PDF
    else {
      await exportEmployeesToPdf(props.employees)
    }

    snackbar.show(`Exported current page to ${format === 'excel' ? 'Excel' : 'PDF'}.`, 'success')
  }

  // Handle export errors
  catch (error) {
    snackbar.show('Export failed. Please try again.', 'error')
  }

  // Reset export loading state
  finally {
    isExporting.value = false
  }
}
</script>

<template>
  <!-- Employee table container -->
  <div class="employee-table">
    <!-- Table toolbar -->
    <div class="employee-table__toolbar">
      <!-- Employee search -->
      <EmployeeSearch
        :loading="loading"
        @search="(q) => emit('search', q)"
        @clear="emit('clear')"
      />

      <!-- Designation filter -->
      <v-select
        v-model="filterModel"
        class="employee-table__filter"
        label="Designation"
        :items="DESIGNATIONS"
        clearable
        hide-details
        prepend-inner-icon="mdi-filter-variant"
      />

      

      <!-- Push toolbar buttons to the right -->
      <v-spacer class="d-none d-md-block" />

      <!-- Toolbar action buttons -->
      <div class="employee-table__toolbar-buttons">
        <!-- Refresh button -->
        <v-tooltip text="Refresh data">
          <template #activator="{ props: tooltipProps }">
            <v-btn
              v-bind="tooltipProps"
              icon="mdi-refresh"
              variant="tonal"
              color="primary"
              :loading="loading"
              aria-label="Refresh"
              @click="emit('refresh')"
            />
          </template>
        </v-tooltip>

        <!-- Export Excel button -->
        <v-btn
          variant="tonal"
          color="primary"
          prepend-icon="mdi-file-excel-outline"
          :loading="isExporting"
          @click="handleExport('excel')"
        >
          Export Excel
        </v-btn>

        <!-- Export PDF button -->
        <v-btn
          variant="tonal"
          color="primary"
          prepend-icon="mdi-file-pdf-box"
          :loading="isExporting"
          @click="handleExport('pdf')"
        >
          Export PDF
        </v-btn>

        <!-- Add employee button -->
        <v-btn
          variant="tonal"
          color="primary"
          prepend-icon="mdi-plus"
          @click="emit('add')"
        >
          Add Employee
        </v-btn>
      </div>
    </div>

    <!-- Mobile layout -->
    <template v-if="mobile">
      <!-- Loading skeleton -->
      <div
        v-if="loading && !employees.length"
        class="d-flex flex-column ems-u-gap-md"
      >
        <v-skeleton-loader
          v-for="n in 4"
          :key="n"
          type="list-item-avatar-two-line"
        />
      </div>

      <!-- Employee cards -->
      <div
        v-else-if="employees.length"
        class="d-flex flex-column ems-u-gap-md"
      >
        <EmployeeCard
          v-for="employee in employees"
          :key="employee.id"
          :employee="employee"
          @edit="(e) => emit('edit', e)"
          @delete="(e) => emit('delete', e)"
        />
      </div>

      <!-- Empty state -->
      <div
        v-else-if="!loading"
        class="employee-table__empty-state"
      >
        <svg viewBox="0 0 160 120" class="employee-table__empty-illustration" aria-hidden="true">
          <ellipse cx="80" cy="104" rx="52" ry="8" fill="currentColor" opacity="0.06" />
          <circle cx="80" cy="52" r="34" fill="currentColor" opacity="0.08" />
          <circle cx="80" cy="42" r="14" fill="currentColor" opacity="0.25" />
          <path d="M56 82c0-14 11-24 24-24s24 10 24 24" stroke="currentColor" stroke-width="4" fill="none" opacity="0.25" stroke-linecap="round" />
        </svg>

        <h3 class="ems-title-card mt-2">No Employees Yet</h3>

        <p class="ems-text-muted mb-4">
          Start by adding your first employee
        </p>
      </div>
    </template>

    <!-- Desktop data table -->
    <v-data-table-server
      v-else
      :headers="headers"
      :items="employees"
      :items-length="totalItems"
      :items-per-page="itemsPerPage"
      :loading="loading"
      class="employee-table__data-table"
      @update:options="handleOptionsUpdate"
    >
      <!-- Employee name column -->
      <template #item.name="{ item }">
        <div class="employee-table__identity">
          <v-avatar
            :color="designationColor(item.designation)"
            size="36"
            class="employee-table__avatar"
          >
            <span class="employee-table__avatar-initials">
              {{ initials(item.name) }}
            </span>
          </v-avatar>

          <span class="font-weight-medium">
            {{ item.name }}
          </span>
        </div>
      </template>

      <!-- Employee designation column -->
      <template #item.designation="{ item }">
        <v-chip
          :color="designationColor(item.designation)"
          size="small"
          variant="tonal"
        >
          {{ item.designation }}
        </v-chip>
      </template>

      <!-- Monthly salary column -->
      <template #item.monthly_salary_package="{ item }">
        {{ formatCurrency(item.monthly_salary_package) }}
      </template>

      <!-- Monthly net salary column -->
      <template #item.monthly_net_salary="{ item }">
        {{ formatCurrency(item.monthly_net_salary) }}
      </template>

      <!-- Yearly net salary column -->
      <template #item.yearly_net_salary="{ item }">
        {{ formatCurrency(item.yearly_net_salary) }}
      </template>

      <!-- Action buttons column -->
      <template #item.actions="{ item }">
        <!-- Edit button -->
        <v-tooltip text="Edit employee">
          <template #activator="{ props: tooltipProps }">
            <v-btn
              v-bind="tooltipProps"
              icon="mdi-pencil"
              size="small"
              variant="text"
              :aria-label="`Edit ${item.name}`"
              @click="emit('edit', item)"
            />
          </template>
        </v-tooltip>

        <!-- Delete button -->
        <v-tooltip text="Delete employee">
          <template #activator="{ props: tooltipProps }">
            <v-btn
              v-bind="tooltipProps"
              icon="mdi-delete"
              size="small"
              variant="text"
              color="error"
              :aria-label="`Delete ${item.name}`"
              @click="emit('delete', item)"
            />
          </template>
        </v-tooltip>
      </template>

      <!-- No data state -->
      <template #no-data>
        <div class="employee-table__empty-state">
          <svg viewBox="0 0 160 120" class="employee-table__empty-illustration" aria-hidden="true">
            <ellipse cx="80" cy="104" rx="52" ry="8" fill="currentColor" opacity="0.06" />
            <circle cx="80" cy="52" r="34" fill="currentColor" opacity="0.08" />
            <circle cx="80" cy="42" r="14" fill="currentColor" opacity="0.25" />
            <path d="M56 82c0-14 11-24 24-24s24 10 24 24" stroke="currentColor" stroke-width="4" fill="none" opacity="0.25" stroke-linecap="round" />
          </svg>

          <h3 class="ems-title-card mt-2">
            No Employees Yet
          </h3>

          <p class="ems-text-muted mb-4">
            Start by adding your first employee
          </p>

          <!-- Add employee button -->
          <v-btn
            color="primary"
            prepend-icon="mdi-plus"
            size="large"
            @click="emit('add')"
          >
            Add Employee
          </v-btn>
        </div>
      </template>
    </v-data-table-server>
  </div>
</template>