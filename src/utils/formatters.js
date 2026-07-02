/**
 * formatters.js
 *
 * Pure, side-effect-free formatting helpers shared across components.
 * Centralizing currency/number formatting avoids five components each
 * writing a slightly different toLocaleString() call.
 */

const CURRENCY_LOCALE = 'en-LK'
const CURRENCY_CODE = 'LKR'

/**
 * Formats a numeric value as LKR currency, e.g. 125000 -> "LKR 125,000.00".
 * @param {number|string} value
 */
export function formatCurrency(value) {
  const numericValue = Number(value) || 0

  return new Intl.NumberFormat(CURRENCY_LOCALE, {
    style: 'currency',
    currency: CURRENCY_CODE,
    minimumFractionDigits: 2,
  }).format(numericValue)
}

/**
 * Maps a designation string to a Vuetify chip color, keeping visual
 * hierarchy consistent everywhere a designation is displayed.
 * @param {string} designation
 */
export function designationColor(designation) {
  const colorMap = {
    Manager: 'primary',
    Senior: 'success',
    Associate: 'info',
    Intern: 'warning',
  }

  return colorMap[designation] || 'secondary'
}

/**
 * Derives up to 2 initials from a full name, for avatar placeholders
 * (this app has no employee photos, so initials-on-color is the avatar).
 * @param {string} name
 */
export function initials(name) {
  if (!name) return '?'

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

/**
 * Time-of-day greeting for the dashboard hero ("Good Morning," etc.).
 */
export function timeOfDayGreeting() {
  const hour = new Date().getHours()

  if (hour < 12) return 'Good Morning'
  if (hour < 17) return 'Good Afternoon'
  return 'Good Evening'
}
