// @flow
'use strict'
/* eslint-env browser */

import {
  Display
  // $FlowFixMe (Required module not found)
} from '/node_modules/algorithms-display/index.js'

// The display
const selectionSortD = new Display('selection-sort')

window.algorithmsConfig = window.algorithmsConfig || {} // eslint-disable-line no-unused-vars
window.algorithmsConfig.FPS = window.algorithmsConfig.FPS || .5
window.algorithmsConfig.COLLS = window.algorithmsConfig.COLLS || 5
window.algorithmsConfig.ROWS = window.algorithmsConfig.ROWS || 5
window.algorithmsConfig.ANIMATION_INTERVAL = selectionSortD.getAnimationInterval(window.algorithmsConfig.FPS)
window.algorithmsConfig.CLICK = selectionSortD.getClick(window.algorithmsConfig.FPS)

export function selectionSort() /* :void */ {
  // The input
  const arrayToSort = makeArrayToSort(window.algorithmsConfig.COLLS, window.algorithmsConfig.ROWS)
  // The display
  selectionSortD.displayGrid(
    arrayToSort,
    window.algorithmsConfig.COLLS,
    window.algorithmsConfig.ROWS
  )
  loop(arrayToSort, 0)
}

export function loop(
  arrayToSort/* :Array<Object> */,
  i /* :number */
) /* :null|void */ {
  if(i >=arrayToSort.length) {
    if(window.algorithmsConfig.LOOP) {
      setPageReload(--i)
    }
    return null
  }
  selectionSortD.setCurrentCellDisplayToActive(i)
  findMinIndex(arrayToSort,i)
    .then(minIndex => {
      // If this one is already in the right position
      // jump to the next cell and return out
      if(minIndex === i){
        skipToNextLoop(arrayToSort,i,minIndex)
        return null
      }
      swapAndLoopAgain(arrayToSort,i,minIndex)
    }
  )
}

export function skipToNextLoop (
  arrayToSort /* :Array<Object> */,
  i /* :number */,
  minIndex /* :number */
) /* :void */ {
  selectionSortD.setCurrentCellDisplayToActive(i)
  window.setTimeout(() => {
    selectionSortD.clearActiveCellsDisplay(i, minIndex)
    loop(arrayToSort, ++i)
  }, window.algorithmsConfig.CLICK*1) // eslint-disable-line no-undef
}

export function swapAndLoopAgain(
  arrayToSort /* :Array<Object> */,
  i /* :number */,
  minIndex /* :number */
) /* :void */ {
  window.setTimeout(() => {
    selectionSortD.swapCells(arrayToSort, i, minIndex)
    .then(() => {
      selectionSortD.swapActiveCellsDisplay(i, minIndex)
      return swapArrayElements(arrayToSort,i,minIndex)
    })
    .then((arrayToSort) => {
      window.setTimeout(() => {
        selectionSortD.clearActiveCellsDisplay(i, minIndex)
        ++i
      }, window.algorithmsConfig.CLICK*1) // eslint-disable-line no-undef
      window.setTimeout(() => {
        loop(arrayToSort, i)
      }, window.algorithmsConfig.CLICK*2) // eslint-disable-line no-undef
    })
  }, window.algorithmsConfig.CLICK*1) // eslint-disable-line no-undef
}

export function findMinIndex(
  arrayToSort /* :Array<Object> */,
  j /* :number */
) /* :Promise<number> */ {
  let minValue = arrayToSort[j].value
  let minIndex = j
  return new Promise((resolve) => {
    const intervalID = window.setInterval(() => {
      selectionSortD.setCellDisplay(j,'remove','actively-looking')
      ++j
      if(j >= arrayToSort.length){
        window.clearInterval(intervalID)
        selectionSortD.setCellDisplay(minIndex,'remove','min')
        selectionSortD.setCellDisplay(minIndex,'remove','actively-looking')
        selectionSortD.setCellDisplay(minIndex,'add','active-min')
        return resolve(minIndex)
      }
      selectionSortD.setCellDisplay(j,'add','actively-looking')
      if ( arrayToSort[j].value < minValue) {
        selectionSortD.setCellDisplay(minIndex,'remove','min')
        minValue = arrayToSort[j].value
        minIndex = j
        selectionSortD.setCellDisplay(minIndex,'add','min')
      }
    },window.algorithmsConfig.CLICK*1) // eslint-disable-line no-undef
  })
}

export function swapArrayElements(
  arrayToSort/* :Array<Object>*/,
  i/* :number */,
  minIndex/* :number */
) {
  const tmpValue = arrayToSort[i].value
  arrayToSort[i].value = arrayToSort[minIndex].value
  arrayToSort[minIndex].value = tmpValue
  return arrayToSort
}

export function makeArrayToSort(
  colls/* :number */,
  rows/* :number */
) /* :Array<Object> */ {
  const numItems = colls * rows
  const arrayToSort = []
  let randomNumber = 0
  for(let i = 0; i < numItems; i++){ randomNumber = Math.random()
    arrayToSort.push({
      value: randomNumber,
      id: '_' + i.toString()
    })
  }
  // console.log("The array:", arrayToSort)
  return arrayToSort
}

export function setPageReload(
  lastAtiveElementIndex /* :number */
) /* :void */ {
  selectionSortD.setCellDisplay(lastAtiveElementIndex,'remove','active')
  window.setTimeout(
    () => {
      document.location.reload()
    },
    5000
  )
}
