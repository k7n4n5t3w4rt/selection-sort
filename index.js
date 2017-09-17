// @flow
'use strict'
/* eslint-env browser */

// const _ = require('lodash')

const FPS = 1
const NUM_ITEMS = 10
// const ROWS = 10
// const COLS = 10
// const CELL_WIDTH = 20
// const CELL_HEIGHT = 20
// const GUTTER = 2

function main() /* :void */ { // eslint-disable-line no-unused-vars
  const arrayToSort = makeArrayToSort()
  makeArrayGrid(arrayToSort)
  const fpsInterval = 1000 / FPS
  const i = 0
  const now = window.performance.now()
  const then = now
  // console.log('[1] fpsInterval = ' + fpsInterval)
  // console.log('[1] then = ' + then)
  // console.log('[1] now = ' + now)
  animate(
    arrayToSort,
    i,
    fpsInterval,
    then,
    now
  )
}

function animate(
  arrayToSort /* :Array<Object> */,
  i /* :number */,
  fpsInterval /* :number */,
  then /* :number */,
  now /* :number */
) /* :void */ {
  // console.log('[2] now = ' + now)
  // console.log('[2] then = ' + then)
  // if enough time has elapsed, draw the next frame
  const elapsed = now - then
  const currentCell = document.getElementById('_' + i)
  if(!currentCell){
    throw new Error("Element _" + i + " does not exist.")
  }
  currentCell.className = 'active'
  if(i<arrayToSort.length) {
    if (elapsed >= fpsInterval) {

      console.log('[animate]: ' + i,arrayToSort[i])
      // console.log(currentCell)

      // Get ready for next frame by setting then=now
      then = now
      selectionSort(arrayToSort,i)
      ++i
      currentCell.className = 'ordered'
    }
  }
  // request another frame
  if(i < arrayToSort.length)
  requestAnimationFrame((now) => {
    // console.log('[3] now = ' + now)
    // console.log('[3] then = ' + then)
    animate(
      arrayToSort,
      i,
      fpsInterval,
      then,
      now
    )
  })
}

function selectionSort(
  arrayToSort/* :Array<Object> */,
  i /* :number */
) /* :void|boolean */ {
  if(i >=arrayToSort.length) {
    return false
  }
  console.log('[selectionSort] i = ' + i)
  const minIndex = minElementIndex(arrayToSort,i)
  console.log('[selectionSort] minIndex = ' + minIndex)
  swapCellValues(
    i,
    minIndex,
    arrayToSort[i].value,
    arrayToSort[minIndex].value
  )
  swapElements(arrayToSort,i,minIndex)
}

function makeArrayToSort() /* :Array<Object> */ {
  const arrayToSort = []
  let randomNumber = 0
  for(let i = 0; i < NUM_ITEMS; i++){
    randomNumber = _.random(100)
    arrayToSort.push({
      value: randomNumber,
      id: '_' + i.toString()
    })
  }
  // console.log("The array:", arrayToSort)
  return arrayToSort
}

function makeArrayGrid(
  arrayToSort /* :Array<object> */
) {
  // Make the basic grid container
  const grid = document.createElement('ul')
  // $FlowFixMe
  document.body.appendChild(grid)
  arrayToSort.forEach((element) => {
    // const randomNumberText = document.createTextNode(element.value)
    // console.log('making cell ' + element.value)
    const listItem = document.createElement('li')
    listItem.id = element.id
    grid
      .appendChild(
        listItem
      )
      .textContent = element.value
  })
}

function swapElements(
  arrayToSort,
  currentIndex,
  minIndex
) {

  const tmp = arrayToSort[currentIndex].value
  arrayToSort[currentIndex].value = arrayToSort[minIndex].value
  arrayToSort[minIndex].value = tmp

  return arrayToSort
}

function swapCellValues(
  currentIndex,
  minIndex,
  currentCellValue,
  minCellValue
) {
  console.log('Getting current cell ' + '_' + currentIndex)
  const currentCell = document.getElementById( '_' + currentIndex)
  console.log('Getting min cell ' + '_' + minIndex)
  const minCell = document.getElementById('_' + minIndex)
  if(minCell &&
    currentCell){
    minCell.className = 'min'
    currentCell.textContent = minCellValue
    minCell.textContent = currentCellValue
  }
}

function minElementIndex(
  arrayToSort /* :Array<number> */,
  i /* :number */
) /* :number */ {
  let minValue = arrayToSort[i].value
  let minIndex = i
  for( ++i; i < arrayToSort.length; i++) {
    if ( arrayToSort[i].value < minValue) {
      minValue = arrayToSort[i].value
      minIndex = i
    }
  }
  return minIndex
}

module.exports = {
  makeArrayToSort
}
