'use strict'
/* eslint-env browser */

// Keeping flowtype happy
if(!document.body){
  document.body = {}
}
document.body.onload = makeArrayGrid

function makeArrayGrid() /* :void */ {
  // Make the basic grid container
  const grid = document.createElement('ul')
  // The arrayToSort
  const arrayToSort = []
  document.body.appendChild(grid)
  for(let i = 0; i < 100; i++){
    const randomNumber = _.random(100)
    arrayToSort.push(randomNumber)
    grid
      .appendChild(
        document.createElement('li')
          .appendChild(
            document.createTextNode(randomNumber)
          ).parentNode
      ).parentNode
  }
  selectionSort(arrayToSort)
}

function selectionSort(
  arrayToSort /* :Array<number> */
) /* :Array<number> */ {

  for(let i = 0; i < arrayToSort.length; i++) {
    const minIndex = minElementIndex(arrayToSort,i)
    arrayToSort = swapElements(arrayToSort,i,minIndex)
  }
  return arrayToSort
}

function swapElements(arrayToSort,currentIndex,minIndex) {
  const tmp = arrayToSort[currentIndex]
  arrayToSort[currentIndex] = arrayToSort[minIndex]
  arrayToSort[minIndex] = tmp
  return arrayToSort
}

function minElementIndex(
  arrayToSort /* :Array<number> */,
  i /* :number */
) /* :number */ {
  let minValue = arrayToSort[i]
  let minIndex = i
  for( ++i; i < arrayToSort.length; i++) {
    if ( arrayToSort[i] < minValue) {
      minValue = arrayToSort[i]
      minIndex = i
    }
  }
  return minIndex
}
