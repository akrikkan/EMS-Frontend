<script setup>
// Import Vue Composition API functions
import { ref } from 'vue'

// Import Vuetify theme composable
import { useTheme } from 'vuetify'

// Import application header component
import AppHeader from '@/components/AppHeader.vue'

// Initialize Vuetify theme
const theme = useTheme()

// Track current theme mode
const isDark = ref(false)

// Toggle application theme
function toggleTheme() {
  isDark.value = !isDark.value
  theme.global.name.value = isDark.value ? 'emsDark' : 'emsLight'
}
</script>

<template>
  <!-- Main application -->
  <v-app>
    <!-- Application header -->
    <AppHeader :is-dark="isDark" @toggle-theme="toggleTheme" />

    <!-- Main content -->
    <v-main class="app-main">
      <v-container fluid class="app-main__container">
        <!-- Application routes -->
        <router-view v-slot="{ Component }">
          <!-- Page transition -->
          <transition name="ems-u-fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </v-container>
    </v-main>
  </v-app>
</template>