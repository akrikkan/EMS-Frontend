/**
 * exportEmployees.js
 *
 * Client-side export of the employee rows currently loaded in the table.
 * There is no backend export endpoint in this project, so — rather than
 * fabricating one — these helpers format the data the app already has
 * in memory (the current page from useEmployeeStore) into a downloadable
 * .xlsx or .pdf file entirely in the browser. No API calls, no new
 * endpoints, no change to CRUD/business logic.
 */
import { formatCurrency } from './formatters'

const COLUMNS = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'designation', label: 'Designation' },
  { key: 'monthly_salary_package', label: 'Monthly Salary', currency: true },
  { key: 'monthly_tax_value', label: 'Monthly Tax', currency: true },
  { key: 'monthly_net_salary', label: 'Monthly Net', currency: true },
  { key: 'yearly_increasing_bonus', label: 'Yearly Bonus', currency: true },
  { key: 'yearly_net_salary', label: 'Yearly Net', currency: true },
]

function rowsFor(employees) {
  return employees.map((employee) =>
    COLUMNS.reduce((row, col) => {
      const raw = employee[col.key]
      row[col.label] = col.currency ? formatCurrency(raw) : raw
      return row
    }, {})
  )
}

export async function exportEmployeesToExcel(employees, filename = 'employees.xlsx') {
  const XLSX = await import('xlsx')
  const worksheet = XLSX.utils.json_to_sheet(rowsFor(employees))
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Employees')
  XLSX.writeFile(workbook, filename)
}

export async function exportEmployeesToPdf(employees, filename = 'employees.pdf') {
  const { jsPDF } = await import('jspdf')
  await import('jspdf-autotable')

  const doc = new jsPDF({ orientation: 'landscape' })
  doc.setFontSize(14)
  doc.text('Employee Report', 14, 16)

  doc.autoTable({
    startY: 22,
    head: [COLUMNS.map((c) => c.label)],
    body: employees.map((employee) => COLUMNS.map((c) => {
      const raw = employee[c.key]
      return c.currency ? formatCurrency(raw) : String(raw ?? '')
    })),
    styles: { fontSize: 8 },
    headStyles: { fillColor: [0, 71, 65] },
  })

  doc.save(filename)
}
