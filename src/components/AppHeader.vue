<script setup>
// Import Vue Composition API functions
import { ref } from 'vue'

// Import Vue Router
import { useRouter } from 'vue-router'

// Import employee store
import { useEmployeeStore } from '@/stores/employee.store'

// Define component props
defineProps({
  // Track current theme mode
  isDark: { type: Boolean, default: false },
})

// Define component events
defineEmits(['toggle-theme'])

// Initialize router
const router = useRouter()

// Initialize employee store
const employeeStore = useEmployeeStore()

// Store global search query
const globalQuery = ref('')

// Search employees
function handleGlobalSearch() {
  // Remove leading and trailing spaces
  const trimmed = globalQuery.value.trim()

  // Stop when search query is empty
  if (!trimmed) return

  // Navigate to employee page
  router.push('/employees')

  // Search employee by phone number
  employeeStore.search(trimmed)
}
</script>

<template>
  <!-- Application header -->
  <v-app-bar
    class="app-header"
    flat
    :height="72"
  >
    <!-- Application title -->
    <v-app-bar-title class="app-header__title">
      <v-icon icon="mdi-office-building-cog-outline" class="mr-2" />
      Cyprus HR Dashboard
    </v-app-bar-title>

    <v-spacer />

    <!-- Global search field -->
    <v-text-field
      v-model="globalQuery"
      class="app-header__search"
      density="comfortable"
      variant="solo"
      flat
      rounded="pill"
      hide-details
      placeholder="Search employees by phone…"
      prepend-inner-icon="mdi-magnify"
      @keyup.enter="handleGlobalSearch"
    />

    <v-spacer />

    <!-- Header actions -->
    <div class="app-header__actions">
      <!-- Notification menu -->
      <v-menu location="bottom end" :close-on-content-click="false">
        <template #activator="{ props: menuProps }">
          <v-btn
            v-bind="menuProps"
            icon
            variant="text"
            aria-label="Notifications"
          >
            <v-badge dot color="warning" offset-x="2" offset-y="2">
              <v-icon icon="mdi-bell-outline" />
            </v-badge>
          </v-btn>
        </template>

        <v-card class="app-header__notif-menu" width="300">
          <v-card-title class="ems-title-card">
            Notifications
          </v-card-title>

          <v-divider />

          <v-card-text class="app-header__notif-empty">
            <v-icon icon="mdi-check-circle-outline" size="28" color="primary" />
            <p class="mt-2 mb-0">You're all caught up.</p>
          </v-card-text>
        </v-card>
      </v-menu>

      <!-- Theme toggle button -->
      <v-tooltip :text="isDark ? 'Switch to light mode' : 'Switch to dark mode'">
        <template #activator="{ props: tooltipProps }">
          <v-btn
            v-bind="tooltipProps"
            :icon="isDark ? 'mdi-weather-sunny' : 'mdi-weather-night'"
            variant="text"
            aria-label="Toggle dark mode"
            @click="$emit('toggle-theme')"
          />
        </template>
      </v-tooltip>

      <!-- User profile menu -->
      <v-menu location="bottom end">
        <template #activator="{ props: menuProps }">
          <v-btn
            v-bind="menuProps"
            variant="text"
            class="app-header__profile"
            aria-label="User menu"
          >
            <v-avatar color="primary" size="36">
              <span class="app-header__avatar-initials">HR</span>
            </v-avatar>
          </v-btn>
        </template>

        <v-card class="app-header__profile-menu" width="220">
          <!-- Profile information -->
          <v-card-text class="d-flex align-center ems-u-gap-sm">
            <v-avatar color="primary" size="40">
              <span class="app-header__avatar-initials">HR</span>
            </v-avatar>

            <div>
              <div class="ems-title-card" style="font-size: 0.95rem">
                HR Admin
              </div>

              <div class="ems-text-muted">
                Administrator
              </div>
            </div>
          </v-card-text>

          <v-divider />

          <!-- Profile menu items -->
          <v-list density="compact" nav>
            <v-list-item prepend-icon="mdi-account-outline" title="Profile" disabled />
            <v-list-item prepend-icon="mdi-cog-outline" title="Preferences" disabled />
            <v-list-item prepend-icon="mdi-logout" title="Sign out" disabled />
          </v-list>
        </v-card>
      </v-menu>
    </div>
  </v-app-bar>
</template>