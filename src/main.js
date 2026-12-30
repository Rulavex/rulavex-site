const tabList = document.querySelector('#tabs')
const tabs = [...tabList.querySelectorAll('a')]
const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)))

function selectTab(selected) {
  tabs.forEach((tab, i) => {
    const active = tab === selected
    tab.setAttribute('aria-selected', active)
    tab.tabIndex = active ? 0 : -1
    panels[i].hidden = !active
  })
}

function syncFragment() {
  const match = tabs.find(tab => tab.hash === location.hash)
  if (match) {
    selectTab(match)
    tabList.scrollIntoView({ block: 'start' })
  } else if (!location.hash || location.hash === '#platform') {
    selectTab(tabs[0])
  }
}

function activate(tab) {
  selectTab(tab)
  if (location.hash !== tab.hash) history.pushState(null, '', tab.hash)
}

tabList.setAttribute('role', 'tablist')
tabs.forEach((tab, i) => {
  tab.setAttribute('role', 'tab')
  tab.setAttribute('aria-controls', panels[i].id)
  panels[i].setAttribute('role', 'tabpanel')
  tab.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    activate(tab)
  }
  tab.onkeydown = event => {
    const next = {
      ArrowRight: (i + 1) % tabs.length,
      ArrowLeft: (i + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
      ' ': i,
    }[event.key]
    if (!Number.isInteger(next)) return
    event.preventDefault()
    tabs[next].focus()
    activate(tabs[next])
  }
})
selectTab(tabs[0])
syncFragment()
window.addEventListener('hashchange', syncFragment)

// Compare the selected block and its three neighbours on the same riverbank.
const blocks = new Map([...document.querySelectorAll('[data-lot]')].map(lot => [lot.dataset.lot, lot]))
const counts = document.querySelector('.counts')
const areas = [...document.querySelectorAll('.pin')].map(pin => {
  const [x, y] = pin.dataset.center.split(',').map(Number)
  const lots = [[x, y], [x - 1, y], [x + 1, y], [x, y + Math.sign(y)]]
    .map(position => blocks.get(position.join(',')))
  const total = lots.reduce((sum, lot) => sum + Number(lot.dataset.buildings), 0)
  const entry = document.createElement('span')
  entry.textContent = `${pin.textContent} · ${total}`
  counts.append(entry)
  pin.dataset.caption = `${pin.dataset.place} · ${total} зданий`
  pin.setAttribute('aria-label', `${pin.textContent}, ${pin.dataset.place}, ${total} зданий в четырёх кварталах на схеме`)
  return { pin, lots, entry }
})

function showArea(selected) {
  for (const { pin, entry } of areas) {
    pin.setAttribute('aria-pressed', pin === selected.pin)
    if (pin === selected.pin) entry.setAttribute('aria-current', 'true')
    else entry.removeAttribute('aria-current')
  }
  for (const lot of blocks.values()) lot.classList.toggle('nearby', selected.lots.includes(lot))
  document.querySelector('.comparison [role=status]').textContent = selected.pin.getAttribute('aria-label')
}

for (const area of areas) {
  area.pin.onclick = () => showArea(area)
  if (area.pin.getAttribute('aria-pressed') === 'true') showArea(area)
}
document.querySelector('#signals').hidden = false
document.querySelector('.comparison').hidden = false
