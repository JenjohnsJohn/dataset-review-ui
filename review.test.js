const {rows,reviewed,serialize}=require('./review.js')
const test=require('node:test')
const assert=require('node:assert/strict')
test('partial and reversed decisions',()=>{
  assert.equal(reviewed(rows),0)
  rows[2].decision="Reject"
  assert.equal(reviewed(rows),1)
  assert.equal(JSON.parse(serialize(rows))[2].decision,"Reject")
  rows[2].decision="Pending"
  assert.equal(reviewed(rows),0)
})
