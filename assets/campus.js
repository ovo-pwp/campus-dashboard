'use strict'
const [east,west] = campuses
const selected = campuses.find(c => c.key === document.body.dataset.page)
const colors = ['#6655b2','#168477','#d27135','#aa517d']
const fmt = n => Number(n).toLocaleString('zh-CN')
const repairs = reportTotal
const totals = key => east[key]+west[key]
const panels = document.getElementById('panels')
document.getElementById('deck').textContent = selected
  ? selected.location + ' · ' + selected.deptData.labels.join('、')
  : '从午餐排队到期末自习，看看两座校园的一天。'
const kpis = selected
  ? [['在校学生',selected.students,'人'],['食堂日均用餐',selected.diners,'人次'],['图书馆日均上座率',selected.occupancy,'%'],['平均报修响应',selected.response,'小时']]
  : [['两校区在校学生',totals('students'),'人'],['食堂日均用餐',totals('diners'),'人次'],['图书馆座位',totals('chairs'),'座'],['本学期宿舍报修',repairs(east)+repairs(west),'次']]
document.getElementById('kpis').innerHTML = kpis.map(([title,n,unit],i)=>
  `<div class="kpi" style="--hue:${colors[i]}"><span>${title}</span><b>${fmt(n)}<small>${unit}</small></b></div>`).join('')

