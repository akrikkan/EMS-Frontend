<script setup>
// Import Vue Composition API functions
import { ref, reactive, computed, watch } from 'vue'

// Import currency formatter utility
import { formatCurrency } from '@/utils/formatters'

// Define component props
const props = defineProps({
  // Receive employee data for edit mode
  employee: { type: Object, default: null },

  // Control loading state
  loading: { type: Boolean, default: false },
})

// Define component events
const emit = defineEmits(['submit', 'cancel'])

// Check whether the form is in edit mode
const isEditMode = computed(() => props.employee !== null)

// Define available employee designations
const DESIGNATIONS = ['Intern', 'Associate', 'Senior', 'Manager']

// Define phone number validation pattern
const PHONE_REGEX = /^\+?[0-9\s-]{7,20}$/

// Initialize employee form data
const form = reactive({
  name: '',
  email: '',
  phone: '',
  designation: 'Associate',
  monthly_salary_package: null,
})

// Create form reference
const formRef = ref(null)

// Watch employee data and populate the form
watch(
  () => props.employee,
  (employee) => {
    // Populate form when editing an employee
    if (employee) {
      form.name = employee.name
      form.email = employee.email
      form.phone = employee.phone
      form.designation = employee.designation
      form.monthly_salary_package = Number(employee.monthly_salary_package)
    }

    // Reset form for creating a new employee
    else {
      form.name = ''
      form.email = ''
      form.phone = ''
      form.designation = 'Associate'
      form.monthly_salary_package = null
    }
  },
  { immediate: true }
)

// Define form validation rules
const rules = {
  // Validate required fields
  required: (v) => (v !== null && v !== undefined && v !== '') || 'This field is required.',

  // Validate email format
  email: (v) => /^\S+@\S+\.\S+$/.test(v) || 'Enter a valid email address.',

  // Validate phone number
  phone: (v) => PHONE_REGEX.test(v) || 'Enter a valid phone number.',

  // Validate salary amount
  positiveSalary: (v) => (Number(v) > 0) || 'Salary must be greater than zero.',
}

// Handle form submission
async function handleSubmit() {
  // Validate the form
  const { valid } = await formRef.value.validate()

  // Stop submission when validation fails
  if (!valid) return

  // Submit editable fields in edit mode
  if (isEditMode.value) {
    emit('submit', {
      phone: form.phone,
      monthly_salary_package: Number(form.monthly_salary_package),
    })
  }

  // Submit all employee details in create mode
  else {
    emit('submit', {
      name: form.name,
      email: form.email,
      phone: form.phone,
      designation: form.designation,
      monthly_salary_package: Number(form.monthly_salary_package),
    })
  }
}
</script>

<template>
  <!-- Employee form -->
  <v-form
    ref="formRef"
    class="employee-form"
    @submit.prevent="handleSubmit"
  >
    <!-- Personal information section -->
    <div class="employee-form__section">
      <div class="employee-form__section-title">
        <v-icon icon="mdi-account-outline" size="18" />
        Personal Information
      </div>

      <!-- Personal information fields -->
      <div class="employee-form__grid">
        <v-text-field
          v-model="form.name"
          label="Full Name"
          prepend-inner-icon="mdi-account"
          :readonly="isEditMode"
          :disabled="isEditMode"
          :rules="isEditMode ? [] : [rules.required]"
        />

        <v-text-field
          v-model="form.email"
          label="Email Address"
          prepend-inner-icon="mdi-email-outline"
          :readonly="isEditMode"
          :disabled="isEditMode"
          :rules="isEditMode ? [] : [rules.required, rules.email]"
        />
      </div>
    </div>

    <!-- Employment information section -->
    <div class="employee-form__section">
      <div class="employee-form__section-title">
        <v-icon icon="mdi-briefcase-outline" size="18" />
        Employment Information
      </div>

      <!-- Employment information fields -->
      <div class="employee-form__grid">
        <v-text-field
          v-model="form.phone"
          label="Phone Number"
          prepend-inner-icon="mdi-phone-outline"
          :rules="[rules.required, rules.phone]"
        />

        <v-select
          v-model="form.designation"
          label="Designation"
          prepend-inner-icon="mdi-account-tie-outline"
          :items="DESIGNATIONS"
          :readonly="isEditMode"
          :disabled="isEditMode"
          :rules="isEditMode ? [] : [rules.required]"
        />
      </div>
    </div>

    <!-- Salary information section -->
    <div class="employee-form__section">
      <div class="employee-form__section-title">
        <v-icon icon="mdi-cash" size="18" />
        Salary Information
      </div>

      <v-text-field
        v-model.number="form.monthly_salary_package"
        label="Monthly Salary Package"
        type="number"
        prefix="LKR"
        prepend-inner-icon="mdi-currency-usd"
        :rules="[rules.required, rules.positiveSalary]"
      />
    </div>

    <!-- Tax summary section -->
    <template v-if="isEditMode && employee">
      <div class="employee-form__section employee-form__section--summary">
        <div class="employee-form__section-title">
          <v-icon icon="mdi-calculator-variant-outline" size="18" />
          Tax Summary
          <v-chip size="x-small" variant="tonal" color="primary" class="ml-2">System-calculated</v-chip>
        </div>

        <!-- Read-only salary summary -->
        <div class="employee-form__readonly-grid">
          <v-text-field
            label="Monthly Tax"
            :model-value="formatCurrency(employee.monthly_tax_value)"
            prepend-inner-icon="mdi-receipt-text-outline"
            readonly
            disabled
          />

          <v-text-field
            label="Yearly Bonus"
            :model-value="formatCurrency(employee.yearly_increasing_bonus)"
            prepend-inner-icon="mdi-star-outline"
            readonly
            disabled
          />

          <v-text-field
            label="Monthly Net Salary"
            :model-value="formatCurrency(employee.monthly_net_salary)"
            prepend-inner-icon="mdi-wallet-outline"
            readonly
            disabled
          />

          <v-text-field
            label="Yearly Net Salary"
            :model-value="formatCurrency(employee.yearly_net_salary)"
            prepend-inner-icon="mdi-bank-outline"
            readonly
            disabled
          />
        </div>

        <!-- Salary calculation notice -->
        <v-alert
          type="info"
          variant="tonal"
          density="compact"
          icon="mdi-information-outline"
          class="mt-2"
        >
          Changing the salary will automatically recalculate tax, bonus, and net salary figures.
        </v-alert>
      </div>
    </template>

    <!-- Form action buttons -->
    <v-card-actions class="employee-form__actions">
      <v-btn
        variant="text"
        size="large"
        :disabled="loading"
        @click="emit('cancel')"
      >
        Cancel
      </v-btn>

      <v-btn
        color="primary"
        size="large"
        type="submit"
        prepend-icon="mdi-content-save-outline"
        :loading="loading"
      >
        {{ isEditMode ? 'Save Changes' : 'Save Employee' }}
      </v-btn>
    </v-card-actions>
  </v-form>
</template>