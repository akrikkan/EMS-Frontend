<script setup>
// Define component props
defineProps({
  // Control dialog visibility
  modelValue: { type: Boolean, required: true },

  // Set dialog title
  title: { type: String, default: 'Confirm Action' },

  // Set dialog message
  message: { type: String, required: true },

  // Set confirm button text
  confirmText: { type: String, default: 'Confirm' },

  // Set confirm button color
  confirmColor: { type: String, default: 'error' },

  // Control loading state
  loading: { type: Boolean, default: false },
})

// Define component events
const emit = defineEmits(['update:modelValue', 'confirm', 'cancel'])

// Handle dialog cancel action
function handleCancel() {
  emit('update:modelValue', false)
  emit('cancel')
}

// Handle dialog confirm action
function handleConfirm() {
  emit('confirm')
}
</script>

<template>
  <!-- Confirmation dialog -->
  <v-dialog
    :model-value="modelValue"
    max-width="440"
    class="confirm-dialog"
    @update:model-value="(val) => emit('update:modelValue', val)"
  >
    <!-- Dialog container -->
    <v-card class="confirm-dialog__card">
      <!-- Dialog icon -->
      <div class="confirm-dialog__icon" :class="`confirm-dialog__icon--${confirmColor}`">
        <v-icon icon="mdi-alert-circle-outline" size="28" />
      </div>

      <!-- Dialog title -->
      <v-card-title class="ems-title-card text-center">
        {{ title }}
      </v-card-title>

      <!-- Dialog message -->
      <v-card-text class="text-center">
        {{ message }}
      </v-card-text>

      <!-- Dialog action buttons -->
      <v-card-actions class="justify-center pb-4">
        <!-- Cancel button -->
        <v-btn
          variant="tonal"
          size="large"
          :disabled="loading"
          @click="handleCancel"
        >
          Cancel
        </v-btn>

        <!-- Confirm button -->
        <v-btn
          :color="confirmColor"
          size="large"
          :loading="loading"
          @click="handleConfirm"
        >
          {{ confirmText }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>