function card(title,note,wide=false) {
  const node = document.createElement('section')
  node.className='card'+(wide?' wide':'')
  node.innerHTML=`<div class="section-title"><h2>${title}</h2></div><p>${note}</p>`
  panels.appendChild(node)
  return node
}
function table(head,rows) {
  return `<div class="table-wrap" tabindex="0"><table><thead><tr>${head.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>`+
    rows.map(row=>`<tr>${row.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')+'</tbody></table></div>'
}
function segment(node,items,onSelect) {
  const control=document.createElement('div')
  control.className='segment'
  control.innerHTML=items.map((text,i)=>`<button type="button" aria-pressed="${i===0}">${text}</button>`).join('')
  Array.from(control.children).forEach((button,i)=>button.onclick=()=>{
    Array.from(control.children).forEach((el,n)=>el.setAttribute('aria-pressed',String(n===i)))
    onSelect(i)
  })
  node.querySelector('.section-title').appendChild(control)
}
function comparison(host,label,values,unit,labels=['东校区','西校区'],max=Math.max(...values)) {
  host.insertAdjacentHTML('beforeend',`<div class="metric"><h3>${label}</h3>`+values.map((v,i)=>
    `<div class="meter" style="--hue:${colors[i]}"><span>${labels[i]}</span><i><em style="width:${v/Math.max(max,1)*100}%"></em></i><b>${fmt(v)} ${unit}</b></div>`).join('')+'</div>')
}

// One datum per tick, shared by the graphic, keyboard readout and accessible table.
function chart(host, data, unit, mode='line', initial=data.labels.length-1) {
  let frame=host.querySelector('.chart-frame')
  if(!frame) {
    frame=document.createElement('div')
    frame.className='chart-frame'
    host.appendChild(frame)
  }
  const {labels,series}=data
  const len=labels.length
  const w=500, h=232, dx=40, span=436, top=14, bottom=197
  const peak=Math.max(...series.flatMap(s=>s.values))
  const ceiling=unit==='%'?100:Math.ceil(peak/20)*20
  const x=i=>dx+span*(mode==='line'?i/(len-1):(i+.5)/len)
  const y=v=>bottom-(bottom-top)*v/ceiling
  const grid=Array.from({length:5},(_,i)=>{
    const value=ceiling*i/4
    return `<line x1="${dx}" y1="${y(value)}" x2="${dx+span}" y2="${y(value)}"/><text x="${dx-8}" y="${y(value)+4}" text-anchor="end">${value}${unit==='%'?'%':''}</text>`
  }).join('')
  const ticks=labels.map((label,i)=>{
    if(len>9 && (i%3!==0 || i>len-3) && i!==len-1)return ''
    return `<text ${label.length>=4?'data-long=""':''} x="${x(i)}" y="${bottom+24}" text-anchor="middle">${label}</text>`
  }).join('')
  const marks=series.map((s,n)=>{
    if(mode==='line'){
      return `<polyline points="${s.values.map((v,i)=>x(i)+','+y(v)).join(' ')}" fill="none" stroke="${colors[n]}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`+
        s.values.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="3.8" fill="${colors[n]}" stroke="white" stroke-width="1.2"/>`).join('')
    }
    const bar=Math.min(37,span/len*.71/series.length)
    return s.values.map((v,i)=>`<rect x="${x(i)+(n-series.length/2)*bar+1}" y="${y(v)}" height="${bottom-y(v)}" width="${bar-2}" rx="3" fill="${colors[n]}"/>`).join('')
  }).join('')
  const label=host.querySelector('h2').textContent
  frame.innerHTML=`<div class="legend">${series.map((s,i)=>`<span style="--hue:${colors[i]}">${s.name}</span>`).join('')}</div>
    <svg class="chart" viewBox="0 0 ${w} ${h}" role="slider" tabindex="0" aria-label="${label}，用左右键查看数值" aria-valuemin="1" aria-valuemax="${len}">${grid}<g class="marker"></g>${marks}${ticks}</svg>
    <div class="readout"></div>
    <details><summary>查看数据表（${unit}）</summary>${table(['项目', ...series.map(s=>s.name)],labels.map((key,i)=>[key,...series.map(s=>s.values[i])]))}</details>`
  const svg=frame.querySelector('svg')
  const marker=frame.querySelector('.marker')
  const readout=frame.querySelector('.readout')
  let active=-1
  function show(index){
    const i=Math.min(len-1,Math.max(0,index))
    if(i===active)return
    active=i
    marker.innerHTML=mode==='line'?`<path d="M${x(i)} ${top}V${bottom}" stroke="#9391ae" stroke-width="1.5" stroke-dasharray="4 4"/>`:`<rect x="${x(i)-span/(len*2)}" width="${span/len}" height="${bottom-top}" y="${top}" rx="6" fill="#ededfb"/>`
    readout.innerHTML=`<b>${labels[i]}</b>`+series.map((s,n)=>`<span>${s.name} <b style="color:${colors[n]}">${s.values[i]}${unit}</b></span>`).join('')
    svg.setAttribute('aria-valuenow',i+1)
    svg.setAttribute('aria-valuetext',readout.innerText)
  }
  svg.onpointerdown=svg.onpointermove=e=>{
    const box=svg.getBoundingClientRect()
    const fraction=((e.clientX-box.left)*w/box.width-dx)/span
    show(mode==='line'?Math.round(fraction*(len-1)):Math.floor(fraction*len))
  }
  svg.onkeydown=e=>{
    const move={ArrowLeft:active-1,ArrowRight:active+1,Home:0,End:len-1}
    if(Object.hasOwn(move,e.key)){e.preventDefault();show(move[e.key])}
  }
  show(initial)
}

if(!selected){
  const library=card('图书馆上座率','')
  function showLibrary(i) {
    chart(library,{labels:east.libraryData.labels,series:campuses.map(c=>({name:c.name,values:c.libraryData.series[i].values}))},'%')
    const name = i === 0 ? '自习' : '周末'
    const values = campuses.map(c => c.libraryData.series[i].values.at(-1))
    library.querySelector('p').textContent = '第 18 周，东校区' + name + '上座率为 ' + values[0] + '%，西校区为 ' + values[1] + '%。'
  }
  segment(library,['自习','周末'],showLibrary)
  showLibrary(0)
  const compare=card('两校区对照','同一指标内比较两校区，条形长度按该行较大值折算。')
  const group=document.createElement('div')
  compare.appendChild(group)
  function drawRows(i) {
    group.innerHTML=''
    const rows = serviceRows(campuses,i)
    compare.querySelector('p').textContent = i === 2
      ? '每千名在校学生的指标，便于比较不同规模的校区。'
      : '同一指标内比较两校区，条形长度按该行较大值折算。'
    rows.forEach(row=>comparison(group,...row))
  }
  segment(compare,['服务','规模','每千人'],drawRows)
  drawRows(0)
  const normalized=serviceRows(campuses,2)[2][1]
  const note=card('换个角度看报修','',true)
  note.classList.add('question')
  note.querySelector('p').textContent=
    '东校区有 '+repairs(east)+' 次报修，西校区有 '+repairs(west)+' 次。按每千名学生折算后，东校区为 '+normalized[0]+' 次，西校区为 '+normalized[1]+' 次。这里统计的是工单，同一名学生可能提交多次。'
  const download=document.createElement('button')
  download.className='csv'
  download.textContent='下载对照表 ↓'
  download.onclick=()=>{
    const csv=campusSummary(campuses).map(row=>row.join(',')).join('\r\n')
    const file=new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'})
    const link=document.createElement('a')
    link.href=URL.createObjectURL(file)
    link.download='双校区指标对照.csv'
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),1000)
  }
  note.querySelector('.section-title').appendChild(download)
  campuses.forEach(c=>{
    const panel=card(c.name,c.location)
    panel.querySelector('.section-title').insertAdjacentHTML('beforeend',`<a href="${c.key}.html">查看${c.name}详情 →</a>`)
    panel.insertAdjacentHTML('beforeend',`<div class="depts">${c.deptData.labels.map(s=>`<span>${s}</span>`).join('')}</div>`+
      table(['学生人数','日均用餐','宿舍报修'],[[fmt(c.students)+' 人',fmt(c.diners)+' 人次',repairs(c)+' 次']]))
  })
} else {
  const c=selected
  const isEast=c===east
  const noon=c.canteenData.labels.indexOf('12:00')
  const flow=card(c.canteen+'排队人数','12 点，'+c.canteenData.series[0].name+'有 '+c.canteenData.series[0].values[noon]+' 人排队。')
  chart(flow,c.canteenData,'人','line',noon)
  const library=card('图书馆上座率',`${isEast?'主馆':'分馆'}共 ${c.chairs} 座，下图展示 18 个教学周的两组上座率。`)
  chart(library,c.libraryData,'%')
  const training=card('实训室使用率','对照同一实训室在不同工作日的使用情况。周末数值按原表展示。')
  chart(training,c.trainingData,'%','bar',4)
  const most=peak(c.repairData.series[0].values)
  const maintenance=card('宿舍报修类型','共 '+repairs(c)+' 次报修，其中'+c.repairData.labels[most.index]+' '+most.value+' 次，约占 '+(100*most.value/repairs(c)).toFixed(1)+'%。')
  chart(maintenance,c.repairData,'次','bar',most.index)
  const groups=card('系部人数','按系部查看人数与原表中的男女生分布。')
  const [boys,girls]=c.deptData.series
  groups.insertAdjacentHTML('beforeend',table(['系部','男生','女生','合计'],c.deptData.labels.map((name,i)=>[name,fmt(boys.values[i]),fmt(girls.values[i]),fmt(boys.values[i]+girls.values[i])])))
  const insight=card('可以进一步了解什么？','这些问题用于下一步调查，样例本身无法解释成因。')
  const prompts=isEast?['12 点的主食窗口排队时间，是否比 12 点 20 分更长？','周五下午实训室利用率较低，是否有学生需要自由练习时段？','期末附近，图书馆和空闲教室的实际使用情况如何？']:['午饭时不同窗口的出餐速度，是否能解释排队人数的差异？','网络报修是否集中在特定楼层或晚间时段？','不同实训室的开放时长与排课如何影响使用率？']
  insight.insertAdjacentHTML('beforeend','<ul>'+prompts.map(t=>`<li>${t}</li>`).join('')+'</ul>')
  const waits=card(c.canteen+'各窗口等候时间','单位为分钟，与上方排队人数的单位不同。横线表示无该时段记录，建议来自原始样例。',true)
  waits.insertAdjacentHTML('beforeend',table(['窗口','早餐 7:00–8:30','午餐 11:50–12:40','晚餐 17:30–18:30','高峰','备注'],c.queues))
}
