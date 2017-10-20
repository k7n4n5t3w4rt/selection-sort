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
    CONSTANT_TRANSITION_SPEED = false,
    LOOP = true,
    FINISH_COUNTER = {}
  }/* :Object */,
  gridDisplay/* :function */
) /* :Object */ {
  const config = {
    CONTAINER_ID,
    SHOW_WORKING,
    FPS,
    CLICK,
    COLS,
    ROWS,
    MAX_SECONDS_TRANSITION_INTERVAL,
    CONSTANT_TRANSITION_SPEED,
    LOOP,
    FINISH_COUNTER
  }
  config.CLICK = getClick(config.FPS)
  // The display
  const D = gridDisplay(config)

  function loop (
    a/* :Array<Object> */,
    i /* :number */
  ) /* :null|void */ {
    if (i >= a.length) {
      ++config.FINISH_COUNTER.COUNT
      if (
        config.LOOP
      ) {
        if (
          !config.FINISH_COUNTER.COUNT ||
          config.FINISH_COUNTER.COUNT === config.FINISH_COUNTER.NUMBER_OF_ALGORITHMS_ON_PAGE
        ) {
          console.log('here')
          setPageReload(--i)
        }
      }
      return null
    }
    D.setCurrentCellDisplayToActive(i)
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
    D.setCurrentCellDisplayToActive(i)
    setTimeout(() => {
      D.clearActiveCellsDisplay(i, minIndex)
      loop(a, ++i)
    }, config.CLICK * 1) // eslint-disable-line no-undef
  }

  function swapAndLoopAgain (
    a /* :Array<Object> */,
    i /* :number */,
    minIndex /* :number */
  ) /* :void */ {
    setTimeout(() => {
      D.swapCells(a, i, minIndex)
        .then(() => {
          D.swapActiveCellsDisplay(i, minIndex)
          return swapArrayElements(a, i, minIndex)
        })
        .then((a) => {
          setTimeout(() => {
            D.clearActiveCellsDisplay(i, minIndex)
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
        D.setCellDisplay(j, 'remove', 'actively-looking')
        ++j
        if (j >= a.length) {
          clearInterval(intervalID)
          D.setCellDisplay(minIndex, 'remove', 'min')
          D.setCellDisplay(minIndex, 'remove', 'actively-looking')
          D.setCellDisplay(minIndex, 'add', 'active-min')
          return resolve(minIndex)
        }
        D.setCellDisplay(j, 'add', 'actively-looking')
        if (a[j].value < minValue) {
          D.setCellDisplay(minIndex, 'remove', 'min')
          minValue = a[j].value
          minIndex = j
          D.setCellDisplay(minIndex, 'add', 'min')
        }
      }, config.CLICK * 1) // eslint-disable-line no-undef
    })
  }

  function swapArrayElements (
    a/* :Array<Object> */,
    i/* :number */,
    minIndex/* :number */
  ) /* :Array<Object> */ {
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
    D.setCellDisplay(lastAtiveElementIndex, 'remove', 'active')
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
      D.displayGrid(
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
