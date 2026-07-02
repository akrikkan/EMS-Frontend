<script setup>
// Define component props
defineProps({
  // Control sidebar collapsed state
  rail: { type: Boolean, default: false },
})

// Define component events
defineEmits(['toggle-rail'])

// Define primary navigation items
const primaryNav = [
  { icon: 'mdi-account-group-outline', label: 'Employees', to: '/employees' },
]

// Define upcoming navigation items
const soonNav = [
  { icon: 'mdi-cash-multiple', label: 'Payroll' },
  { icon: 'mdi-calendar-check-outline', label: 'Attendance' },
  { icon: 'mdi-chart-box-outline', label: 'Reports' },
  { icon: 'mdi-cog-outline', label: 'Settings' },
]
</script>

<template>
  <!-- Application sidebar -->
  <v-navigation-drawer
    :rail="rail"
    permanent
    class="app-sidebar"
    :width="264"
    :rail-width="84"
  >
    <!-- Sidebar brand -->
    <div class="app-sidebar__brand">
      <div class="app-sidebar__brand-mark">
        <v-icon icon="mdi-office-building-cog-outline" size="22" />
      </div>

      <transition name="ems-u-fade">
        <span v-if="!rail" class="app-sidebar__brand-text">
          Cyprus HR
        </span>
      </transition>
    </div>

    <!-- Sidebar divider -->
    <v-divider class="app-sidebar__divider" />

    <!-- Primary navigation -->
    <div class="app-sidebar__section">
      <span v-if="!rail" class="app-sidebar__section-label">
        Workspace
      </span>

      <router-link
        v-for="item in primaryNav"
        :key="item.label"
        :to="item.to"
        class="app-sidebar__item app-sidebar__item--active"
        active-class="app-sidebar__item--router-active"
      >
        <v-icon :icon="item.icon" size="20" />

        <span v-if="!rail" class="app-sidebar__item-label">
          {{ item.label }}
        </span>
      </router-link>
    </div>

    <!-- Upcoming navigation -->
    <div class="app-sidebar__section">
      <span v-if="!rail" class="app-sidebar__section-label">
        Coming soon
      </span>

      <v-tooltip
        v-for="item in soonNav"
        :key="item.label"
        :text="`${item.label} — coming soon`"
        location="end"
      >
        <template #activator="{ props: tooltipProps }">
          <div
            v-bind="tooltipProps"
            class="app-sidebar__item app-sidebar__item--disabled"
          >
            <v-icon :icon="item.icon" size="20" />

            <span v-if="!rail" class="app-sidebar__item-label">
              {{ item.label }}
            </span>

            <v-chip
              v-if="!rail"
              size="x-small"
              variant="tonal"
              class="ml-auto"
            >
              Soon
            </v-chip>
          </div>
        </template>
      </v-tooltip>
    </div>

    <!-- Sidebar collapse button -->
    <template #append>
      <div class="app-sidebar__collapse">
        <v-btn
          variant="text"
          density="comfortable"
          :icon="rail ? 'mdi-chevron-right' : 'mdi-chevron-left'"
          aria-label="Toggle sidebar"
          @click="$emit('toggle-rail')"
        />
      </div>
    </template>
  </v-navigation-drawer>
</template>