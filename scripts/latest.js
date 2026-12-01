import fs from 'fs'
import { spawnSync } from 'child_process'
import { pipe, filter, test, sortBy, identity, last, forEach, isEmpty } from 'ramda'

const newest = (pattern) => (dir) =>
  pipe(
    //
    fs.readdirSync,
    filter(test(pattern)),
    sortBy(identity),
    last,
    (name) => `${dir}/${name}`
  )(dir)

const day = pipe(
  //
  newest(/^\d{4}$/),
  newest(/^day\d{2}$/)
)('.')

const readData = (file) => fs.readFileSync(file, 'utf8').trimEnd()

const inputs = ['input1.txt', 'input2.txt']

const ensureInputs = forEach((file) => fs.existsSync(`${day}/${file}`) || fs.writeFileSync(`${day}/${file}`, ''))

const solve = async () => {
  ensureInputs(inputs)
  const { part1, part2 } = await import(`../${day}/solution.js`)
  const [name, fn] = part2 ? ['part2', part2] : ['part1', part1]
  const filled = filter((file) => readData(`${day}/${file}`) !== '', inputs)
  isEmpty(filled)
    ? console.log(`paste the example into ${day}/input1.txt and your puzzle input into ${day}/input2.txt`)
    : forEach((file) => console.log(`${day} ${name} ${file}:`, fn(readData(`${day}/${file}`))), filled)
}

const runTests = (flags) =>
  process.exit(spawnSync(process.execPath, [...flags, '--test', `${day}/*.test.js`], { stdio: 'inherit' }).status ?? 1)

const mode = process.argv[2] ?? 'run'
mode === 'run' ? await solve() : runTests(mode === 'test:watch' ? ['--watch'] : [])
