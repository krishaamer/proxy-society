import test from 'node:test'
import assert from 'node:assert/strict'
import {analyze} from './analyze.mjs'
const rows = ['A','B'].flatMap(arm=>[1,5].map(feeEUR=>({
  arm,feeEUR,accept:arm==='A'?5:15,decline:arm==='A'?15:5,skip:0,exit:0
})))
test('equal weighting, intervals and price interaction',()=>{
  const result = analyze(rows)
  assert.equal(result.mainPP,50)
  assert.deepEqual(result.boundsPP,[50,50])
  assert.equal(result.interactionPP,0)
  assert.ok(result.interval95PP[0]>0 && result.interval95PP[1]>50)
  assert.equal(analyze(rows.map((r,i)=>i===0?{...r,accept:45}:r)).mainPP,25)
})
test('uncertainty when exits dominate',()=>{
  const result=analyze(rows.map(r=>({...r,exit:60})))
  assert.equal(result.sensitive,true)
  assert.ok(result.boundsPP[0]<0)
  assert.equal(analyze(rows.map(r=>({...r,accept:1}))).interval95PP,null)
})
test('reject duplicate, empty and negative cells',()=>{
  for (const change of [rows[1],{accept:0,decline:0},{exit:-1}])
    assert.throws(()=>analyze([{...rows[0],...change},...rows.slice(1)]))
})
