<script setup>
// Import Vue Composition API functions
import { ref, watch } from 'vue'

// Define component props
defineProps({
  // Control loading state
  loading: { type: Boolean, default: false },
})

// Define component events
const emit = defineEmits(['search', 'clear'])

// Store search query
const query = ref('')

// Store debounce timeout reference
let debounceHandle = null

// Define debounce duration
const DEBOUNCE_MS = 400

// Watch search input changes
watch(query, (value) => {
  // Clear previous debounce timer
  if (debounceHandle) clearTimeout(debounceHandle)

  // Delay search execution
  debounceHandle = setTimeout(() => {
    const trimmed = value.trim()

    // Clear search when input is empty
    if (trimmed === '') {
      emit('clear')
    }

    // Emit search event
    else {
      emit('search', trimmed)
    }
  }, DEBOUNCE_MS)
})

// Handle search field clear action
function handleClear() {
  // Clear active debounce timer
  if (debounceHandle) {
    clearTimeout(debounceHandle)
    debounceHandle = null
  }

  // Emit clear event
  emit('clear')
}
</script>

<template>
  <!-- Employee search field -->
  <v-text-field
    v-model="query"
    class="employee-table__search"
    label="Search by phone number"
    prepend-inner-icon="mdi-magnify"
    variant="outlined"
    rounded="lg"
    clearable
    hide-details
    :loading="loading"
    @click:clear="handleClear"
  />
</template>