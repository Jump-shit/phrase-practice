'use strict'
const $=s=>document.querySelector(s), main=$('main'), modal=$('dialog'), nav=$('nav')
const icons={
 cap:'M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6 M22 9v7',
 book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14',
 mark:'M6 4a1.5 1.5 0 0 1 1.5-1.5h9A1.5 1.5 0 0 1 18 4v17l-6-4-6 4z',
 miss:'M4 3h13a2 2 0 0 1 2 2v6M4 3v18h8M8 3v18M14 15l6 6m0-6-6 6',
 chart:'M4 19v-6h3v6zM10.5 19V5h3v14zM17 19V9h3v10z',
 tune:'M3 7h4m5 0h9M3 17h9m5 0h4M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M17 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
 close:'M6 6l12 12M6 18 18 6',next:'M9 5l7 7-7 7',back:'M15 5l-7 7 7 7',
 pen:'M4 16 16 4q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4M4 16l4 4',
 sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',
 check:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6',
 retry:'M4 11a8.5 8.5 0 1 1 2 7M4 5v6h6',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6',
 cards:'M4 7h16v13H4zM7 3h10M8 12h8M8 16h5',
 bulb:'M9 21h6M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9z',
 list:'M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11'
}
const ico=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`
const btn=(action,content,cls='',title='')=>`<button type="button" class="${cls}" data-act="${action}" ${title?'aria-label="'+title+'" title="'+title+'"':''}>${content}</button>`
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const key='phrase-practice-v1', steps=[1,3,7,14,30,60]
const today=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
const byId=new Map(bank.map(c=>[c.id,c]))
const fresh=()=>({records:{},days:{},saved:[],size:10,mode:'auto',round:null})
let db=fresh(), page='learn', category=-1, search='', missedFilter=0, toastTimer
function warning(){$('#warning').textContent='浏览器存储不可用。现在仍能练习，但进度可能无法保留。'}
try{const prev=JSON.parse(localStorage.getItem(key));if(prev?.records&&prev?.days&&prev?.saved)db=prev}catch{warning()}
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{warning()}}
function toast(msg){$('#toast').textContent=msg;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').textContent='',2050)}
const rec=c=>db.records[c.id]
const due=()=>bank.filter(c=>rec(c)?.due<=today()).sort((a,b)=>rec(a).due-rec(b).due||Number(rec(b).weak)-Number(rec(a).weak)||rec(b).miss-rec(a).miss)
const active=c=>rec(c)?.weak
const marked=c=>db.saved.includes(c.id)
const shuffled=items=>{let a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const tabs=[['learn','cap','练习'],['library','book','搭配库'],['missed','miss','错题本'],['saved','mark','收藏']]
const navTitle=()=>tabs.find(t=>t[0]===page)[2]
const current=()=>byId.get(db.round.queue[db.round.index]?.id)
function dayInfo(){return db.days[today()]??={ids:[],answers:0,correct:0}}
const shelves=[
  {name:'高考专项',groups:[9,11,14,17,15,16,12,18]},
  {name:'基础',groups:[0,1,2,3,4,13]},
  {name:'进阶',groups:[5,6,7,8,10]}
]
let shelf=0
const grouped=categories.map((_,i)=>bank.filter(c=>c.group===i))
const order=[0,1,2,3,4,9,14,11,18,15,5,6,16,12,7,10,17,8,13]
const rotation=Array.from({length:Math.max(...grouped.map(g=>g.length))},(_,i)=>order.map(g=>grouped[g][i]).filter(Boolean)).flat()
function topical(list){
  const cards=shuffled(list)
  const ids=new Set(cards.map(c=>c.id))
  return [...due().filter(c=>ids.has(c.id)),...cards.filter(c=>!rec(c)),...cards.filter(c=>rec(c)?.due>today())].slice(0,db.size)
}
function planned(){
  // Mix topics from the start, keeping the first examples approachable.
  const unseen=rotation.filter(c=>!rec(c))
  return [...due(),...unseen].slice(0,db.size)
}
function entry(c,retry=false){
  const typed=db.mode==='type'||(db.mode==='auto'&&(retry||!!rec(c)))
  return {id:c.id,retry,review:!!rec(c),typed,initialType:typed,variant:rec(c)?.next||0,options:shuffled([c.answer,...c.wrong])}
}
function start(list,label='今日练习',extra=false,topic=-1){
  const queue=list.map(c=>entry(c))
  db.round={queue,label,index:0,total:queue.length,extra,topic,day:today()}
  page='learn';save()
}
function navigation(){
  nav.innerHTML=tabs.map(([p,k,t])=>btn('nav:'+p,ico(k)+t).replace('<button',p===page?'<button aria-current="page"':'<button')).join('')
  $('#tools').innerHTML=btn('stats',ico('chart'),'','学习记录')+btn('settings',ico('tune'),'','练习设置')
}
function render(reset=true){
  navigation()
  if(page==='learn'){
    if(!db.round)start(planned())
    const r=db.round
    if(r.index>=r.queue.length)summary()
    else question()
  }else library()
  if(reset){window.scrollTo(0,0);main.focus({preventScroll:true})}
}
function markButton(c){return btn('save:'+bank.indexOf(c),ico('mark'),marked(c)?'save saved':'save',marked(c)?'取消收藏':'收藏搭配')}
function question(){
  const r=db.round,q=r.queue[r.index],c=current(),[sentence,cn]=c.examples[q.variant],f=q.feedback
  const title=q.retry?'巩固练习':r.extra?r.label:q.review?'到期复习':r.label
  const [before,after]=sentence.split('_')
  const answer=before?c.answer:c.answer[0].toUpperCase()+c.answer.slice(1)
  const blank=f?`<span class="filled">${answer}</span>`:'<span class="blank" role="img" aria-label="空格"></span>'
  const bar=r.queue.map((e,i)=>'<span class="'+(e.feedback?(e.feedback.ok&&!e.feedback.guess?'done':'again'):i===r.index?'now':'')+'"></span>').join('')
  const cue=lemmas[c.id]
  const compact=q.options.some(o=>o.length>7)
  const card=`<div class="between"><h1>${title}</h1><span class="count"><b>${String(r.index+1).padStart(2,'0')}</b> / ${r.queue.length}</span></div>
    <div class="progress" aria-hidden="true">${bar}</div>
    <div class="stack"><section class="paper"><div class="between"><span class="row tag">${ico('cards')}${categories[c.group]}</span>${markButton(c)}</div>
    <div class="question"><p class="prompt" lang="en">${before}${blank}${after}</p><p class="meaning">${cn}</p>${cue&&!f?'<p class="cue">用所给词的适当形式填空 · <b lang="en">'+cue+'</b></p>':''}</div></section></div>`
  let content
  if(f){
    const retry=!f.ok||f.guess
    const grade=f.ok&&f.input!==c.answer&&!f.guess?'也可以用 '+esc(f.input):f.guess?'已安排巩固':f.ok?(q.assisted?'借助选项答对了':'答对了'):(f.input?'再记一次 · 你填了 '+esc(f.input):'一起记住它')
    const detail=retry?(q.retry?'明天再练':r.queue.length>r.index+1?'稍后再练':'明天再练'):f.next
    content=`<section class="feedback" aria-live="polite"><div class="between"><h3 class="${!f.ok?'bad':''}">${ico(retry?'retry':'check')}${grade}</h3><small>${detail}</small></div>
    <div class="between"><strong lang="en">${c.pattern.replace('[' ,'<span class="highlight">').replace(']','</span>')}</strong>${btn('speak',ico('sound'),'','朗读完整例句')}</div>
    <p>${c.meaning}。${c.hint}</p><div class="actions">${f.ok&&!f.guess&&!q.retry?btn('guess','我是猜的','minor'):''}${btn('next',(r.index===r.queue.length-1?'查看小结':'下一题')+ico('next'),'primary')}</div></section>`
  }else{
    const opts=q.options.map((v,i)=>btn('pick:'+i,'<span class="letter">'+'ABCD'[i]+'</span>'+v,'option')).join('')
    const field=`<form class="row"><input aria-label="填入一个英文单词" maxlength="22" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" lang="en" enterkeyhint="done" placeholder="填一个词${(c.group===2||c.group===8||(!cue&&c.answer.length>=5))?'，首字母 '+c.answer[0]:''}" required><button class="primary">提交</button></form>`
    content=(q.typed?field:'<div class="options'+(compact?' compact':'')+'">'+opts+'</div>')+`<div class="actions">${btn('toggle',q.typed?ico('list')+'看选项':ico('pen')+'自己填','minor')}<span class="divider"></span>${btn('skip',ico('bulb')+'想不起来','minor')}</div>`
  }
  main.innerHTML=card+content
}
const alternatives={
 ...acceptedForms,
 'depend on sth.':['upon'],'focus on sth.':['upon'],'insist on doing sth.':['upon'],'dream of doing sth.':['about'],'prefer A to B':['over'],
 'be different from sth.':['to','than'],'be short of sth.':['on'],'get along with sb.':['on'],'keep in touch with sb.':['stay'],
 'draw a conclusion':['reach','form'],'reach an agreement':['make','strike'],
 'take measures':['adopt'],'raise awareness of sth.':['increase','build','promote'],'set an example':['provide','give'],
 'make progress':['show'],'cut down on sth.':['back'],'apply for sth.':[], 'keep a promise':['fulfill','fulfil','honor','honour'],
 'play a role in sth.':['have'],'take advantage of sth.':[], 'make a mistake':['commit'],'go over sth.':['through'],
 'be suitable for sb.':['to'],'be aware of sth.':[], 'make use of sth.':[], 'deal with sth.':[], 'recover from sth.':[],
 'in terms of sth.':[], 'be satisfied with sth.':['by'],'be strict with sb.':['on'],'give up doing sth.':[], 'take pride in sth.':['feel']
}
function answer(input){
  const r=db.round,q=r.queue[r.index],c=current()
  if(q.feedback)return
  const val=input.trim().toLowerCase(),ok=val===c.answer||(q.typed&&!!alternatives[c.id]?.includes(val))
  const s=db.records[c.id]??={stage:0,miss:0,seen:0,due:today(),weak:false}
  const d=dayInfo()
  r.day=today()
  if(!d.ids.includes(c.id))d.ids.push(c.id)
  d.answers++;if(ok)d.correct++
  const scheduled=s.due<=today()
  s.seen++;s.next=1-q.variant
  if(!ok){
    s.miss++;s.weak=true;s.stage=0;s.due=today()+1
  }else if(!q.retry&&scheduled){
    s.stage=q.assisted||(s.weak&&!q.typed)?1:Math.min(steps.length,s.stage+1)
    if(!q.assisted&&q.typed)s.weak=false
    s.due=today()+steps[s.stage-1]
  }
  q.feedback={ok,input:val,next:s.due-today()===1?'明天复习':(s.due-today())+' 天后复习'}
  if(!ok)repeat(c)
  save();render();showFeedback()
}
function repeat(c){
  const r=db.round,q=r.queue[r.index]
  if(!q.retry)r.queue.splice(Math.min(r.index+4,r.queue.length),0,entry(c,true))
}
function guess(){
  const r=db.round,q=r.queue[r.index],c=current(),s=rec(c)
  if(!q.feedback?.ok||q.feedback.guess)return
  q.feedback.guess=true
  s.weak=true;s.stage=0;s.due=today()+1
  repeat(c);save();render(false);showFeedback()
}
function showFeedback(){
  const el=$('.feedback')
  if(el&&getComputedStyle(nav).position==='fixed'&&el.getBoundingClientRect().bottom>nav.getBoundingClientRect().top-10&&innerHeight>520)window.scrollBy(0,el.getBoundingClientRect().bottom-nav.getBoundingClientRect().top+22)
}
function stats(items){return '<div class="stats">'+items.map(([a,b])=>'<div><b>'+a+'</b><small>'+b+'</small></div>').join('')+'</div>'}
function summary(){
  const topic=db.round.topic
  const nextTopic=grouped[topic]?.filter(c=>!rec(c)||rec(c).due<=today()).length||0
  const r=db.round,base=r.queue.filter(q=>!q.retry),right=base.filter(q=>q.feedback.ok&&!q.feedback.guess).length
  const review=base.filter(q=>!q.feedback.ok||q.feedback.guess), more=planned().length
  main.innerHTML=`<section class="summary">${ico('check')}<h1>${r.total?'本轮完成':'今天的复习已完成'}</h1>
    ${r.total?stats([[r.total,'练习搭配'],[right,'首答正确'],[review.length,'需要巩固']]):''}
    <p class="info">${review.length?'需要巩固的搭配已安排明天复习。':'到期的搭配会优先出现在下一轮。'}<br>${due().length?'还有 '+due().length+' 组到期。':'今天没有待复习的搭配了。'}</p>
    ${nextTopic?btn('continueTopic','继续本专项 · '+Math.min(nextTopic,db.size)+' 组','primary')+'<br>':''}
    ${btn(more?'new':'all',more?(nextTopic?'回到综合练习':'再练 '+more+' 组'):'自由练习',nextTopic?'minor':'primary')}</section>
    ${review.length?'<h3>需要巩固</h3><div class="list">'+review.map(q=>line(byId.get(q.id))).join('')+'</div>':''}`
}
function line(c){
  const s=rec(c)
  const status=active(c)?'待巩固':s?.due<=today()?'待复习':s?'已练习':''
  return btn('card:'+bank.indexOf(c),`<span><b lang="en">${c.phrase}</b><small>${c.meaning}</small></span><small style="${active(c)?'color:#a65b00':''}">${status}</small>${ico('next')}`,'line')
}
const normalize=s=>s.toLowerCase().replaceAll('’',"'").replace(/\s+/g,' ').trim()
const searchText=new Map(bank.map(c=>[c.id,normalize([c.phrase,c.meaning,categories[c.group],...c.examples.flatMap(([en,cn])=>[en.replace('_',c.answer),cn])].join(' '))]))
function collection(){
  return bank.filter(c=>(page==='saved'?marked(c):page==='missed'?(missedFilter?rec(c)?.miss:active(c)):category===-1?(search.trim()||shelves[shelf].groups.includes(c.group)):c.group===category)
    &&searchText.get(c.id).includes(normalize(search)))
}
function library(){
  const heading=page==='library'&&category>=0?categories[category]:navTitle()
  main.innerHTML=`<div class="between libraryTitle"><div class="row">${category>=0?btn('back',ico('back'),'','返回搭配库'):''}<h1>${heading}</h1></div><div id="practice"></div></div>
    <label class="search">${ico('search')}<input type="search" value="${esc(search)}" placeholder="搜索搭配、例句或中文" aria-label="搜索搭配、例句或中文"></label>
    ${page==='missed'?'<div class="tabs">'+['待巩固','历史错题'].map((t,i)=>btn('filter:'+i,t,missedFilter===i?'active':'')).join('')+'</div><p class="sub">答错或猜对的搭配会留在待巩固中。到期后独立填对，就会移出。</p>':''}
    ${page==='library'&&category<0?'<section id="shelf"><div class="tabs">'+shelves.map((t,i)=>btn('shelf:'+i,t.name,shelf===i?'active':'').replace('<button','<button aria-pressed="'+(shelf===i)+'"')).join('')+'</div></section>':''}
    <p class="sub" id="tally"></p>
    <div class="list"></div>`
  drawList()
}
function drawList(){
  const list=collection(),books=page==='library'&&category<0&&!search.trim()
  if($('#shelf'))$('#shelf').hidden=!books
  $('#tally').textContent=books?'共 '+bank.length.toLocaleString('en-US')+' 组 · '+shelves[shelf].name+' '+list.length+' 组':list.length?'已练 '+list.filter(rec).length+' / '+list.length+' 组':''
  $('#practice').innerHTML=list.length?btn('practice','练习 '+Math.min(db.size,list.length)+' 组','soft'):''
  const msg=search?'没找到匹配的搭配':page==='missed'?(missedFilter?'还没有答错的题':'暂时没有需要巩固的搭配'):'点题卡右上角的书签，收藏想再看的搭配'
  $('.list').innerHTML=books?shelves[shelf].groups.map((i,position)=>{
    const group=grouped[i],name=categories[i]
    return btn('category:'+i,`<div class="notebook" style="--cover:${['#56799b','#53877c','#b87360','#82769b','#b59150'][position%5]}">${ico('book')}</div><span><b>${name}</b><small>已练 ${group.filter(rec).length} / ${group.length} 组</small></span>${ico('next')}`,'line bookrow')
  }).join(''):list.length?list.map(line).join(''):`<div class="empty">${ico(search?'search':page==='saved'?'mark':'book')}<p class="info">${msg}</p>${btn('nav:learn','回到练习','soft')}</div>`
}
function popup(title,content){
  modal.innerHTML=`<div class="between"><h2>${title}</h2>${btn('close',ico('close'),'','关闭')}</div>`+content
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
}
function card(index){
  const c=bank[index],s=rec(c)
  popup('搭配详情',`<div class="between"><h2 lang="en">${c.phrase}</h2>${markButton(c)}</div><b>${c.meaning}</b><p>${c.hint}</p>`+
    c.examples.map(([en,zh],i)=>`<div class="line"><span><b lang="en">${complete(c,i)}</b><small>${zh}</small></span>${btn('read:'+index+','+i,ico('sound'),'','朗读例句 '+(i+1))}</div>`).join('')+
    `<p>${s?'已练 '+s.seen+' 次 · '+(s.due<=today()?'已到复习时间':(s.due-today())+' 天后复习'):'还未练习'}</p>`)
}
function complete(c,i){return c.examples[i][0].replace('_',c.answer).replace(/^./,v=>v.toUpperCase())}
function speak(c,i){
  const fail=()=>{if(modal.open){if(!$('#voiceError'))modal.insertAdjacentHTML('beforeend','<p id="voiceError">当前设备无法朗读，请检查英语语音设置。</p>')}else toast('当前设备无法朗读，请检查英语语音设置')}
  if(!window.speechSynthesis)return fail()
  speechSynthesis.cancel()
  const u=new SpeechSynthesisUtterance(complete(c,i));u.rate=.88;u.lang='en-US'
  const voice=speechSynthesis.getVoices().find(v=>v.localService&&v.lang==='en-US')
  if(voice)u.voice=voice
  u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))fail()}
  speechSynthesis.speak(u)
}
function showStats(){
  const d=dayInfo()
  popup('学习记录',stats([[d.ids.length,'今日练习'],[d.answers?Math.round(100*d.correct/d.answers)+'%':'—','今日正确率'],[due().length,'到期复习']])+
    '<h3>最近七天</h3>'+Array.from({length:7},(_,i)=>{
      const date=new Date((today()-i)*86400000),n=db.days[today()-i]?.ids.length||0
      return `<div class="between" style="margin:13px 0"><small style="width:42px">${i?(date.getUTCMonth()+1)+'/'+date.getUTCDate():'今天'}</small><span style="flex:1;background:#f0f1f3;border-radius:4px"><span style="display:block;height:7px;border-radius:4px;width:${Math.min(100,n/Math.max(10,...Array.from({length:7},(_,j)=>db.days[today()-j]?.ids.length||0))*100)}%;background:#34c759"></span></span><small style="width:44px;text-align:right">${n} 组</small></div>`
    }).join('')+`<p>累计练习 ${bank.filter(rec).length} / ${bank.length} 组。每天同一搭配只计一组，正确率按当日全部作答计算，含回练。</p><p>进度只保存在当前浏览器。清除网站数据会清空记录。</p>`)
}
function settings(){
  const select=(k,opts)=>`<select id="${k}">${opts.map(([v,t])=>`<option value="${v}" ${v===db[k]?'selected':''}>${t}</option>`).join('')}</select>`
  popup('练习设置',`<label class="line">每轮搭配${select('size',[5,10,15,20].map(v=>[v,v+' 组']))}</label>
  <label class="line">答题方式${select('mode',[['auto','新题选择，复习填空'],['type','先自己填'],['pick','先看选项']])}</label>
  <p>设置从下一轮开始生效。答题时也可以随时切换。</p>
  <h3>深圳高中英语练习</h3><p>搭配库收录 ${bank.length} 组搭配和句型，含广东听说、语法填空、阅读、完形和写作。题目为自编练习，分类不代表官方考纲或命中率。听说题可先口头提问，答完后点喇叭跟读。</p>
  <h3>怎样记得更牢？</h3><p>读完句子，先在心里说出完整搭配，再作答。猜对了就点“我是猜的”。回练会换一个句子，试着不看选项填出来。</p>
  <p>下次打开时先复习到期的搭配。按期答对后，间隔依次为 1、3、7、14、30、60 天。答错或猜对会在本轮加练一次，明天再复习。</p>
  ${btn('restart','重新组题','soft')} ${btn('close','完成','primary')}`)
}
let pending
function requestStart(list,label,extra,topic=-1){
  pending=()=>{modal.close();start(list,label,extra,topic);render()}
  const r=db.round
  if(r&&r.index<r.queue.length&&(r.index||r.queue[0].feedback)){
    popup('开始新一轮？','<p>已答题目的学习记录会保留，本轮剩余题目将被替换。</p><div class="actions">'+btn('close','取消','soft')+btn('confirm','开始新一轮','primary')+'</div>')
  }else pending()
}
document.addEventListener('click',e=>{
  const target=e.target.closest('[data-act]')
  if(!target)return
  const [action,arg]=target.dataset.act.split(':'),r=db.round,q=r?.queue[r.index]
  switch(action){
    case 'close': modal.close();break
    case 'nav':page=arg;category=-1;search='';missedFilter=0;render();if(page==='learn')showFeedback();break
    case 'toggle':
      q.typed=!q.typed;if(q.review||q.retry)q.assisted=true
      save();question();if(q.typed)$('form input').focus();break
    case 'pick':answer(q.options[arg]);break
    case 'skip':answer('');break
    case 'guess':guess();break
    case 'next':
      if(!q?.feedback)return
      window.speechSynthesis?.cancel();r.index++;save();render();break
    case 'save':{
      const c=bank[arg],adding=!marked(c)
      if(adding)db.saved.push(c.id);else db.saved=db.saved.filter(id=>id!==c.id)
      save()
      if(modal.open){card(+arg);if(page!=='learn')drawList()}
      else{target.outerHTML=markButton(c);toast(adding?'已加入收藏':'已取消收藏')}
      break}
    case 'speak':speak(current(),q.variant);break
    case 'read':{const [id,i]=arg.split(',');speak(bank[id],+i);break}
    case 'card':card(+arg);break
    case 'shelf':shelf=+arg;render();break
    case 'continueTopic':start(topical(grouped[r.topic].filter(c=>!rec(c)||rec(c).due<=today())),categories[r.topic],true,r.topic);render();break
    case 'category':category=+arg;render();break
    case 'back':category=-1;search='';render();break
    case 'filter':missedFilter=+arg;render();break
    case 'practice':requestStart(topical(collection()),category<0?(page==='library'&&!search.trim()?shelves[shelf].name+'练习':navTitle()+'练习'):categories[category],true,page==='library'&&!search.trim()?category:-1);break
    case 'settings':settings();break
    case 'stats':showStats();break
    case 'restart':{const list=planned();requestStart(list.length?list:shuffled(bank).slice(0,db.size),'今日练习',!list.length);break}
    case 'confirm':pending();break
    case 'new':start(planned());render();break
    case 'all':start(shuffled(bank).slice(0,db.size),'自由练习',true);render();break
  }
})
modal.addEventListener('click',e=>{
  if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}
})
document.addEventListener('change',e=>{
  if(e.target.id==='size')db.size=+e.target.value
  if(e.target.id==='mode')db.mode=e.target.value
  save()
})
document.addEventListener('input',e=>{if(e.target.type==='search'){search=e.target.value;drawList()}})
document.addEventListener('submit',e=>{e.preventDefault();const text=$('form input').value;if(text.trim())answer(text)})
document.addEventListener('keydown',e=>{
  if(page!=='learn'||modal.open||e.target.matches('input,select,textarea')||e.metaKey||e.altKey||e.ctrlKey||e.repeat)return
  if(/^[1-4]$/.test(e.key))document.querySelectorAll('.option')[+e.key-1]?.click()
  if(e.key==='Enter'&&!e.target.closest('button'))$('[data-act=next]')?.click()
})
function refreshDay(){
  if(!db.round||db.round.day===today())return
  if(db.round.index===db.round.queue.length||(!db.round.index&&!db.round.queue[0]?.feedback)){
    db.round=null;if(page==='learn')render()
  }
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshDay()})
refreshDay();render();if(db.round?.queue[db.round.index]?.feedback)showFeedback()
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{})
