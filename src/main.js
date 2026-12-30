import '@fontsource-variable/manrope'
import '@fontsource-variable/inter'
import './style.css'
import './city.js'

const tabs = [...document.querySelectorAll('[role="tab"]')]
function selectTab(id) {
  tabs.forEach(tab => {
    tab.setAttribute('aria-selected', tab.id === id)
    tab.tabIndex = tab.id === id ? 0 : -1
    document.getElementById(tab.getAttribute('aria-controls')).hidden = tab.id !== id
  })
}
selectTab('ai')
tabs.forEach((tab, i) => {
  tab.onclick = () => selectTab(tab.id)
  tab.onkeydown = event => {
    const next = {
      ArrowRight: (i + 1) % tabs.length,
      ArrowLeft: (i + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key]
    if (!Number.isInteger(next)) return
    event.preventDefault()
    tabs[next].focus()
    selectTab(tabs[next].id)
  }
})
document.querySelectorAll('[data-tab]').forEach(link => {
  link.onclick = () => selectTab(link.dataset.tab)
})

const pins = document.querySelectorAll('.pin')
pins.forEach(pin => {
  pin.onclick = () => pins.forEach(point => point.setAttribute('aria-pressed', point === pin))
})
document.querySelectorAll('.layers input').forEach(input => {
  const update = () => document.getElementById(input.value).classList.toggle('hidden', !input.checked)
  input.onchange = update
  update()
})

const menu = document.querySelector('.menu')
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open)
  menu.textContent = open ? 'Закрыть' : 'Меню'
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', event => {
  if (event.target !== menu) toggleMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false)
    menu.focus()
  }
})
