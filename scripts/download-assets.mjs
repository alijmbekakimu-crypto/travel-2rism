// Скачивает картинки и иконки из макета Figma в public/images
// Запуск:  node scripts/download-assets.mjs
// Ссылки временные (около 7 дней). Если истекли — попроси обновить.
import { mkdir, writeFile } from 'node:fs/promises'

const BASE = 'https://www.figma.com/api/mcp/asset/dcfdac1d-3d0b-4e65-aa9a-dd4e42334063'

const files = {
  'hero-bg.png': 'cd2c4.png',
  'avatar.png': '366ad.png',
  'dest-1.png': 'bfecc.png',
  'dest-2.png': 'a6ad6.png',
  'dest-3.png': '2feb9.png',
  'dest-4.png': '3031a.png',
  'dest-5.png': '1cddb.png',
  'dest-6.png': 'a9fc8.png',
  'hotel-1.png': 'ef18a.png',
  'hotel-2.png': 'a1f34.png',
  'hotel-3.png': 'cb590.png',
  'hotel-4.png': 'e2158.png',
  'tip-1.png': 'd7ad9.png',
  'tip-2.png': '1cf4a.png',
  'activity-1.png': 'b8387.png',
  'activity-2.png': '6a782.png',
  'activity-3.png': '77c11.png',
  'activity-4.png': '3011b.png',
  'about.png': '4e2e4.png',
  'logo-light.svg': 'c7c01.svg',
  'logo-dark.svg': '925c0.svg',
  'send-plane.svg': '3099c.svg',
  'global.svg': '39c3a.svg',
  'pin-search.svg': 'ef14d.svg',
  'divider.svg': 'd89c3.svg',
  'riding.svg': '2f88f.svg',
  'calendar-event.svg': '9fc5c.svg',
  'user-group.svg': '9bc22.svg',
  'search.svg': 'aba55.svg',
  'arrow-right.svg': 'b5dc7.svg',
  'pin-1.svg': '8c85f.svg',
  'pin-2.svg': 'df7bb.svg',
  'star-fill-1.svg': 'e1138.svg',
  'star-fill-2.svg': '538b6.svg',
  'star-line.svg': '5be8a.svg',
  'calendar.svg': '09c3c.svg',
  'user.svg': '36ae3.svg',
  'chat.svg': 'dc344.svg',
  'facebook.svg': 'ce14e.svg',
  'twitter.svg': 'ba65b.svg',
  'instagram.svg': '1e6c9.svg',
  'mail.svg': 'cfabc.svg',
  'arrow-right-fill.svg': '43685.svg',
}

await mkdir('public/images', { recursive: true })

let ok = 0
const failed = []
for (const [name, remote] of Object.entries(files)) {
  let done = false
  for (let attempt = 1; attempt <= 3 && !done; attempt++) {
    try {
      const res = await fetch(`${BASE}/${remote}`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      await writeFile(`public/images/${name}`, Buffer.from(await res.arrayBuffer()))
      done = true
      ok++
      console.log('✓', name)
    } catch (e) {
      if (attempt === 3) { failed.push(name); console.log('✗', name, e.message) }
    }
  }
}
console.log(`\nГотово: ${ok}/${Object.keys(files).length}`)
if (failed.length) console.log('Не скачались:', failed.join(', '))
