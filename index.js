// @flow
'use strict'
/* eslint-env browser */

import {
  Display
  // $FlowFixMe (Required module not found)
} from '/node_modules/algorithms-display/index.js'

export function selectionSort(
  config/* :Object */ = {}
) /* :void */ {
  // Set the config with defaults if necessary
  config.CONTAINER_ID = config.CONTAINER_ID || 'NOT_SET'
  config.SHOW_WORKING = config.SHOW_WORKING || true
  config.FPS = config.FPS || 10
  config.CLICK = getClick(config.FPS)
  config.COLLS = config.COLLS || 5
  config.ROWS = config.ROWS || 5
  config.MAX_SECONDS_TRANSITION_INTERVAL = config.MAX_SECONDS_TRANSITION_INTERVAL || 1
  config.CONSTANT_TRANSITION_SPEED = config.CONSTANT_TRANSITION_SPEED || false

  // The display
  const selectionSortD = Display(config)

  // The input
  const a = makeArrayToSort(config.COLLS, config.ROWS)
  // The display
  selectionSortD.displayGrid(
    a,
    config.COLLS,
    config.ROWS
  )

  function loop(
    a/* :Array<Object> */,
    i /* :number */
  ) /* :null|void */ {
    if(i >=a.length) {
      if(config.LOOP) {
        setPageReload(--i)
      }
      return null
    }
    selectionSortD.setCurrentCellDisplayToActive(i)
    findMinIndex(a,i)
      .then(minIndex => {
        // If this one is already in the right position
        // jump to the next cell and return out
        if(minIndex === i){
          skipToNextLoop(a,i,minIndex)
          return null
        }
        swapAndLoopAgain(a,i,minIndex)
      }
    )
  }

  function skipToNextLoop (
    a /* :Array<Object> */,
    i /* :number */,
    minIndex /* :number */
  ) /* :void */ {
    selectionSortD.setCurrentCellDisplayToActive(i)
    window.setTimeout(() => {
      selectionSortD.clearActiveCellsDisplay(i, minIndex)
      loop(a, ++i)
    }, config.CLICK*1) // eslint-disable-line no-undef
  }

  function swapAndLoopAgain(
    a /* :Array<Object> */,
    i /* :number */,
    minIndex /* :number */
  ) /* :void */ {
    window.setTimeout(() => {
      selectionSortD.swapCells(a, i, minIndex)
      .then(() => {

        selectionSortD.swapActiveCellsDisplay(i, minIndex)
        return swapArrayElements(a,i,minIndex)
      })
      .then((a) => {
        window.setTimeout(() => {
          selectionSortD.clearActiveCellsDisplay(i, minIndex)
          ++i
        }, config.CLICK*1) // eslint-disable-line no-undef
        window.setTimeout(() => {
          loop(a, i)
        }, config.CLICK*2) // eslint-disable-line no-undef
      })
      .catch((e) => {
        console.error(e)
        throw new Error(e)
      })
    }, config.CLICK*1) // eslint-disable-line no-undef
  }

  function getClick (
    fps /* :number */
  ) /* :number */ {
    if(!config.SHOW_WORKING){
      return 0
    }
    return 1000 / fps
  }

  function findMinIndex (
    a /* :Array<Object> */,
    j /* :number */
  ) /* :Promise<number> */ {
    let minValue = a[j].value
    let minIndex = j
    return new Promise((resolve) => {
      const intervalID = window.setInterval(() => {
        selectionSortD.setCellDisplay(j,'remove','actively-looking')
        ++j
        if(j >= a.length){
          window.clearInterval(intervalID)
          selectionSortD.setCellDisplay(minIndex,'remove','min')
          selectionSortD.setCellDisplay(minIndex,'remove','actively-looking')
          selectionSortD.setCellDisplay(minIndex,'add','active-min')
          return resolve(minIndex)
        }
        selectionSortD.setCellDisplay(j,'add','actively-looking')
        if ( a[j].value < minValue) {
          selectionSortD.setCellDisplay(minIndex,'remove','min')
          minValue = a[j].value
          minIndex = j
          selectionSortD.setCellDisplay(minIndex,'add','min')
        }
      },config.CLICK*1) // eslint-disable-line no-undef
    })
  }

  function swapArrayElements(
    a/* :Array<Object>*/,
    i/* :number */,
    minIndex/* :number */
  ) {
    const tmpValue = a[i].value
    a[i].value = a[minIndex].value
    a[minIndex].value = tmpValue
    return a
  }

  function makeArrayToSort(
    colls/* :number */,
    rows/* :number */
  ) /* :Array<Object> */ {
    const numItems = colls * rows
    const a = []
    let randomNumber = 0
    for(let i = 0; i < numItems; i++){ randomNumber = Math.random()
      a.push({
        value: randomNumber,
        id: '_' + i.toString()
      })
    }
    //
    return a
  }

  function setPageReload(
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

  loop(a, 0)
}

