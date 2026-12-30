// The same oblique projection is used for streets, roofs and façades.
const project = (x, y, z = 0) => [350 + (x - y) * 99, 275 + (x + y) * 50 - z]
const palettes = {
  land: ['#e1eaff', '#c4d2ec', '#b8cce8'],
  park: ['#b2e5d7', '#8ccbc2', '#72c0b9'],
  blue: ['#4084ff', '#205dea', '#123ec2'],
  white: ['#fff', '#d2e0fa', '#a8c1f0'],
  ice: ['#eff6ff', '#b7cffc', '#88aefa'],
}

function slab(x, y, width, depth, height, color, base = 0) {
  const corner = (dx, dy) => project(x + dx * width / 2, y + dy * depth / 2, base + height)
  const a = corner(-1, -1), b = corner(1, -1), c = corner(1, 1), d = corner(-1, 1)
  const lower = ([u, v]) => [u, v + height]
  const face = (n, ...points) => {
    const coords = points.map(point => point.map(value => Math.round(value * 100) / 100)).join(' ')
    return `<polygon fill="${palettes[color][n]}" points="${coords}"/>`
  }
  return face(1, d, c, lower(c), lower(d)) + face(2, c, b, lower(b), lower(c)) + face(0, a, b, c, d)
}

let grid = '', city = ''
for (let i = -7; i <= 7; i++) {
  grid += 'M0 ' + (275 + i * 50) + 'l700 354 M0 ' + (275 + i * 50) + 'l700 -354 '
}
// Draw distant lots first so nearer buildings occlude them.
for (let row = -5; row <= 5; row++) {
  for (let x = -5; x <= 5; x++) {
    const y = row - x
    if (Math.abs(x - y) > 4 || y === 0) continue
    const park = (x === 1 && y === -1) || (x === -2 && y === 1)
    let lot = slab(x, y, .89, .89, 5, park ? 'park' : 'land')
    let buildings = 0
    for (const [dx, dy] of [[-.2,-.2], [-.2,.2], [.2,-.2], [.2,.2]]) {
      const seed = Math.abs(x * 13 + y * 7 + dx * 15 + dy * 10)
      if (park || seed % 7 === 0) {
        lot += slab(x + dx, y + dy, .28, .29, 5, 'park', 5)
        continue
      }
      const feature = (x === 0 && y === -1 || x === -1 && y === 1 || x === 2 && y === 1) && dx === dy && dx < 0
      const height = feature ? 59 : 10 + seed * 17 % 36
      const color = feature ? 'blue' : seed % 3 ? 'white' : 'ice'
      buildings++
      lot += slab(x + dx, y + dy, .29, .32, height, color, 5)
      if (height > 30) lot += slab(x + dx, y + dy, .17, .2, 4, color, height + 5)
    }
    city += `<g data-lot="${x},${y}" data-buildings="${buildings}">${lot}</g>`
  }
}
const bridges = [-2, 1].map(x => slab(x, 0, .22, 1.15, 6, 'white')).join('')
export const cityMap = `
  <path id="grid" d="${grid}" stroke="#c1d5fb" fill="none"/>
  <path d="M-50 73L750 477" stroke="#92cdff" stroke-width="85"/>
  <path d="M-50 73L750 477" stroke="white" stroke-dasharray="14 12" fill="none"/>
  <g id="blocks" stroke="#759be1" stroke-width=".65" stroke-linejoin="round">${city}${bridges}</g>
`
