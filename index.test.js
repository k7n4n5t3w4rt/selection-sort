const test = require('tape') // eslint-disable-line node/no-unpublished-require
const index = require('./index.js')

test('the data input is an array',(t) => {
  t.plan(1)
  t.assert(Array.isArray(index.makeArrayToSort()))
})

test('generating the animation intterval returns milliseconds',(t) => {
  t.plan(1)
  t.assert(index.getAnimationInterval(25) === 40)
})

test('minElementIndex returns the index of the smallest value',(t) => {
  t.plan(3)
  const arrayToSort = [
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
    },
  ]
  t.assert(index.minElementIndex(arrayToSort,1) === 1)
  t.assert(index.minElementIndex(arrayToSort,0) === 1)
  t.assert(index.minElementIndex(arrayToSort,2) === 2)
})

test('swapElements returns an array with the values swapped',(t) => {
  t.plan(1)
  const arrayToSort = [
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
  t.deepEquals(index.swapElementValues(arrayToSort,0,3),testReturnArray)
})
