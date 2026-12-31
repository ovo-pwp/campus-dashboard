'use strict'
const [east,west] = campuses
const selected = campuses.find(c => c.key === document.body.dataset.page)
const colors = ['#6655b2','#168477','#d27135','#aa517d']
const fmt = n => Number(n).toLocaleString('zh-CN')
const repairs = c => c.repairData.series[0].values.reduce((acc,n)=>acc+n,0)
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
  const library=card('图书馆上座率','第 18 周，东校区自习上座率达到 92%，西校区为 88%。')
  function showLibrary(i) {
    chart(library,{labels:east.libraryData.labels,series:campuses.map(c=>({name:c.name,values:c.libraryData.series[i].values}))},'%')
    library.querySelector('p').textContent=i===0?'第 18 周，东校区自习上座率达到 92%，西校区为 88%。':'第 18 周，东校区周末上座率为 50%，西校区为 42%。'
  }
  segment(library,['自习','周末'],showLibrary)
  showLibrary(0)
  const compare=card('两校区对照','同一指标内比较两校区，条形长度按该行较大值折算。')
  const group=document.createElement('div')
  compare.appendChild(group)
  function drawRows(i) {
    group.innerHTML=''
    const rows=i===0?[['图书馆座位',campuses.map(c=>c.chairs),'座'],['日均上座率',campuses.map(c=>c.occupancy),'%'],['平均报修响应',campuses.map(c=>c.response),'小时']]:
      [['在校学生',campuses.map(c=>c.students),'人'],['食堂日均用餐',campuses.map(c=>c.diners),'人次'],['宿舍报修',campuses.map(repairs),'次']]
    rows.forEach(row=>comparison(group,...row))
  }
  segment(compare,['服务','规模'],drawRows)
  drawRows(0)
  campuses.forEach(c=>{
    const panel=card(c.name,c.location)
    panel.querySelector('.section-title').insertAdjacentHTML('beforeend',`<a href="${c.key}.html">查看${c.name}详情 →</a>`)
    panel.insertAdjacentHTML('beforeend',`<div class="depts">${c.deptData.labels.map(s=>`<span>${s}</span>`).join('')}</div>`+
      table(['学生人数','日均用餐','宿舍报修'],[[fmt(c.students)+' 人',fmt(c.diners)+' 人次',repairs(c)+' 次']]))
  })
} else {
  const c=selected
  const isEast=c===east
  const flow=card(c.canteen+'排队人数',isEast?'12 点，一楼主食窗口有 38 人排队。':'12 点，自选快餐窗口有 28 人排队。')
  chart(flow,c.canteenData,'人','line',5)
  const library=card('图书馆上座率',`${isEast?'主馆':'分馆'}共 ${c.chairs} 座，下图展示 18 个教学周的两组上座率。`)
  chart(library,c.libraryData,'%')
  const training=card('实训室使用率','对照同一实训室在不同工作日的使用情况。周末数值按原表展示。')
  chart(training,c.trainingData,'%','bar',4)
  const maintenance=card('宿舍报修类型',isEast?'共 350 次报修，其中空调问题 95 次，约占 27.1%。':'共 311 次报修，其中网络异常 98 次，约占 31.5%。')
  chart(maintenance,c.repairData,'次','bar',2)
  const groups=card('系部人数','按系部查看人数与原表中的男女生分布。')
  const [boys,girls]=c.deptData.series
  groups.insertAdjacentHTML('beforeend',table(['系部','男生','女生','合计'],c.deptData.labels.map((name,i)=>[name,fmt(boys.values[i]),fmt(girls.values[i]),fmt(boys.values[i]+girls.values[i])])))
  const insight=card('可以进一步了解什么？','这些问题用于下一步调查，样例本身无法解释成因。')
  const prompts=isEast?['12 点的主食窗口排队时间，是否比 12 点 20 分更长？','周五下午实训室利用率较低，是否有学生需要自由练习时段？','期末附近，图书馆和空闲教室的实际使用情况如何？']:['午饭时不同窗口的出餐速度，是否能解释排队人数的差异？','网络报修是否集中在特定楼层或晚间时段？','不同实训室的开放时长与排课如何影响使用率？']
  insight.insertAdjacentHTML('beforeend','<ul>'+prompts.map(t=>`<li>${t}</li>`).join('')+'</ul>')
  const waits=card(c.canteen+'各窗口等候时间','单位为分钟，与上方排队人数的单位不同。横线表示无该时段记录，建议来自原始样例。',true)
  waits.insertAdjacentHTML('beforeend',table(['窗口','早餐 7:00–8:30','午餐 11:50–12:40','晚餐 17:30–18:30','高峰','备注'],c.queues))
}
