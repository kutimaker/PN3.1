const directoryState27={q:'',offset:0,online:false,seq:0,rows:[]}
async function players27(reset=true){
 const d=directoryState27
 if(reset){d.offset=0;d.q='';d.online=false}
 const seq=++d.seq
 clearTimeout(d.timer)
 if(!$('roster27')||!$('modal').open)pop6('Админ · Игроки',`<div class="qa16 roster27" id="roster27">
 <div class="between"><button onclick="admin16()">Мой профиль</button><strong id="count27">Обновление…</strong></div>
 <form id="search27" class="find27"><input maxlength="18" placeholder="Поиск по логину" aria-label="Поиск по логину"><button>Найти</button></form>
 <div class="between"><label><input type="checkbox" id="online27"> Только онлайн</label><button onclick="players27(false)">Обновить</button></div>
 <div id="rows27" aria-live="polite"></div><div id="pages27" class="barrow"></div></div>`)
 $('search27').elements[0].value=d.q;$('online27').checked=d.online
 $('search27').onsubmit=e=>{e.preventDefault();d.q=e.target.elements[0].value;d.offset=0;players27(false)}
 $('online27').onchange=e=>{d.online=e.target.checked;d.offset=0;players27(false)}
 try{
  const data=await request27('/manage/players?'+new URLSearchParams({q:d.q,offset:d.offset,online:Number(d.online)}))
  if(seq!==d.seq||!$('roster27')||!$('modal').open)return
  d.rows=data.players
  $('count27').textContent='Онлайн '+data.online+' из '+data.total
  $('rows27').innerHTML=d.rows.map((u,i)=>`<div class="entry27">${Number.isInteger(u.hero)?sprite(u.hero):'<span class=empty27>?</span>'}<div><strong></strong><small class="${u.online?'active27':''}">${u.online?'● Онлайн':u.seen?'Был в игре '+date27(u.seen):'Офлайн'} · ${u.lv?'Ур. '+u.lv:'Нет героя'}</small>${u.alias?'<small>'+u.alias+(u.rank?' · №'+u.rank:'')+'</small>':''}<small>Регистрация ${date27(u.created)}${u.pending?' · В почте '+u.pending:''}</small></div><button onclick="sendPanel27(${i})">Выдать</button></div>`).join('')||'<p>Игроков не найдено</p>'
  document.querySelectorAll('#rows27 strong').forEach((el,i)=>el.textContent=d.rows[i].display)
  $('pages27').innerHTML=(d.offset?btn15('Назад','directoryState27.offset-=30;players27(false)'):'')+(d.rows.length===30?btn15('Далее','directoryState27.offset+=30;players27(false)'):'')
  d.timer=setTimeout(function poll(){
   if(seq!==d.seq||!$('roster27')||!$('modal').open)return
   if(document.hidden||document.activeElement===$('search27').elements[0])d.timer=setTimeout(poll,5000)
   else players27(false)
  },25000)
 }catch(e){if($('rows27'))$('rows27').textContent=e.message}
}
function sendPanel27(index){
 const u=directoryState27.rows[index]
 if(!u)return
 directoryState27.seq++
 const choice=(title,id,labels,values=labels.map((_,i)=>i))=>`<label>${title}<select name="${id}">${labels.map((name,i)=>`<option value="${values[i]}">${name}</option>`).join('')}</select></label>`
 pop6('Выдать награду',`<div class=qa16><div class="between"><button onclick="players27(false)">К игрокам</button><strong id="to27"></strong></div>
 <form id="dispatch27"><div class="qaFields16">${choice('Категория','kind',['Ресурсы','Экипировка','Облики','Питомцы'],['resource','gear','skin','pet'])}<label>Количество<input name=n type=number required min=1 value=1></label></div>
 <div class="qaFields16" id="fields27"></div><div class="qaReceipt16" id="receipt27"></div>
 <div class=barrow><button type=submit class=hot>Подтвердить выдачу</button></div><p role=status id="sent27">Получатель заберёт награду в почте основного профиля.</p></form></div>`)
 $('to27').textContent=u.display
 const form=$('dispatch27'),fields=form.elements
 let id=crypto.randomUUID(),gift
 function review(){
  id=crypto.randomUUID()
  const data=Object.fromEntries(new FormData(form))
  gift=Object.fromEntries(Object.entries(data).map(([k,v])=>[k,k==='kind'?v:Number(v)]))
  fields.n.max=gift.kind==='resource'?(gift.i===13?100:99999):10
  $('receipt27').textContent=u.display+' · '+describe27(gift)
 }
 function change(){
  const k=fields.kind.value
  $('fields27').innerHTML=k==='resource'?choice('Ресурс','i',grants16.map(x=>x[0])):k==='skin'?choice('Облик','i',ids13.map(i=>heroes[i]+' · '+skinColors16[tier17[i]]),ids13):k==='pet'?choice('Спутник','i',pets.slice(3),pets.slice(3).map((_,j)=>j+3)):choice('Комплект','i',collections14.map(c=>c[0]))+choice('Предмет','slot',[...types,'Весь комплект'])+choice('Редкость','grade',rare)+choice('Заточка','plus',Array.from({length:11},(_,i)=>'+'+i))
  review()
 }
 fields.kind.onchange=change;form.oninput=review;change()
 form.onsubmit=async e=>{
  e.preventDefault()
  if(form.dataset.busy)return
  form.dataset.busy='1';for(const f of fields)f.disabled=true
  const status=$('sent27')
  try{
   await request27('/manage/gift',{id,target:u.id,gift})
   status.textContent='Отправлено в почту · '+u.display
   form.querySelector('button').textContent='Отправлено'
  }catch(e){status.textContent=e.message;form.dataset.busy='';for(const f of fields)f.disabled=false}
 }
}
