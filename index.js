// @flow
'use strict'
/* eslint-env browser */
// const _ = require('lodash')

const FPS = 1
const NUM_ITEMS = 100
const COLLS = 10
const CELL_WIDTH = 20
const CELL_HEIGHT = 20
const GUTTER = 2

function main() /* :void */ { // eslint-disable-line no-unused-vars
  // The input
  const arrayToSort = makeArrayToSort()
  // The display
  displayGrid(
    arrayToSort,
    COLLS,
    CELL_WIDTH,
    CELL_HEIGHT,
    GUTTER
  )
  // The animation
  const i = 0
  displaySetNextCellActive(i)
  const animationInterval = getAnimationInterval(FPS)
  const now = window.performance.now()
  const then = now
  animate(
    arrayToSort,
    i,
    animationInterval,
    then,
    now
  )
}

function getMatrix (arrayToSort, colls) {
  return arrayToSort.reduce((grid, currentValue, currentIndex) => {
    const lastIndex = grid.length - 1
    grid[lastIndex].push(currentValue)
    if(
      !((currentIndex + 1) % colls)
    ){
      grid.push([])
    }
    return grid
  },[[]])
}

function getMatrixXYValues (matrix, cellWidth, cellHeight, gutter) {
  return matrix.map((row, currentIndex) => {
    const y = currentIndex * cellHeight
    return row.map((cell, currentIndex) => {
      const x = currentIndex * cellWidth + currentIndex * gutter
      cell.y = y
      cell.x = x
      return cell
    })
  })
  // body
}

function displayGrid(
  arrayToSort /* :Array<object> */,
  colls /* :number */,
  cellWidth /* :number */,
  cellHeight /* :number */,
  gutter /* :number */
) /* :void */ {
  const matrix = getMatrix(arrayToSort,colls)
  const matrixXY = getMatrixXYValues(matrix, cellWidth, cellHeight, gutter)
  console.log(matrixXY)
  // Make the basic grid container
  const grid = document.createElement('ul')
  // $FlowFixMe
  document.body.appendChild(grid)
  matrixXY.forEach((row) => {
    row.forEach((cell) => {
      // const randomNumberText = document.createTextNode(element.value)
      // console.log('making cell ' + element.value)
      const listItem = document.createElement('li')
      listItem.id = cell.id
      const cellElement = grid
        .appendChild(
          listItem
        )
      cellElement.textContent = cell.value
      cellElement.style.top = cell.y
      cellElement.style.left = cell.x
    })
  })
}

function getAnimationInterval (
  fps /* :number */
) /* :number */ {
  return 1000 / fps
}

function animate (
  arrayToSort /* :Array<Object> */,
  i /* :number */,
  animationInterval /* :number */,
  then /* :number */,
  now /* :number */
) /* :void|null */ {
  if (
    i < arrayToSort.length &&
    (now - then) >= animationInterval
  ) {
    selectionSort(arrayToSort,i)
    displaySetCurrentCellOrdered (i)
    ++i
    if (
      now < 20000 && // REMOVE THIS TEMPORARY BRAKE
      i >= arrayToSort.length
    ) {
      return null
    } else {
      displaySetNextCellActive(i)
      // Get ready for next frame by setting then=now
      then = now
    }
  }
  // request another frame
  requestAnimationFrame((now) => {
    animate(
      arrayToSort,
      i,
      animationInterval,
      then,
      now
    )
  })
}

function displaySetCurrentCellOrdered (i) {
  const currentCell = document.getElementById('_' + i)
  if(!currentCell){
    throw new Error("Element _" + i + " does not exist.")
  }
  currentCell.className = 'ordered'
}

function displaySetNextCellActive (i) {
  console.log("dispalyCurrentCellActive()");
  const currentCell = document.getElementById('_' + i)
  if(!currentCell){
    throw new Error("Element _" + i + " does not exist.")
  }
  currentCell.className = 'active'
}

function selectionSort(
  arrayToSort/* :Array<Object> */,
  i /* :number */
) /* :void|null */ {
  if(i >=arrayToSort.length) {
    return null
  }
  const minIndex = minElementIndex(arrayToSort,i)
  displaySwapCellValues(
    i,
    minIndex,
    arrayToSort[i].value,
    arrayToSort[minIndex].value
  )
  swapElementValues(arrayToSort,i,minIndex)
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

function swapElementValues(
  arrayToSort,
  currentIndex,
  minIndex
) {

  const tmp = arrayToSort[currentIndex].value
  arrayToSort[currentIndex].value = arrayToSort[minIndex].value
  arrayToSort[minIndex].value = tmp

  return arrayToSort
}

function displaySwapCellValues(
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
  makeArrayToSort,
  getAnimationInterval,
  minElementIndex,
  swapElementValues
}
