// @flow
'use strict'
/* eslint-env browser */

export function displayGrid(
  arrayToSort /* :Array<Object> */,
  colls /* :number */,
  rows /* :number */
) /* :void */ {
  const selectionSort = document.getElementById('selection-sort') || document.body
  const cellWidth = Math.ceil(selectionSort.clientWidth / colls)
  const cellHeight = Math.ceil(selectionSort.clientHeight / rows)
  const matrix = getMatrix(arrayToSort,colls)
  const matrixXY = getMatrixXYValues(matrix, cellWidth, cellHeight)
  console.log(matrixXY)
  // Make the basic grid container
  const grid = document.createElement('ul')
  selectionSort.appendChild(grid)
  matrixXY.forEach((row) => {
    row.forEach((cell) => {
      const listItem = document.createElement('li')
      listItem.id = cell.id
      const cellElement = grid
        .appendChild(
          listItem
        )
      cellElement.style.background = `rgba(0,0,0,${cell.value / 100})`
      cellElement.style.width = cellWidth.toString()
      cellElement.style.height = cellHeight.toString()
      cellElement.style.top = cell.y
      cellElement.style.left = cell.x
    })
  })
}

export function setCurrentCellDisplayToActive(
  i /* :number */
) /* :void */ {
  window.requestAnimationFrame(() => {
    setCellDisplay(i,'add','active')
  })
}

export function clearActiveCellsDisplay(
  i /* :number */,
  minIndex /* :number */
) /* :void */ {
  window.requestAnimationFrame(() => {
    setCellDisplay(i,'remove','active')
    setCellDisplay(minIndex,'remove','active-min')
    setCellDisplay(minIndex,'remove','active')
    setCellDisplay(i,'remove','active-min')
  })
}

export function swapActiveCellsDisplay(
  i /* :number */,
  minIndex /* :number */
) /* :void */ {
  window.requestAnimationFrame(() => {
    setCellDisplay(i,'remove','active')
    setCellDisplay(minIndex,'remove','active-min')
    setCellDisplay(minIndex,'add','active')
    setCellDisplay(i,'add','active-min')
  })
}

export function setNewCellOpacity(
  movingCell/* :Object */,
  newValue/* :number */
) /* :Object */ {
  // movingCell.style.opacity = newValue / 100
  movingCell.style.background = `rgba(0,0,0,${newValue / 100})`
  return movingCell
}

export function getMatrix (arrayToSort, colls) {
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

export function getMatrixXYValues (matrix, cellWidth, cellHeight) {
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

export function getAnimationInterval (
  fps /* :number */
) /* :number */ {
  return 1 / fps
}

export function getClick (
  fps /* :number */
) /* :number */ {
  return 1000 / fps
}

export function setCellDisplay (
  i/* :number */,
  action/* :string */,
  className/* :string */
) /* :void */ {
  const currentCell = document.getElementById('_' + i)
  if(!currentCell){
    throw new Error("Element _" + i + " does not exist.")
  }
  if(action === 'add') {
    currentCell.classList.add(className)
  } else if (action === 'remove') {
    currentCell.classList.remove(className)
  }
}

export function random(max) {
  const min = 0
  max = Math.floor(max)
  return Math.floor(Math.random() * (max - min)) + min
}

export function swapCells (
  arrayToSort/* :Array<Object> */,
  i/* :number */,
  minIndex/* :number */
) /* :Promise<Array<Object>> */ {
  const iCellData = arrayToSort[i]
  const minCellData = arrayToSort[minIndex]
  const iCell = document.getElementById( iCellData.id) || {}
  const minCell = document.getElementById(minCellData.id) || {}
  const transitionSpeed = getTransitionSpeed(
    iCellData.x/* :number */,
    iCellData.y/* :number */,
    minCellData.x/* :number */,
    minCellData.y/* :number */
  )
  return Promise.all(
    [
      moveCell(iCell, minCellData.x, minCellData.y,transitionSpeed)
        .then(iCell => {
          moveCellBackQuickly(iCell, iCellData.x, iCellData.y)
          setNewCellOpacity(iCell, minCellData.value)
      }),
      moveCell(minCell, iCellData.x, iCellData.y,transitionSpeed)
        .then(minCell => {
          moveCellBackQuickly(minCell, minCellData.x, minCellData.y)
          setNewCellOpacity(minCell, iCellData.value)
      }),
    ]
  )
  .then(() => arrayToSort)
}

export function moveCell(
  movingCell/* :Object */,
  newX/* :number */,
  newY/* :number */,
  transitionSpeed/* :number */
) /* :Object */ {
  if(!movingCell.id){
    throw new Error('movingCell() called without an element to move')
  }
  return new Promise((resolve) => {
    movingCell.addEventListener('transitionend', function(e) { // eslint-disable-line no-unused-vars
      // console.log(`This is the transitionend event for cell ${movingCell.id} firing for the end of the ${e.propertyName} move`)
      movingCell.removeEventListener(
        'transitionend',
        resolve
      )
      return resolve(movingCell)
    }, false)
    requestAnimationFrame(() => {
      //console.log(`moving cell ${movingCell.id} to ${Math.ceil(newY/(window.innerHeight/ROWS)) + 1},${Math.ceil(newX/(window.innerWidth/COLLS)) + 1}`)
      console.log("transitionSpeed: ", transitionSpeed)
      movingCell.style.transition = `left ${transitionSpeed}s linear, top ${transitionSpeed}s linear`
      movingCell.style.top = `${newY}px`
      movingCell.style.left = `${newX}px`
    })
  })
}

export function getTransitionSpeed (
  currentX/* :number */,
  currentY/* :number */,
  newX/* :number */,
  newY/* :number */
) /* :number */ {
  // Constants
  const colls = window.algorithmsConfig.COLLS
  const rows = window.algorithmsConfig.ROWS
  const selectionSort = document.getElementById('selection-sort') || document.body
  const cellWidth = Math.ceil(selectionSort.clientWidth / colls)
  const cellHeight = Math.ceil(selectionSort.clientHeight / rows)
  const x = newX - currentX
  const y = newY - currentY
  const distance = Math.sqrt(Math.pow(x,2)+Math.pow(y,2))
  const maxX = colls*cellWidth
  const maxY = rows*cellHeight
  const maxDistance = Math.sqrt(Math.pow(maxX,2)+Math.pow(maxY,2))
  const distanceFraction = distance / maxDistance
  console.log(window.algorithmsConfig.ANIMATION_INTERVAL * distanceFraction)
  return window.algorithmsConfig.ANIMATION_INTERVAL * distanceFraction
}

export function moveCellBackQuickly (
  movingCell/* :Object */,
  oldX/* :number */,
  oldY/* :number */
) /* :Object */ { movingCell.style.transition = ''
  movingCell.style.top = oldY + 'px'
  movingCell.style.left = oldX + 'px'
  return movingCell
}
