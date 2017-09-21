// @flow
'use strict'
/* eslint-env browser */
// const _ = require('lodash')

const FPS = 1
const COLLS = 10
const ROWS = 10

function main() /* :void */ { // eslint-disable-line no-unused-vars
  // The input
  const arrayToSort = makeArrayToSort(COLLS, ROWS)
  // The display
  displayGrid(
    arrayToSort,
    COLLS,
    ROWS
  )
  // The animation
  const i = 0
  // displaySetNextCellActive(i)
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

function getMatrixXYValues (matrix, cellWidth, cellHeight) {
  return matrix.map((row, currentIndex) => {
    const y = currentIndex * cellHeight
    return row.map((cell, currentIndex) => {
      const x = currentIndex * cellWidth
      cell.y = y
      cell.x = x
      return cell
    })
  })
}

function displayGrid(
  arrayToSort /* :Array<object> */,
  colls /* :number */,
  rows /* :number */
) /* :void */ {
  const cellWidth = Math.ceil(window.innerWidth / colls)
  const cellHeight = Math.ceil(window.innerHeight / rows)
  const matrix = getMatrix(arrayToSort,colls)
  const matrixXY = getMatrixXYValues(matrix, cellWidth, cellHeight)
  console.log(matrixXY)
  // Make the basic grid container
  const grid = document.createElement('ul')
  // $FlowFixMe
  document.body.appendChild(grid)
  matrixXY.forEach((row) => {
    row.forEach((cell) => {
      const listItem = document.createElement('li')
      listItem.id = cell.id
      const cellElement = grid
        .appendChild(
          listItem
        )
      cellElement.style.opacity = cell.value / 100
      cellElement.style.width = cellWidth
      cellElement.style.height = cellHeight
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
    arrayToSort = selectionSort(arrayToSort,i)
    // displaySetCurrentCellOrdered (i)
    ++i
    //  i >= 2 * COLLS ||
    if (
      i >= arrayToSort.length
    ) {
      return null
    } else {
      // displaySetNextCellActive(i)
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

function selectionSort(
  arrayToSort/* :Array<Object> */,
  i /* :number */
) /* :Array<Object> */ {
  if(i >=arrayToSort.length) {
    return null
  }
  const minIndex = minElementIndex(arrayToSort,i)
  displaySwapCells(arrayToSort[i], arrayToSort[minIndex])
  return swapElements(arrayToSort,i,minIndex)
}

function displaySwapCells (iCellData, minCellData) {
  const iCell = document.getElementById( iCellData.id)
  const minCell = document.getElementById(minCellData.id)
  //Move iCell to minCellData.x, minCellData.y
  console.log(`moving i cell ${iCell.id} to ${Math.ceil(minCellData.y/(window.innerHeight/ROWS)) + 1},${Math.ceil(minCellData.x/(window.innerWidth/COLLS)) + 1}`)
  iCell.addEventListener('transitionEnd', function(event) {
    //Give iCell the opacity of minCellData.value / 100
    console.log(`setting opacity of i cell ${iCell.id} to ${minCellData.value / 100}`)
    iCell.style.opacity = minCellData.value / 100
    //Move iCell to iCellData.x, iCellData.y
    iCell.style.top = iCellData.y
    iCell.style.left = iCellData.x
  }, false)
  iCell.style.transition = 'translate 1s'
  iCell.style.transform = `translate(${minCellData.x},${minCellData.y})`
  //Move minCell to iCellData.x, iCellData.y
  console.log(`moving i cell ${minCell.id} to ${Math.ceil(iCellData.y/(window.innerHeight/ROWS)) + 1},${Math.ceil(iCellData.x/(window.innerWidth/COLLS)) + 1}`)
  // https://developer.mozilla.org/en-US/docs/Web/CSS/transition
  minCell.addEventListener('transitionEnd', function(event) {
    //Give minCell the opacity of iCellData.value / 100
    console.log(`setting opacity of min cell ${minCell.id} to ${iCellData.value / 100}`)
    minCell.style.opacity = iCellData.value / 100
    //Move minCell to minCellData.x, minCellData.y
    minCell.style.top = minCellData.y
    minCell.style.left = minCellData.x
  }, false)
  minCell.style.transition = 'translate 1s'
  minCell.style.transform = `translate(${iCellData.x},${iCellData.y})`
}

function swapElements(
  arrayToSort,
  i,
  minIndex
) {
  const tmpValue = arrayToSort[i].value
  arrayToSort[i].value = arrayToSort[minIndex].value
  arrayToSort[minIndex].value = tmpValue
  return arrayToSort
}

function displaySetCurrentCellOrdered (i) {
  const currentCell = document.getElementById('_' + i)
  if(!currentCell){
    throw new Error("Element _" + i + " does not exist.")
  }
  currentCell.className = 'ordered'
}

function displaySetNextCellActive (i) {
  const currentCell = document.getElementById('_' + i)
  if(!currentCell){
    throw new Error("Element _" + i + " does not exist.")
  }
  currentCell.className = 'active'
}

function makeArrayToSort(colls, rows) /* :Array<Object> */ {
  const numItems = colls * rows
  const arrayToSort = []
  let randomNumber = 0
  for(let i = 0; i < numItems; i++){ randomNumber = _.random(100)
    arrayToSort.push({
      value: randomNumber,
      id: '_' + i.toString()
    })
  }
  // console.log("The array:", arrayToSort)
  return arrayToSort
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
  minElementIndex
}
