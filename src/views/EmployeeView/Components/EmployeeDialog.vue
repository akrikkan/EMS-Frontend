<script setup>
// Import Vue computed function
import { computed } from 'vue'

// Import employee form component
import EmployeeForm from '@/views/EmployeeView/Components/EmployeeForm.vue'

// Define component props
const props = defineProps({
  // Control dialog visibility
  modelValue: { type: Boolean, required: true },

  // Receive selected employee data
  employee: { type: Object, default: null },

  // Control loading state
  loading: { type: Boolean, default: false },
})

// Define component events
const emit = defineEmits(['update:modelValue', 'submit'])

// Generate dialog title based on action
const dialogTitle = computed(() => (props.employee ? 'Edit Employee' : 'Add New Employee'))

// Generate dialog subtitle based on action
const dialogSubtitle = computed(() =>
  props.employee ? 'Update contact and salary details.' : 'Fill in the details below to onboard a new employee.'
)

// Close the dialog
function handleClose() {
  emit('update:modelValue', false)
}
</script>

<template>
  <!-- Employee dialog -->
  <v-dialog
    :model-value="modelValue"
    max-width="640"
    persistent
    scrollable
    class="employee-dialog"
    @update:model-value="(val) => emit('update:modelValue', val)"
  >
    <!-- Dialog container -->
    <v-card class="employee-dialog__card">
      <!-- Dialog header -->
      <div class="employee-dialog__header">
        <!-- Dialog icon -->
        <div class="employee-dialog__header-icon">
          <v-icon :icon="employee ? 'mdi-account-edit-outline' : 'mdi-account-plus-outline'" size="24" />
        </div>

        <!-- Dialog title and subtitle -->
        <div>
          <div class="ems-title-card">{{ dialogTitle }}</div>
          <div class="employee-dialog__subtitle">{{ dialogSubtitle }}</div>
        </div>

        <!-- Close dialog button -->
        <v-btn
          icon="mdi-close"
          variant="text"
          size="small"
          class="employee-dialog__close"
          aria-label="Close dialog"
          @click="handleClose"
        />
      </div>

      <!-- Header divider -->
      <v-divider />

      <!-- Dialog content -->
      <v-card-text class="employee-dialog__body">
        <!-- Employee form -->
        <EmployeeForm
          :employee="employee"
          :loading="loading"
          @submit="(payload) => emit('submit', payload)"
          @cancel="handleClose"
        />
      </v-card-text>
    </v-card>
  </v-dialog>
</template>