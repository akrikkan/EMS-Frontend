// Import Vue Composition API functions
import { ref, provide, inject } from 'vue'

// Create snackbar injection key
const SNACKBAR_KEY = Symbol('snackbar')

// Create and provide snackbar instance
export function provideSnackbar() {
  // Control snackbar visibility
  const isVisible = ref(false)

  // Store snackbar message
  const text = ref('')

  // Store snackbar color
  const color = ref('success')

  // Display snackbar
  function show(message, variant = 'success') {
    text.value = message
    color.value = variant
    isVisible.value = true
  }

  // Create snackbar object
  const snackbar = { isVisible, text, color, show }

  // Provide snackbar to child components
  provide(SNACKBAR_KEY, snackbar)

  return snackbar
}

// Inject snackbar instance
export function useSnackbarInjection() {
  const snackbar = inject(SNACKBAR_KEY)

  // Ensure snackbar provider exists
  if (!snackbar) {
    throw new Error('useSnackbarInjection() must be used within a component tree that calls provideSnackbar().')
  }

  return snackbar
}