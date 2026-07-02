<script setup>
// Import formatter utility functions
import { formatCurrency, designationColor, initials } from '@/utils/formatters'

// Define component props
defineProps({
  // Receive employee information
  employee: { type: Object, required: true },
})

// Define component events
const emit = defineEmits(['edit', 'delete'])
</script>

<template>
  <!-- Employee information card -->
  <v-card
    class="employee-card"
    variant="flat"
  >
    <!-- Employee header section -->
    <div class="employee-card__header">
      <!-- Employee identity details -->
      <div class="employee-card__identity">
        <!-- Employee avatar -->
        <v-avatar :color="designationColor(employee.designation)" size="44">
          <span class="employee-card__avatar-initials">{{ initials(employee.name) }}</span>
        </v-avatar>

        <!-- Employee name and email -->
        <div>
          <div class="ems-title-card" style="font-size: 1rem">
            {{ employee.name }}
          </div>

          <div class="ems-text-muted">
            {{ employee.email }}
          </div>
        </div>
      </div>

      <!-- Employee designation -->
      <v-chip
        :color="designationColor(employee.designation)"
        size="small"
        variant="tonal"
      >
        {{ employee.designation }}
      </v-chip>
    </div>

    <!-- Employee salary information -->
    <v-divider class="my-3" />

    <!-- Employee phone number -->
    <div class="ems-u-flex-between mb-1">
      <span class="ems-text-muted">Phone</span>
      <span>{{ employee.phone }}</span>
    </div>

    <!-- Employee monthly salary -->
    <div class="ems-u-flex-between mb-1">
      <span class="ems-text-muted">Monthly Salary</span>
      <span>{{ formatCurrency(employee.monthly_salary_package) }}</span>
    </div>

    <!-- Employee monthly net salary -->
    <div class="ems-u-flex-between mb-1">
      <span class="ems-text-muted">Monthly Net Salary</span>
      <span>{{ formatCurrency(employee.monthly_net_salary) }}</span>
    </div>

    <!-- Employee yearly net salary -->
    <div class="ems-u-flex-between">
      <span class="ems-text-muted">Yearly Net Salary</span>
      <span>{{ formatCurrency(employee.yearly_net_salary) }}</span>
    </div>

    <!-- Employee action buttons -->
    <v-card-actions class="justify-end pa-0 mt-3">
      <!-- Edit employee button -->
      <v-btn
        variant="tonal"
        size="small"
        prepend-icon="mdi-pencil"
        :aria-label="`Edit ${employee.name}`"
        @click="emit('edit', employee)"
      >
        Edit
      </v-btn>

      <!-- Delete employee button -->
      <v-btn
        variant="tonal"
        size="small"
        color="error"
        prepend-icon="mdi-delete"
        :aria-label="`Delete ${employee.name}`"
        @click="emit('delete', employee)"
      >
        Delete
      </v-btn>
    </v-card-actions>
  </v-card>
</template>