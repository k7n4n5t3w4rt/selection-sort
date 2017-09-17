const test = require('tape') // eslint-disable-line node/no-unpublished-require
const index = require('./index.js')
const _ = require('lodash') // eslint-disable-line no-unused-vars

test('Nothing',(t) => {
  t.plan(1)
  t.assert(Array.isArray(index.makeArrayToSort(_)))
})
