<script setup>
// Import the reusable confirmation dialog component
import ConfirmDialog from '@/components/ConfirmDialog.vue'

// Define component props
defineProps({
  // Control dialog visibility
  modelValue: { type: Boolean, required: true },

  // Store the selected employee name
  employeeName: { type: String, default: '' },

  // Control loading state during delete action
  loading: { type: Boolean, default: false },
})

// Define component events
const emit = defineEmits(['update:modelValue', 'confirm'])
</script>

<template>
  <!-- Display the reusable confirmation dialog for employee deletion -->
  <ConfirmDialog
    :model-value="modelValue"
    title="Delete Employee"
    :message="`Are you sure you want to remove ${employeeName || 'this employee'}? This action can be reversed by a system administrator, but the record will be hidden immediately.`"
    confirm-text="Delete"
    confirm-color="error"
    :loading="loading"
    @update:model-value="(val) => emit('update:modelValue', val)"
    @confirm="emit('confirm')"
  />
</template>