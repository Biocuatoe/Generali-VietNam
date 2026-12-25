// Soát thư mục site trước khi đưa lên mạng: đủ tệp, đúng chữ hoa chữ thường, không tệp hỏng, không lẫn thứ chỉ dùng khi làm.
//   node check.mjs
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const site = join(import.meta.dirname, 'site'), wrong = []
const walk = (dir, at = '') => readdirSync(dir).flatMap(n => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n), `${at}${n}/`) : [`${at}${n}`]))
const files = walk(site), has = new Set(files), read = f => readFileSync(join(site, f)), text = f => read(f).toString('utf8')

for (const f of ['index.html', 'LICENSES.txt', 'share.jpg', 'icon.png']) if (!has.has(f)) wrong.push(`thiếu ${f}`)
for (const [folder, least] of [['art/', 80], ['audio/', 16], ['assets/', 16]]) { const n = files.filter(f => f.startsWith(folder)).length; if (n < least) wrong.push(`${folder} chỉ có ${n} tệp, cần ít nhất ${least}`) }

// Một ảnh hay bản nhạc bị chép dở, hoặc chỉ còn là tệp trỏ của Git LFS, sẽ không mở đầu bằng dấu hiệu của loại tệp ấy.
const starts = { webp: b => b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP', png: b => b.readUInt32BE(0) === 0x89504e47, jpg: b => b.readUInt16BE(0) === 0xffd8, mp3: b => b.toString('latin1', 0, 3) === 'ID3' || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0), woff2: b => b.toString('latin1', 0, 4) === 'wOF2' }
for (const f of files) { const ok = starts[f.split('.').at(-1)]; if (ok && (statSync(join(site, f)).size < 200 || !ok(read(f)))) wrong.push(`${f} hỏng`) }

const page = text('index.html'), code = files.filter(f => /\.(js|css|html)$/.test(f))
for (const [, f] of page.matchAll(/(?:src|href)="\.\/([^"]+)"/g)) if (!has.has(f)) wrong.push(`index.html gọi ${f} nhưng không có tệp ấy`)
for (const f of files.filter(f => f.endsWith('.css'))) for (const [, n] of text(f).matchAll(/url\((?:\.\/)?([\w.-]+\.woff2)\)/g)) if (!has.has(`assets/${n}`)) wrong.push(`${f} gọi ${n} nhưng không có tệp ấy`)
for (const f of code) for (const [what, sign] of [['địa chỉ trên máy riêng', /localhost|127\.0\.0\.1/], ['bản đồ mã nguồn', /sourceMappingURL/], ['đường dẫn trên máy', /[A-Z]:[\\/](?:Users|Generali)/], ['cửa dành cho kiểm thử', /window\.game\s*=/]]) if (sign.test(text(f))) wrong.push(`${f} còn ${what}`)
if (files.some(f => f.endsWith('.map'))) wrong.push('còn tệp .map')
if (!/<meta name="robots" content="noindex">/.test(page)) wrong.push('mất thẻ noindex')

// Địa chỉ ghi trong trang phải là địa chỉ của chính kho này.
const address = page.match(/<link rel="canonical" href="([^"]+)">/)?.[1], [owner, name] = (process.env.GITHUB_REPOSITORY ?? '').split('/')
if (!address) wrong.push('index.html chưa có địa chỉ công khai')
else if (name && address !== `https://${owner.toLowerCase()}.github.io/${name}/`) wrong.push(`trang ghi ${address}, còn kho này sẽ ở https://${owner.toLowerCase()}.github.io/${name}/`)

console.log(wrong.length ? `Chưa đưa lên được:\n- ${wrong.join('\n- ')}` : `Đủ ${files.length} tệp, địa chỉ ${address}`)
process.exit(wrong.length ? 1 : 0)
