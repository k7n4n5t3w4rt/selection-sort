// @flow
'use strict'
/* eslint-env browser */

export function selectionSort (
  {
    CONTAINER_ID = 'NOT_SET',
    SHOW_WORKING = true,
    FPS = 10,
    COLS = 5,
    CLICK = 1,
    ROWS = 5,
    MAX_SECONDS_TRANSITION_INTERVAL = 2,
    CONSTANT_TRANSITION_SPEED = false
  }/* :Object */,
  Display/* :function */
) /* :Object */ {
  const config = {
    CONTAINER_ID,
    SHOW_WORKING,
    FPS,
    CLICK,
    COLS,
    ROWS,
    MAX_SECONDS_TRANSITION_INTERVAL,
    CONSTANT_TRANSITION_SPEED
  }
  config.CLICK = getClick(config.FPS)
  // The display
  const selectionSortD = Display(config)

  function loop (
    a/* :Array<Object> */,
    i /* :number */
  ) /* :null|void */ {
    if (i >= a.length) {
      if (config.LOOP) {
        setPageReload(--i)
      }
      return null
    }
    selectionSortD.setCurrentCellDisplayToActive(i)
    findMinIndex(a, i)
      .then(minIndex => {
        // If this one is already in the right position
        // jump to the next cell and return out
        if (minIndex === i) {
          skipToNextLoop(a, i, minIndex)
          return null
        }
        swapAndLoopAgain(a, i, minIndex)
      }
      )
  }

  function skipToNextLoop (
    a /* :Array<Object> */,
    i /* :number */,
    minIndex /* :number */
  ) /* :void */ {
    selectionSortD.setCurrentCellDisplayToActive(i)
    setTimeout(() => {
      selectionSortD.clearActiveCellsDisplay(i, minIndex)
      loop(a, ++i)
    }, config.CLICK * 1) // eslint-disable-line no-undef
  }

  function swapAndLoopAgain (
    a /* :Array<Object> */,
    i /* :number */,
    minIndex /* :number */
  ) /* :void */ {
    setTimeout(() => {
      selectionSortD.swapCells(a, i, minIndex)
        .then(() => {
          selectionSortD.swapActiveCellsDisplay(i, minIndex)
          return swapArrayElements(a, i, minIndex)
        })
        .then((a) => {
          setTimeout(() => {
            selectionSortD.clearActiveCellsDisplay(i, minIndex)
            ++i
          }, config.CLICK * 1) // eslint-disable-line no-undef
          setTimeout(() => {
            loop(a, i)
          }, config.CLICK * 2) // eslint-disable-line no-undef
        })
        .catch((e) => {
          console.error(e)
          throw new Error(e)
        })
    }, config.CLICK * 1) // eslint-disable-line no-undef
  }

  function getClick (
    fps /* :number */
  ) /* :number */ {
    if (!config.SHOW_WORKING) {
      return 0
    }
    return 1000 / fps
    // return 1000 / fps
  }

  function findMinIndex (
    a /* :Array<Object> */,
    j /* :number */
  ) /* :Promise<number> */ {
    let minValue = a[j].value
    let minIndex = j
    return new Promise((resolve) => {
      const intervalID = setInterval(() => {
        selectionSortD.setCellDisplay(j, 'remove', 'actively-looking')
        ++j
        if (j >= a.length) {
          clearInterval(intervalID)
          selectionSortD.setCellDisplay(minIndex, 'remove', 'min')
          selectionSortD.setCellDisplay(minIndex, 'remove', 'actively-looking')
          selectionSortD.setCellDisplay(minIndex, 'add', 'active-min')
          return resolve(minIndex)
        }
        selectionSortD.setCellDisplay(j, 'add', 'actively-looking')
        if (a[j].value < minValue) {
          selectionSortD.setCellDisplay(minIndex, 'remove', 'min')
          minValue = a[j].value
          minIndex = j
          selectionSortD.setCellDisplay(minIndex, 'add', 'min')
        }
      }, config.CLICK * 1) // eslint-disable-line no-undef
    })
  }

  function swapArrayElements (
    a/* :Array<Object> */,
    i/* :number */,
    minIndex/* :number */
  ) {
    const tmpValue = a[i].value
    a[i].value = a[minIndex].value
    a[minIndex].value = tmpValue
    return a
  }

  function makeArrayToSort (
    cols/* :number */,
    rows/* :number */
  ) /* :Array<Object> */ {
    const numItems = cols * rows
    const a = []
    let randomNumber = 0
    for (let i = 0; i < numItems; i++) {
      randomNumber = Math.random()
      a.push({
        value: randomNumber,
        id: '_' + i.toString()
      })
    }
    //
    return a
  }

  function setPageReload (
    lastAtiveElementIndex /* :number */
  ) /* :void */ {
    selectionSortD.setCellDisplay(lastAtiveElementIndex, 'remove', 'active')
    setTimeout(
      () => {
        if (document && document.location) {
          document.location.reload()
        }
      },
      5000
    )
  }

  return {
    run: () => {
      // The input
      const a = makeArrayToSort(config.COLS, config.ROWS)
      // The display
      selectionSortD.displayGrid(
        a,
        config.COLS,
        config.ROWS
      )
      loop(a, 0)
    },
    loop,
    skipToNextLoop,
    swapAndLoopAgain,
    getClick,
    findMinIndex,
    swapArrayElements,
    makeArrayToSort,
    setPageReload
  }
}
