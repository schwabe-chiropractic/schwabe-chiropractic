/*
Punch-list 2026-11-18 (Fees en CMS): la tabla de Appointment Fees es un div
table con roles ARIA porque un <table> no puede contener una Collection List.
Webflow fuerza role="list" / role="listitem" en .w-dyn-items / .w-dyn-item,
así que dentro de [data-aria-table] se pasan a rowgroup / row para que los
lectores de pantalla la lean como tabla.
*/

const LABEL = 'aria-table'

export default function ariaTable(root = document) {
  try {
    root.querySelectorAll('[data-aria-table]').forEach((table) => {
      table.querySelectorAll('.w-dyn-list').forEach((el) => el.setAttribute('role', 'presentation'))
      table.querySelectorAll('.w-dyn-items').forEach((el) => el.setAttribute('role', 'rowgroup'))
      table.querySelectorAll('.w-dyn-item').forEach((el) => el.setAttribute('role', 'row'))
    })
  } catch (error) {
    console.error(`[${LABEL}] failed`, error)
  }
}
