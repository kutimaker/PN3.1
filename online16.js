let netTimer16,netLast16=0,netView16=0
function network16(page=0){
 clearTimeout(netTimer16);netView16=page
 if(testing16)return pop6('Тестовый профиль','<p>Тестовые вещи не участвуют в сетевых боях и торговле. Для онлайна откройте основной профиль.</p>'+profileButton16())
 if(location.protocol==='file:')return pop6('Онлайн',guideNet16())
 if(!localStorage.getItem('pn3-online16'))return pop6('Онлайн · новый профиль','<div class=note16>Герой арены · '+heroes[g.hero]+'<p>Сетевые реликвии, монеты и рейтинг хранятся отдельно. Профиль привязан к этому браузеру.</p><input maxlength=18 id=nick16 placeholder="Имя игрока"> '+btn15('Войти',"net16('join',{name:$('nick16').value.trim(),hero:g.hero})",true)+'</div>')
 pop6('Онлайн · подключение','<div id=net16>Загрузка…</div>');net16()
}
function guideNet16(){return '<div class=note16>Для сетевой игры запустите <code>node server16.cjs</code> в папке репозитория и откройте <a style="color:#ffcf77" href="http://127.0.0.1:3160/">сервер игры</a>. Все участники должны открыть один и тот же сервер. Локальную кампанию можно проходить без сети.</div>'}
async function net16(cmd='state',data={}){
 if(testing16)return
 clearTimeout(netTimer16)
 const seq=++netLast16
 try{
 const reply=await fetch('/play',{method:'POST',headers:{'Content-Type':'application/json','X-PN3':localStorage.getItem('pn3-online16')||''},body:JSON.stringify({cmd,...data})})
 const result=await reply.json()
 if(result.token)localStorage.setItem('pn3-online16',result.token)
 if(seq!==netLast16||!$('modal').open||!$('net16')&&!$('nick16'))return
 if(result.error){$('notice').textContent=result.error;return}
 const {p,m,c,players,market,guilds}=result
 const relics=['Опал · урон','Метеорит · броня','Янтарь · лечение','Оникс · заряд']
 const action=(label,cmd,args={},disabled=false)=>btn15(label,"net16('"+cmd+"',"+JSON.stringify(args).replaceAll('"','&quot;')+")",false,disabled)
 const panes=[['Рейтинг','network16(0)',netView16===0],['Гильдия','network16(1)',netView16===1],['Рынок','network16(2)',netView16===2]]
 let body=''
 if(m){
 const mine=m.turn===p.id
 body=`<h2>${mine?'Ваш ход':'Ход соперника'} · ${Math.max(0,Math.ceil((m.deadline-Date.now())/1000))} с</h2><div class=eventgrid16>${m.names.map((n,k)=>`<div class=event16>${sprite(m.heroes[k])}<b>${n} · ${m.hp[k]} HP · ${m.mana[k]} ✧</b></div>`).join('')}</div><div class=barrow>${['Удар +1','Щит +1',legends[p.hero][1],book[p.hero][1]].map((n,k)=>action(n,'turn',{k,id:m.id,step:m.log.length},!mine||k===3&&m.mana[m.ids.indexOf(p.id)]<3)).join('')}</div>${m.log.slice(-4).join(' · ')} ${action('Сдаться','surrender')}`
 }else if(netView16===0){
 body='<p>Сезон '+result.season+' · рейтинг обновляется раз в четыре недели</p>'+players.map((u,k)=>`<div class=skinrow16><b>${k+1}. ${u.name}</b>${heroes[u.hero]} · ${u.score}${u.id===p.id?'Вы':action(u.online?'Вызвать':'Не в сети','invite',{id:u.id},!u.online||!u.free)}</div>`).join('')
 }else if(netView16===1){
 body=c?`<h2>${c.name} · рейд ${c.level}</h2>${players.filter(u=>u.clan===c.name).map(u=>u.name+' · '+(c.hits[u.id]||0)+' ударов').join(' / ')}<p>Страж · ${c.hp} HP. Один удар в 5 секунд. Участникам по 30 монет и реликвии.</p>${action('Атаковать','raid')}`:`<input id="clan16" placeholder="Имя гильдии" maxlength=18> ${btn15('Основать',"net16('clan',{name:$('clan16').value})")}<p>${guilds.map(name=>action('Вступить · '+name,'clan',{name})).join(' ')}</p>`
 }else{
 body='<h3>Мои реликвии</h3>'+p.items.map((n,k)=>`<div class=skinrow16>${relics[k]} × ${n}${action(p.worn===k?'Снять':'Надеть','wear',{k},!n)}${action('Продать за 15','sell',{k,price:15},!n||p.worn===k)}</div>`).join('')+'<h3>Предложения игроков</h3>'+market.map(o=>`<p>${o.name} · ${relics[o.k]} ${action(o.owner===p.id?'Снять лот':'Купить · '+o.price,'buy',{id:o.id})}</p>`).join('')
 }
 const invite=p.invite&&!m&&p.invite.until>Date.now()?action('Принять вызов · '+p.invite.name,'accept'):''
 const scroll=$('modal').scrollTop
 pop6('Сеть · '+p.name+' · '+p.gold+' ◉',portal15(m?[]:panes,'<div class="note16" id="net16">'+invite+' '+(p.msg||'')+body+'</div>'))
 $('modal').scrollTop=scroll
 netTimer16=setTimeout(function tick(){if($('modal').open&&$('net16')){if(document.activeElement?.id==='clan16')netTimer16=setTimeout(tick,1500);else net16()}},2000)
 }catch{if($('modal').open)$('notice').textContent='Сервер недоступен. Проверьте подключение.'}
}
