<script setup>
// Import Vue Router
import { useRouter } from 'vue-router'

// Initialize router
const router = useRouter()
</script>

<template>
  <!-- Page not found container -->
  <div
    class="d-flex flex-column align-center justify-center"
    style="height: 70vh"
  >
    <!-- Page icon -->
    <v-icon
      icon="mdi-compass-off-outline"
      size="72"
      color="secondary"
    />

    <!-- Page title -->
    <h2 class="ems-heading mt-4">
      Page Not Found
    </h2>

    <!-- Page description -->
    <p class="ems-text-muted mb-4">
      The page you're looking for doesn't exist.
    </p>

    <!-- Navigation button -->
    <v-btn
      color="primary"
      @click="router.push('/employees')"
    >
      Back to Employees
    </v-btn>
  </div>
</template>