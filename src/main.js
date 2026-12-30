import '@fontsource-variable/manrope'
import '@fontsource-variable/inter'
import './style.css'
import './city.js'

const modules = {
  ai: [
    'Уточните вопрос с помощью AI',
    'AI помогает сформулировать вопрос к данным и подсказывает, что проверить в источниках.',
    'Как изменился спрос рядом с выбранным адресом за месяц? Сравните его с прошлым месяцем и проверьте динамику в соседних кварталах.',
  ],
  data: [
    'Сопоставьте данные из разных источников',
    'В Rulavex Data можно объединить несколько наборов данных и сохранить связь наблюдений с источниками.',
    'В двух отчётах расходятся цифры. Откройте исходные таблицы и проверьте, совпадают ли даты и границы района.',
  ],
  radar: [
    'Посмотрите, что происходит рядом',
    'Rulavex Radar показывает на карте, где заметили изменения. Так можно сравнить выбранное место с соседними кварталами.',
    'В одном квартале вырос спрос. Посмотрите, отмечали ли такой же рост по соседству за тот же период.',
  ],
  api: [
    'Обсудите подключение',
    'Rulavex API предназначен для интеграции с другими системами. Условия доступа зависят от версии.',
    'Чтобы добавить данные по районам в рабочий отчёт, сначала согласуйте список показателей и способ подключения.',
  ],
}

const tabs = [...document.querySelectorAll('[role="tab"]')]
const panel = document.querySelector('#panel')
function selectTab(id) {
  tabs.forEach(tab => {
    tab.setAttribute('aria-selected', tab.id === id)
    tab.tabIndex = tab.id === id ? 0 : -1
  })
  panel.setAttribute('aria-labelledby', id)
  panel.querySelectorAll('h3, p').forEach((el, i) => {
    el.textContent = modules[id][i]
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
