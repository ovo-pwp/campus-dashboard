import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const source = name => readFileSync(new URL('../assets/' + name + '.js', import.meta.url), 'utf8')
const { campuses, perThousand, campusSummary, reportTotal, peak } = runInNewContext(
  source('data') + '\n' + source('indicators') +
  '\n;({campuses, perThousand, campusSummary, reportTotal, peak})'
)

test('department counts, meal counts and repair totals reconcile', () => {
  assert.equal(campuses.length, 2)
  for (const c of campuses) {
    const students = c.deptData.series.flatMap(row=>row.values).reduce((sum,n)=>sum+n,0)
    assert.equal(students,c.students)
    assert.equal(c.queues.length,5)
  }
  assert.equal(campuses.reduce((sum,c)=>sum+c.students,0),12441)
  assert.equal(campuses.reduce((sum,c)=>sum+c.diners,0),9230)
  assert.equal(campuses.reduce((sum,c)=>sum+reportTotal(c),0),661)
})
test('all series align with labels and share the time axis for comparisons', () => {
  for (const c of campuses) {
    for (const [name,count] of Object.entries({canteenData:14, libraryData:18, trainingData:7,repairData:6,deptData:3})) {
      const data=c[name]
      assert.equal(data.labels.length,count)
      for(const row of data.series){
        assert.equal(row.values.length,count)
        assert.ok(row.values.every(n=>Number.isFinite(n)&&n>=0))
        if (name==='libraryData'||name==='trainingData')assert.ok(row.values.every(n=>n<=100))
      }
    }
  }
  assert.deepEqual(campuses[0].libraryData.labels,campuses[1].libraryData.labels)
  assert.equal(campuses[1].repairData.labels[peak(campuses[1].repairData.series[0].values).index],'网络异常')
})
test('rates use the population of each campus; exported figures and units match the display', () => {
  assert.equal(perThousand(350,7162),48.9)
  assert.equal(perThousand(311,5279),58.9)
  assert.throws(()=>perThousand(1,0))
  const rows=campusSummary(campuses)
  assert.equal(rows.length,10)
  assert.equal(rows[0].join(','),'口径,指标,单位,东校区,西校区')
  assert.equal(rows[9].join(','),'每千名学生,学期宿舍报修,次,48.9,58.9')
})
