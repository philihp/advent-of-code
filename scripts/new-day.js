import fs from 'fs'
import { pipe, map, forEach, replace } from 'ramda'

const [year = `${new Date().getFullYear()}`, day = `${new Date().getDate()}`] = process.argv.slice(2)
const dayDir = `day${day.padStart(2, '0')}`
const target = `src/${year}/${dayDir}`

const fillTemplate = pipe(
  //
  replace(/YYYY/g, year),
  replace(/dayNN/g, dayDir)
)

const writeIfMissing = (name) =>
  fs.existsSync(`${target}/${name}`)
    ? console.log(`skip ${target}/${name}`)
    : fs.writeFileSync(`${target}/${name}`, fillTemplate(fs.readFileSync(`template/${name}`, 'utf8')))

fs.mkdirSync(target, { recursive: true })
pipe(
  //
  fs.readdirSync,
  forEach(writeIfMissing),
  map((name) => `${target}/${name}`),
  console.log
)('template')
