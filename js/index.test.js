/* eslint-disable */
const test = require('blue-tape')
const td = require('testdouble')
require = require('@std/esm')(module, true)
/* eslint-enable */
const { selectionSortFactory } = require('./selection-sort/index.js')
const { gridDisplay } = require('./grid-display/index.js')

// Config
const config = {
  FPS: 10,
  MAX_SECONDS_TRANSITION_INTERVAL: 2,
  COLS: 3,
  ROWS: 3,
  SHOW_WORKING: true,
  LOOP: true,
  RELOAD_INTERVAL: 2000,
  CONSTANT_TRANSITION_SPEED: false
}
// The fake grid-display
// https://goo.gl/a8bG6X
const fakeDisplay = td.function()
td.when(
  fakeDisplay()
)
  .thenReturn(
    td.object(gridDisplay())
  )
const selectionSort = selectionSortFactory(config, fakeDisplay)

// ----------------------------------------------
// TEST
// ----------------------------------------------
test('makeArrayToSort returns an array', (t) => {
  t.plan(1)
  t.assert(Array.isArray(selectionSort.makeArrayToSort()))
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
  selectionSort.findMinIndex(a, 1)
    .then((result) => {
      t.assert(result === 1)
    })
  selectionSort.findMinIndex(a, 0)
    .then((result) => {
      t.assert(result === 1)
    })
  selectionSort.findMinIndex(a, 2)
    .then((result) => {
      t.assert(result === 2)
    })
})

// ----------------------------------------------
// TEST
// ----------------------------------------------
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
    selectionSort.swapArrayElements(a, 0, 3),
    testReturnArray
  )
})

// ----------------------------------------------
// TEST
// ----------------------------------------------
test('allAlgorithmsHaveFinished returns true when there is only one algorithm on view', (t) => {
  t.plan(1)
  selectionSort.config.FINISH_COUNTER = {
    ALGORITHMS: [selectionSort],
    COUNT: 0
  }
  t.assert(selectionSort.allAlgorithmsHaveFinished())
})

// ----------------------------------------------
// TEST
// ----------------------------------------------
test('allAlgorithmsHaveFinished returns true when there is more than one algorithm on view and all have finished', (t) => {
  t.plan(1)
  selectionSort.config.FINISH_COUNTER = {
    ALGORITHMS: [selectionSort, {}],
    COUNT: 1
  }
  t.assert(selectionSort.allAlgorithmsHaveFinished())
})

// ----------------------------------------------
// TEST
// ----------------------------------------------
test('allAlgorithmsHaveFinished returns false when there is more than one algorithm on view and not all have finished', (t) => {
  t.plan(1)
  selectionSort.config.FINISH_COUNTER = {
    ALGORITHMS: [selectionSort, {}],
    COUNT: 0
  }
  t.assert(!selectionSort.allAlgorithmsHaveFinished())
})
