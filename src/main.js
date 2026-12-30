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

document.querySelector('#signals').hidden = false
const pins = document.querySelectorAll('.pin')
pins.forEach(pin => {
  pin.onclick = () => pins.forEach(point => point.setAttribute('aria-pressed', point === pin))
})
