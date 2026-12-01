import fs from 'fs'
import { pipe, map, split, sum } from 'ramda'

const readData = (file) => fs.readFileSync(file, 'utf8')
const atoi = (s) => Number.parseInt(s, 10)

pipe(
  //
  readData,
  split('\n'),
  map(atoi),
  sum,
  console.log
)('src/YYYY/dayNN/input1.txt')
