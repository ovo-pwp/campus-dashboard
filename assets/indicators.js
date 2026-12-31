// Shared by the browser and the offline integrity check.
function reportTotal(campus) {
  return campus.repairData.series[0].values.reduce((sum, n) => sum + n, 0)
}

function perThousand(value, students) {
  if (!Number.isFinite(students) || students <= 0) throw new RangeError('在校生人数应大于零')
  return Math.round(10000 * value / students) / 10
}

function serviceRows(campuses, mode) {
  const pairs = (name, unit, value, normalized = false) => [
    name,
    campuses.map(c => normalized ? perThousand(value(c), c.students) : value(c)),
    unit
  ]
  if (mode === 2) return [
    pairs('图书馆座位', '座', c => c.chairs, true),
    pairs('食堂日均用餐', '人次', c => c.diners, true),
    pairs('学期宿舍报修', '次', reportTotal, true)
  ]
  if (mode === 1) return [
    pairs('在校学生', '人', c => c.students),
    pairs('食堂日均用餐', '人次', c => c.diners),
    pairs('学期宿舍报修', '次', reportTotal)
  ]
  return [
    pairs('图书馆座位', '座', c => c.chairs),
    pairs('日均上座率', '%', c => c.occupancy),
    pairs('平均报修响应', '小时', c => c.response)
  ]
}

function campusSummary(campuses) {
  const rows = [0,1,2].flatMap(mode => serviceRows(campuses,mode).map(([name,pair,unit]) =>
    [[ '服务','规模','每千名学生' ][mode], name, unit, ...pair]))
  return [['口径','指标','单位', ...campuses.map(c => c.name)], ...rows]
}

function peak(series) {
  const value = Math.max(...series)
  return { index: series.indexOf(value), value }
}
