import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'

export function analyze(rows) {
  if (!Array.isArray(rows) || rows.length !== 4) throw Error('Expected four cells')
  const cells = {}
  for (const row of rows) {
    const {arm, feeEUR, accept, decline, skip, exit} = row
    const key = arm + feeEUR
    const counts = [accept, decline, skip, exit]
    if (!['A','B'].includes(arm) || ![1,5].includes(feeEUR) || cells[key] ||
        !counts.every(n => Number.isSafeInteger(n) && n >= 0)) throw Error('Invalid cell')
    const n = accept + decline, total = n + skip + exit
    if (!n || !Number.isSafeInteger(total)) throw Error('Missing decisions or invalid total')
    const p = accept/n, z = 1.96, d = 1 + z*z/n
    const center = (p + z*z/(2*n))/d
    const half = z*Math.sqrt(p*(1-p)/n + z*z/(4*n*n))/d
    cells[key] = {accept, decline, skip, exit, total, n, p, wilson95:[Math.max(0,center-half), Math.min(1,center+half)],
      low:accept/total, high:1-decline/total}
  }
  const {A1,A5,B1,B5} = cells
  const all = Object.values(cells)
  const main = 50*(B1.p-A1.p+B5.p-A5.p)
  const margin = 1.96*50*Math.sqrt(all.reduce((s,c)=>s+c.p*(1-c.p)/c.n,0))
  const bounds = [50*(B1.low+B5.low-A1.high-A5.high),50*(B1.high+B5.high-A1.low-A5.low)]
  const feasible = all.every(c=>c.n/c.total>=0.9)
  const sparse = all.some(c=>c.n<20 || Math.min(c.accept,c.decline)<5)
  const rule = 100*(A5.p-A1.p), ai = 100*(B5.p-B1.p)
  return {cells, mainPP:main, interval95PP:sparse?null:[main-margin,main+margin], boundsPP:bounds,
    feasible, sensitive:!feasible || (bounds[0]<=0 && bounds[1]>=0),
    rulePricePP:rule, aiPricePP:ai, interactionPP:ai-rule}
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2],'utf8'))), null, 2))
