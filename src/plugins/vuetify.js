import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'

/**
 * Vuetify plugin setup.
 *
 * Component/directive registration is handled by vite-plugin-vuetify's
 * autoImport (see vite.config.js) rather than manually importing every
 * component.
 *
 * Theme: "Cyprus" brand palette — deep teal-green primary on a warm
 * sand/ivory background, the enterprise HR look (Stripe/Linear/BambooHR
 * inspired) rather than Vuetify's default palette. Colors are mirrored as
 * SCSS variables (see scss/colors.scss) so custom component styles stay
 * in sync with the theme.
 */
export default createVuetify({
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi },
  },
  defaults: {
    VCard: { rounded: 'lg', elevation: 0 },
    VBtn: { rounded: 'lg', style: 'text-transform: none; letter-spacing: 0;' },
    VTextField: { variant: 'outlined', density: 'comfortable', rounded: 'lg' },
    VSelect: { variant: 'outlined', density: 'comfortable', rounded: 'lg' },
    VChip: { rounded: 'pill' },
    VDataTableServer: { hover: true },
    VDialog: { transition: 'dialog-bottom-transition' },
  },
  theme: {
    defaultTheme: 'emsLight',
    themes: {
      emsLight: {
        dark: false,
        colors: {
          primary: '#004741',
          'primary-hover': '#0B5D56',
          'primary-darken-1': '#00332F',
          secondary: '#0B5D56',
          accent: '#F0EDE4',
          success: '#2E7D32',
          warning: '#F9A825',
          error: '#C62828',
          info: '#0277BD',
          background: '#FAF8F3',
          surface: '#FFFFFF',
          'on-surface': '#1F2937',
          sand: '#F0EDE4',
          border: '#E6E2D8',
        },
      },
      emsDark: {
        dark: true,
        colors: {
          primary: '#3FA79A',
          'primary-hover': '#4FBBAC',
          'primary-darken-1': '#00332F',
          secondary: '#4FBBAC',
          accent: '#22423C',
          success: '#66BB6A',
          warning: '#FFCA28',
          error: '#EF5350',
          info: '#4FC3F7',
          background: '#0E1A18',
          surface: '#142A26',
          'on-surface': '#EDEEE9',
          sand: '#1B332E',
          border: '#22423C',
        },
      },
    },
  },
})
