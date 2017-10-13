const test = require('blue-tape') // eslint-disable-line node/no-unpublished-require
const td = require('testdouble') // eslint-disable-line node/no-unpublished-require
require = require('@std/esm')(module, true) // eslint-disable-line no-global-assign
const code = require('./index.js')

const config = {
  FPS: 20,
  MAX_SECONDS_TRANSITION_INTERVAL: 1,
  COLS: 10,
  ROWS: 10,
  SHOW_WORKING: true,
  LOOP: true,
  CONSTANT_TRANSITION_SPEED: false
}
// https://goo.gl/a8bG6X
const realDisplay = require('algorithms-display')
const fakeDisplay = td.function()
td.when(
  fakeDisplay(td.matchers.anything())
)
  .thenReturn(
    td.object(realDisplay.Display(config))
  )
// ----------------------------------------------
// TEST
// ----------------------------------------------
test('getClick returns milliseconds', (t) => {
  t.plan(1)
  t.assert(code.selectionSort(config, fakeDisplay).getClick(10) === 100)
})

// ----------------------------------------------
// TEST
// ----------------------------------------------
test('makeArrayToSort returns an array', (t) => {
  t.plan(1)
  t.assert(Array.isArray(code.selectionSort(config, fakeDisplay).makeArrayToSort()))
})

// ----------------------------------------------
// TEST
// ----------------------------------------------
test('minElementIndex returns the index of the smallest value of the remaining part of the array', (t) => {
  t.plan(3)
  const a = [
    {
      value: 9,
      id: '_9'
    },
    {
      value: 1,
      id: '_1'
    },
    {
      value: 2,
      id: '_2'
    },
    {
      value: 3,
      id: '_3'
    }
  ]
  code.selectionSort(config, fakeDisplay).findMinIndex(a, 1)
    .then((result) => {
      t.assert(result === 1)
    })
  code.selectionSort(config, fakeDisplay).findMinIndex(a, 0)
    .then((result) => {
      t.assert(result === 1)
    })
  code.selectionSort(config, fakeDisplay).findMinIndex(a, 2)
    .then((result) => {
      t.assert(result === 2)
    })
})

test('swapElements returns an array with the values swapped', (t) => {
  t.plan(1)
  const a = [
    {
      value: 3,
      id: '_3'
    },
    {
      value: 1,
      id: '_1'
    },
    {
      value: 2,
      id: '_2'
    },
    {
      value: 0,
      id: '_0'
    }
  ]
  const testReturnArray = [
    {
      value: 0,
      id: '_3'
    },
    {
      value: 1,
      id: '_1'
    },
    {
      value: 2,
      id: '_2'
    },
    {
      value: 3,
      id: '_0'
    }
  ]
  t.deepEquals(
    code.selectionSort(config, fakeDisplay).swapArrayElements(a, 0, 3),
    testReturnArray
  )
})
