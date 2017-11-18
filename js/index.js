// @flow
'use strict'
/* eslint-env browser */

import { selectionSortFactory } from './selection-sort/index.js'
import { gridDisplay } from './grid-display/index.js'
// import { Observable } from './rxjs/Rx.js'
// const Rx = { Observable }

// Config
const config = {
  FPS: 10,
  MAX_SECONDS_TRANSITION_INTERVAL: 2,
  COLS: 3,
  ROWS: 3,
  SHOW_WORKING: false,
  LOOP: true,
  RELOAD_INTERVAL: 2000,
  CONSTANT_TRANSITION_SPEED: false
}

// Onload
documentBody().onload = () => {
  // --------------------------------- //
  // SELECTION SORT
  // --------------------------------- //
  const selectionSort = selectionSortFactory(config, gridDisplay)
  selectionSort.run()
}
// --------------------------------- //
// FUNCTIONS
// --------------------------------- //
// This one keeps @flow happy - document.body will
// always be defined
function documentBody (
) /*: HTMLElement */ {
  const body = document.body
  if (!body) {
    throw new Error(`The body is nowhere to be found`)
  }
  return body
}
