import { pipe, split, length } from 'ramda'

export const part1 = pipe(
  //
  split('\n'),
  length
)
