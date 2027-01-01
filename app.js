const $=s=>document.querySelector(s),app=$('#app'),nav=$('nav'),modal=$('#modal'),root=document.documentElement,esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const paths={heart:'M12 21C-9 8 6 -2 12 6C18 -2 33 8 12 21Z',cal:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18M8 14h1m3 0h1m3 0h1m-9 4h1m3 0h1',gift:'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C0 8 6 -4 12 8C18 -4 24 8 12 8Z',bell:'M4 18Q6 15 6 10A6 6 0 0 1 18 10Q18 15 20 18ZM10 21q2 2 4 0M12 2v2',more:'M3 6h18M3 12h18M3 18h18',back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',plus:'M12 4v16M4 12h16',edit:'M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4',star:'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z',photo:'M3 4h18v16H3zM3 17l5-6 5 5 3-4 5 5M14 8h.2',people:'M7 12a4 4 0 1 0 0-8 4 4 0 1 0 0 8M1 21q6-14 12 0M16 5a4 4 0 1 1 0 7m-1 3q6-1 8 6',save:'M3 15v5h18v-5M12 3v13l-5-5m5 5 5-5',gear:'M4 6h4m4 0h8M4 12h10m4 0h2M4 18h2m4 0h10M8 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0M14 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M6 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0'}
const ico=k=>k?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>':''
const heartArt=`<svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg"><defs>
<radialGradient id="rose" cx=".35" cy=".18" r=".83"><stop stop-color="#fff2f7"/><stop offset=".24" stop-color="#ffb6d5"/><stop offset=".69" stop-color="#fb5a9f"/><stop offset=".9" stop-color="#c23384"/><stop offset="1" stop-color="#ff98d9"/></radialGradient>
<radialGradient id="lilac" cx=".37" cy=".27" r=".76"><stop stop-color="#fff5ff"/><stop offset=".35" stop-color="#e6caff"/><stop offset=".8" stop-color="#9964e6"/><stop offset="1" stop-color="#d7b7ff"/></radialGradient>
<linearGradient id="shine" x2=".3" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<g id="h"><path stroke="#ffffff99" stroke-width="2" d="M0-48C-54-118-141-46-80 23Q-48 62-12 83Q0 90 12 83Q55 54 80 23C141-46 54-118 0-48Z"/><path fill="url(#shine)" d="M-83-15C-91-57-48-80-22-54Q-10-45-33-44Q-59-41-67-13Q-80 7-83-15M14-48Q51-84 78-45Q44-56 14-38Z"/></g></defs>
<use href="#h" fill="url(#lilac)" transform="translate(229 116) rotate(16) scale(.85)"/>
<use href="#h" fill="url(#rose)" transform="translate(136 165) rotate(-14)"/>
</svg>`
const pad=n=>('0'+n).slice(-2),iso=(d=new Date())=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),date=s=>new Date(s+'T00:00:00'),fmt=s=>date(s).toLocaleDateString('ru',{day:'numeric',month:'long',year:'numeric'}),days=(a,b=iso())=>Math.round((date(b)-date(a))/86400000)
const elapsed=(a,b=iso())=>{let x=date(a),y=date(b),m=(y.getFullYear()-x.getFullYear())*12+y.getMonth()-x.getMonth(),at=n=>new Date(x.getFullYear(),x.getMonth()+n,Math.min(x.getDate(),new Date(x.getFullYear(),x.getMonth()+n+1,0).getDate()));if(at(m)>y)m--;return [Math.floor(m/12),m%12,days(iso(at(m)),b)]}
const person=i=>({name:'',photo:'',banner:'',color:i?'#bd9aff':'#ff92bd',mood:'',gender:'',birth:'',height:'',sign:''})
const fresh=()=>({version:1,ready:false,p:[person(0),person(1)],items:[],start:iso(),story:{},opt:{color:'#ff98c5',theme:'Система',wall:'Сияние',blur:18,text:100,space:18,zoom:100,x:50,y:50,dim:0,soft:0,effects:true,bubbles:true,orbit:true,cuddle:true,shine:true,snow:0,speed:18,wobble:38,glass:true,lens:true}})
let D=fresh(),db,page='home',step=0,day=iso(),filter='Все',active=0,returnTo='home',draft,phrases=['Ты мой дом'],sw,offline=false,toastTimer,importMode='',temp={},busy=0
const tabs={home:['heart','Мы'],calendar:['cal','История'],gift:['gift','Подарки'],bell:['bell','Напомни'],more:['more','Ещё']}
const fields={about:'Обо мне',pet_name:'Ласковое прозвище',hobby:'Увлечения',food:'Любимая еда',music:'Любимая музыка',flower:'Любимые цветы',gift:'Желанный подарок',dream:'Мечта',love:'Что люблю в половинке'}
const moments={met:'Знакомство',hug:'Первые объятия',kiss:'Первый поцелуй',love:'Признание в любви'}
const signs='Козерог Водолей Рыбы Овен Телец Близнецы Рак Лев Дева Весы Скорпион Стрелец'.split(' ')
function sign(p){let d=date(p.birth),m=d.getMonth();return p.sign||signs[(m+(d.getDate()>=[20,19,21,20,21,21,23,23,23,23,22,22][m]?1:0))%12]||''}
function toast(s){clearTimeout(toastTimer);$('#toast').textContent=s;toastTimer=setTimeout(()=>$('#toast').textContent='',3800)}
function save(){return new Promise((ok,no)=>{let t=db.transaction('data','readwrite');t.oncomplete=ok;t.onabort=()=>no(t.error);t.objectStore('data').put(D,'pair')})}
async function commit(next){try{await save();if(next)go(next);else render();return true}catch(e){alert('Не удалось сохранить данные. Проверь свободное место и сделай копию.');return false}}
function btn(a,t,c='',i=''){return `<button type="button" data-a="${a}" class="btn ${c}">${ico(i)}${t}</button>`}
function round(a,i,t){return `<button type="button" data-a="${a}" class="round" aria-label="${t}">${ico(i)}</button>`}
function line(a,i,t,s=''){return `<button type="button" data-a="${a}" class="line">${ico(i)}<span>${t}${s?'<br><small>'+s+'</small>':''}</span>${ico('next')}</button>`}
function head(t,back='',a=''){return '<header>'+(back?round(back,'back','Назад'):'')+'<h1>'+t+'</h1>'+a+'</header>'}
const field=(k,t,v='',type='text',attrs='')=>`<label>${t}<input name="${k}" type="${type}" value="${esc(v)}" ${attrs}></label>`,sel=(k,t,v,opts)=>`<label>${t}<select name="${k}">${opts.map(o=>'<option '+(o===v?'selected':'')+' value="'+esc(o)+'">'+esc(o||'Не указано')+'</option>').join('')}</select></label>`
const form=(s,l='Сохранить')=>'<form>'+s+'<button class="btn primary">'+l+'</button></form>',card=s=>'<div class="card">'+s+'</div>',pile=s=>'<div class="stack">'+s+'</div>',group=(name,s)=>card('<h2>'+name+'</h2>'+s)
const media=x=>!x?'':x.startsWith('data:video/')?'<video playsinline controls class="media" src="'+esc(x)+'"></video>':'<img class="media" alt="Фото" src="'+esc(x)+'">'
function photo(k,t,x,video=false){temp[k]=x||'';return `<div class="center"><div id="prev${k}">${media(x)}</div><input hidden type=file id="${k}" accept="image/*${video?',video/*':''}" data-pic="${k}"><div class="row">${btn('pick:'+k,t,'','photo')}<button type=button data-a="clear:${k}" id="del${k}" ${x?'':'hidden'}>Убрать</button></div></div>`}
function avatar(p){return `<div class="avatar ${D.opt.orbit?'orbit':''}" style="--c:${p.color};${p.photo?'background-image:url('+p.photo+')':''}">${p.photo?'':esc(p.name.slice(0,1))||ico('photo')}<em>${esc(p.mood)}</em></div>`}
function intro(){
 if(!step)return `<div class="welcome"><button class="hero" data-a="hug" aria-label="Обнимашки">${heartArt}${[[14,30],[80,70],[71,9],[22,80],[87,34],[30,12]].map(([x,y],i)=>'<i style="left:'+x+'%;top:'+y+'%;font-size:'+(i%3*9+14)+'px;animation-delay:-'+i*.3+'s">✦</i>').join('')}</button><div class="brand">Only<b>Us</b></div><h2>Ваша история любви</h2><p>Считайте дни вместе и сохраняйте моменты, которые дороги вам двоим.</p>${btn('start','Начать нашу историю','primary full','heart')}<button data-a="restore" class="sub">Восстановить из копии</button></div><footer>${standalone()?'Данные хранятся на этом устройстве':'<button data-a="install">Как добавить на экран «Домой»?</button>'}</footer>`
 return head(['','Ваш профиль','Ваша половинка','Когда всё началось?'][step],'prev','<small>'+step+' / 3</small>')+(step<3?profileForm(D.p[step-1],true):form(card('<p>Дни будут считаться с этой даты</p><br>'+field('start','Начали встречаться',D.start,'date','required max="'+iso()+'"')),'Начать нашу историю'))
}
function profileForm(p,short=false){
 let base=photo('photo','Выбрать фото',p.photo)+field('name','Имя или ник',p.name,'text','required maxlength=44')+sel('gender','Пол',p.gender,['','Женский','Мужской'])+field('birth','Дата рождения',p.birth,'date','max="'+iso()+'"')+field('city','Город',p.city)+field('height','Рост, см',p.height,'number','min=1 max=300')
 return form(base+(short?'':sel('mood','Настроение',p.mood,['','❤️','🥰','🤗','😴','🤩','🥺','🥲','😡','😘'])+sel('sign','Знак зодиака по выбору',p.sign,['',...signs])+field('color','Цвет профиля',p.color,'color')+photo('banner','Баннер',p.banner)+'<h2>Подробнее</h2>'+Object.entries(fields).map(([k,t])=>field(k,t,p[k])).join('')),short?'Продолжить':'Сохранить')
}
function profile(){
 let p=D.p[active]
 return head('Профиль',returnTo,round('edit','edit','Изменить'))+pile(card((p.banner?'<div class="cover" style="background-image:url('+p.banner+')"></div>':'')+avatar(p)+'<div class="center"><h2>'+esc(p.name)+'</h2><p>'+[p.gender,p.city,p.height&&p.height+' см',sign(p)].filter(Boolean).map(esc).join(' · ')+'</p>'+(p.birth?fmt(p.birth)+' · '+elapsed(p.birth)[0]+' лет':'')+'</div>')+Object.entries(fields).filter(([k])=>p[k]).map(([k,t])=>card('<small>'+t+'</small><h3>'+esc(p[k])+'</h3>')).join('')+btn('edit','Изменить профиль','primary')+btn('exportP','Экспорт профиля')+btn('importP','Импорт профиля'))
}
function time(){let d=new Date(),[y,m,n]=elapsed(D.start);return '<div class="big">'+days(D.start)+'</div>дней вместе<div class="digits">'+[y,m,n,d.getHours(),d.getMinutes(),d.getSeconds()].map((v,i)=>'<div><b>'+(i>2?pad(v):v)+'</b><small>'+['Лет','Мес','Дней','Час','Мин','Сек'][i]+'</small></div>').join('')+'</div>'}
function home(){
 let [a,b]=D.p,up=D.items.filter(e=>e.kind==='bell'&&!e.done).sort(order)[0]
 return head('<span class="brand">Only<b>Us</b></span>','',round('settings','gear','Настройки'))+pile('<div class="pair"><button data-a="profile:0">'+avatar(a)+esc(a.name)+'</button><button data-a="hug" aria-label="Обнимашки" class="hug">'+ico('heart')+'</button><button data-a="profile:1">'+avatar(b)+esc(b.name)+'</button></div><button class="card counter" data-a="dates"><div id="time">'+time()+'</div><small>с '+fmt(D.start)+'</small></button>'+ (up?card(line('bell','bell',esc(up.title),fmt(up.date)+' · '+up.time)):'')+'<div class="grid">'+[['story','heart','Наша история'],['facts','people','О нас'],['zodiac','star','Наши знаки'],['awards','gift','Награды']].map(([k,i,t])=>'<button class="card" data-a="'+k+'">'+ico(i)+t+'</button>').join('')+'</div>'+btn('new:memory','Добавить воспоминание','primary','plus'))
}
const order=(a,b)=>(a.date+a.time).localeCompare(b.date+b.time)
function dates(){return head('Отношения',returnTo)+form(field('start','Начали встречаться',D.start,'date','required max="'+iso()+'"')+Object.entries(moments).map(([k,t])=>field(k,t,D.story[k],'date','max="'+iso()+'"')+(['kiss','love'].includes(k)?sel(k+'By',k==='kiss'?'Кто поцеловал первым':'Кто признался первым',D.story[k+'By'],['',...D.p.map(p=>p.name),'Вместе']):'')).join(''))}
function extra(){
 let [a,b]=D.p,sa=sign(a),sb=sign(b),items=Object.entries(moments).filter(([k])=>D.story[k]).sort(([a],[b])=>D.story[a].localeCompare(D.story[b]))
 if(page==='story')return head('Наша история',returnTo)+pile(card('<small>Начали встречаться</small><h2>'+fmt(D.start)+'</h2>')+items.map(([k,t])=>card('<small>'+fmt(D.story[k])+' · '+days(D.story[k])+' дн. назад</small><h2>'+t+'</h2>'+esc(D.story[k+'By']))).join('')+btn('dates','Изменить даты','primary')+btn('calendar','Все воспоминания'))
 if(page==='awards')return head('Награды',returnTo)+pile([...items.map(([k,t])=>[t,true,D.story[k+'By']||fmt(D.story[k])]),...[7,30,100,365,500,1000].map(n=>[n+' дней вместе',days(D.start)>=n,'']),['Первый подарок',D.items.some(x=>x.kind==='gift'),''],['Первое воспоминание',D.items.some(x=>x.kind==='memory'),'']].map(([t,yes,s])=>card('<div class="row" style="opacity:'+(yes?1:.52)+'">'+ico(yes?'star':'heart')+'<div>'+t+'<br><small>'+esc(s||(yes?'Получено':'Впереди'))+'</small></div></div>')).join(''))
 if(page==='facts')return head('О нас',returnTo)+pile([['Месяцев вместе',elapsed(D.start)[0]*12+elapsed(D.start)[1]],['Разница в росте',a.height&&b.height?Math.abs(a.height-b.height)+' см':'Укажите рост в обоих профилях'],['Разница в возрасте',a.birth&&b.birth?Math.abs(days(a.birth,b.birth))+' дн.':'Укажите даты рождения'],['Часов вместе',days(D.start)*24+new Date().getHours()],['Воспоминаний',D.items.filter(i=>i.kind==='memory').length]].map(([k,t])=>card('<small>'+k+'</small><h2>'+t+'</h2>')).join(''))
 let elements=['Земля','Воздух','Вода','Огонь'],x=signs.indexOf(sa)%4,y=signs.indexOf(sb)%4,key=[x,y].sort().join('')
 let phrases={'00':'Крепкий дом и общие планы.','01':'Мечты получают опору.','02':'Вместе вы умеете заботиться друг о друге.','03':'Смелые идеи встречаются с терпением.','11':'Бесконечные разговоры и идеи.','12':'Ум и чувства учатся друг у друга.','13':'Вместе вы смелее.','22':'Понимаете друг друга без слов.','23':'У вас много чувств. Давайте друг другу время остыть.','33':'Ярко, страстно и никогда не скучно.'}
 return head('Наши знаки',returnTo)+pile(D.p.map((p,i)=>card(line('profile:'+i,'star',esc(p.name),sign(p)||'Выберите знак зодиака'))).join('')+(sa&&sb?card('<h2>'+elements[x]+' + '+elements[y]+'</h2><p>'+phrases[key]+'</p><br>'+['Понимание','Страсть','Быт','Будущее'].map((t,i)=>'<h3>'+t+'</h3><p>'+['Чаще спрашивайте, что другой сейчас чувствует.','Устройте свидание без телефонов.','Договоритесь, кто готовит любимый завтрак.','Выберите место для вашей следующей поездки.'][(i+x+y)%4]+'</p><br>').join('')+'<small>Это для настроения</small>'):''))
}
const holiday={'01-01':'Новый год','01-21':'День объятий','02-14':'День святого Валентина','02-23':'День защитника Отечества','03-08':'Международный женский день','07-06':'День поцелуя','07-08':'День семьи, любви и верности','12-31':'Новогодняя ночь'}
function events(s){let md=s.slice(5);return [holiday[md],s>=D.start&&md===D.start.slice(5)?'Годовщина':'',...D.p.map(p=>p.birth?.slice(5)===md?'День рождения · '+p.name:''),...Object.keys(moments).map(k=>D.story[k]===s?moments[k]:'')].filter(Boolean)}
function calendar(){
 let d=date(day),y=d.getFullYear(),m=d.getMonth(),f=new Date(y,m,1),n=new Date(y,m+1,0).getDate()
 let grid='<div class="cal">'+['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(t=>'<small>'+t+'</small>').join('')+'<span></span>'.repeat((f.getDay()+6)%7)
 for(let i=1;i<=n;i++){let s=iso(new Date(y,m,i));grid+='<button data-a="day:'+s+'" class="'+(s===day?'selected ':'')+(s===iso()?'today ':'')+(events(s).length||D.items.some(e=>e.date===s)?'marked':'')+'">'+i+'</button>'}
 let entries=D.items.filter(e=>e.date===day)
 return head('История','',round('new:memory','plus','Воспоминание'))+pile(card('<div class="bar">'+round('month:-1','back','Предыдущий месяц')+'<button data-a="today">'+d.toLocaleDateString('ru',{month:'long',year:'numeric'})+'</button>'+round('month:1','next','Следующий месяц')+'</div><br>'+grid+'</div>')+'<h2>'+fmt(day)+'</h2>'+events(day).map(t=>card(esc(t))).join('')+entries.map(entry).join('')+btn('new:memory','Добавить воспоминание','primary','plus')+'<h2>Все воспоминания</h2>'+(D.items.filter(e=>e.kind==='memory').sort(order).reverse().map(entry).join('')||'<p>Пока нет воспоминаний</p>'))
}
function entry(e){return card(pile((e.tag?'<span><span class="chip" style="background:'+e.color+'">'+esc(e.tag)+'</span></span>':'')+'<div class="bar"><div><small>'+fmt(e.date)+' '+esc(e.time)+(e.done?' · Завершено':'')+'</small><h2>'+esc(e.title)+'</h2></div>'+round('item:'+e.id,'edit','Изменить')+'</div>'+(e.kind==='gift'?'<p>'+esc([e.from,e.to].filter(Boolean).join(' → '))+'</p>':'')+(e.text?'<div class="note">'+esc(e.text)+'</div>':'')+(e.file?e.file.startsWith('data:video')?media(e.file):'<button data-a="view:'+e.id+'">'+media(e.file)+'</button>':'')+(e.kind==='bell'?'<div class="row">'+btn('done:'+e.id,e.done?'Вернуть':'Завершить')+btn('ics:'+e.id,'В календарь')+'</div>':'')))}
function list(){
 let gift=page==='gift',items=D.items.filter(e=>e.kind===page).sort(order),tags=gift?['Все',...new Set(items.map(e=>e.tag).filter(x=>x&&x!=='Все'))]:['Все','Активные','Готовые']
 if(gift)items.reverse()
 if(!tags.includes(filter))filter='Все'
 let visible=items.filter(e=>filter==='Все'||(gift?e.tag===filter:e.done===(filter==='Готовые')))
 return head(gift?'Подарки':'Напоминания','',round('new:'+page,'plus','Добавить'))+pile('<div class="tabs">'+tags.map((t,i)=>'<button class="'+(filter===t?'active':'')+'" data-a="filter:'+i+'">'+esc(t)+'</button>').join('')+'</div>'+(visible.map(entry).join('')||card('<div class="center"><br>'+ico(page)+'<h3>'+(gift?'Здесь пока нет подарков':'Пока нет напоминаний')+'</h3><br></div>'))+btn('new:'+page,gift?'Подарить':'Добавить напоминание','primary','plus')+(gift?'':line('alerts','bell','Как работают уведомления')))
}
function editor(){
 let e=draft,g=e.kind==='gift',r=e.kind==='bell',title=g?'Подарок':r?'Напоминание':'Воспоминание'
 return head(title,returnTo)+form(field('title',g?'Что это за подарок':'Заголовок',e.title,'text','required maxlength=120')+'<label>Описание<textarea name="text">'+esc(e.text)+'</textarea></label>'+field('date',g?'Когда подарили':'Дата',e.date,'date','required')+(r?field('time','Время',e.time,'time','required'):'')+(g?field('from','От кого',e.from)+field('to','Кому',e.to)+field('tag','Свой тег',e.tag,'text','list="tags"')+'<datalist id="tags">'+[...new Set(['Парное','День рождения','Новый год',...D.items.map(x=>x.tag).filter(Boolean)])].map(x=>'<option>'+esc(x)+'</option>').join('')+'</datalist>'+field('color','Цвет тега',e.color,'color'):'')+photo('file',g?'Добавить фото подарка':'Фото или видео',e.file,!g)+(g?btn('cut','Обрезка фона и обводка'):'')+(r?'<small>Для сигнала при закрытом OnlyUs после сохранения добавь событие в календарь.</small>':''))+(D.items.some(i=>i.id===e.id)?btn('delete','Удалить','full danger'):'')
}
function more(){return head('Ещё')+pile(card(D.p.map((p,i)=>line('profile:'+i,'people',esc(p.name),'Профиль')).join(''))+card(line('story','heart','Наша история')+line('facts','people','О нас')+line('zodiac','star','Знаки зодиака')+line('awards','gift','Награды'))+card(line('settings','gear','Настройки')+line('backup','save','Резервная копия')+line('install','plus','Установка и офлайн')))}
function settings(){return head('Настройки','more')+pile(card(line('dates','heart','Отношения','Дата начала и важные события')+line('style','photo','Оформление','Тема, цвет и размеры')+line('effects','star','Графика','Жидкое стекло и эффекты')+line('alerts','bell','Уведомления')+line('backup','save','Копия и обновления'))+group('О приложении','<p>OnlyUs · веб-версия 1.0</p><p>Автор оригинала — mflv</p><br>Обнимайтесь чаще, говорите тёплые слова и берегите друг друга.')+btn('reset','Начать всё заново','danger'))}
const range=(k,t,min,max)=>field(k,t,D.opt[k],'range','min='+min+' max='+max),toggle=(k,t)=>'<label class="line">'+t+'<input type=checkbox name="'+k+'" '+(D.opt[k]?'checked':'')+'></label>'
function options(){
 let o=D.opt
 return head(page==='style'?'Оформление':'Графика','settings')+form(page==='style'?sel('theme','Тема',o.theme,['Система','Светлая','Тёмная'])+field('color','Цвет приложения',o.color,'color')+range('text','Размер текста',95,119)+range('space','Размер элементов',12,25)+sel('wall','Обои',o.wall,['Сияние','Закат','Боке','Волны','Своё фото','Без обоев'])+photo('wallPic','Своё фото',o.wallPic)+range('zoom','Размер фото',100,240)+range('x','Сдвиг по горизонтали',0,100)+range('y','Сдвиг по вертикали',0,100)+range('soft','Размытие',0,16)+range('dim','Затемнение',0,85):sel('preset','Качество и скорость',o.preset||'Своё',['Своё','Авто','Баланс','Красота','Скорость'])+card(toggle('glass','Жидкое стекло')+toggle('lens','Линза навигации')+toggle('shine','Мигающие огоньки')+toggle('garland','Гирлянда')+toggle('orbit','Орбиты в профиле')+toggle('cuddle','Обнимашки')+toggle('effects','Сердечки и конфетти')+toggle('bubbles','Летающие пузыри'))+range('blur','Сила размытия',0,38)+range('snow','Снежинки',0,45)+range('wobble','Изменчивость формы пузырей',15,50)+range('speed','Время полёта пузырей, сек',5,40)+btn('shake','Включить реакцию на тряску на этот сеанс'))
}
const standalone=()=>navigator.standalone||matchMedia('(display-mode: standalone)').matches
function backup(){return head('Копия и обновления','settings')+pile(card('<p>Профили, фото, записи и настройки хранятся на этом устройстве. При удалении приложения или очистке данных они могут исчезнуть. Сохрани копию в «Файлы». В ней нет пароля.</p>')+btn('export','Сохранить копию','primary','save')+btn('restore','Восстановить из копии')+card('<h3>'+(offline?'Доступно офлайн':'Офлайн-режим пока не готов')+'</h3><p>Версия 1.0</p>')+btn('update','Проверить обновление'))}
function alerts(){return head('Уведомления','settings')+pile(card('<p>OnlyUs проверяет время при открытии и пока работает. Когда iOS приостанавливает приложение, новых сигналов от него не будет. При следующем открытии увидишь пропущенные напоминания.</p>')+btn('notify','Разрешить и проверить','primary')+card('<h3>Когда приложение закрыто</h3><p>В напоминании нажми «В календарь». Открой файл .ics и добавь событие с сигналом. Проверь оповещение в Календаре. Оно хранится отдельно и может синхронизироваться через твой аккаунт календаря. Изменения в OnlyUs его не меняют.</p>')+btn('bell','К напоминаниям'))}
function theme(o=D.opt){
 root.classList.toggle('light',o.theme==='Светлая'||o.theme==='Система'&&matchMedia('(prefers-color-scheme: light)').matches)
 root.style.fontSize=o.text+'%'
 for(let [k,v] of Object.entries({pink:o.color,blur:(o.glass?o.blur:0)+'px',space:o.space+'px',speed:o.speed+'s',wobble:o.wobble+'%'}))root.style.setProperty('--'+k,v)
 nav.style.backdropFilter=o.lens?'blur(26px) saturate(170%)':'none'
 let back=$('#back'),wall={'Без обоев':'var(--base)','Закат':'linear-gradient(#854ba4,#f69696,#6c457a)','Боке':'radial-gradient(circle at 22% 14%,#f796b2,transparent 35%),radial-gradient(circle at 80% 62%,#8870d6,transparent 45%),var(--base)','Волны':'repeating-radial-gradient(ellipse at 120% 20%,#796ed477,transparent 26%,#8bd1ff66 42%),var(--base)'}[o.wall]
 back.style.background=o.wall==='Своё фото'&&o.wallPic?'url('+o.wallPic+') '+o.x+'% '+o.y+'% / cover':wall||''
 back.style.transform='scale('+o.zoom/100+')';back.style.transformOrigin=o.x+'% '+o.y+'%';back.style.filter='blur('+o.soft+'px) brightness('+(1-o.dim/100)+')'
 let stars=''
 function make(n,c,a){for(let i=0;i<n;i++){let w=a*(.4+Math.random());stars+='<i class="'+c+'" style="left:'+Math.random()*100+'%;'+(!c?'top:'+Math.random()*100+'%;':'')+'width:'+w+'px;height:'+w+'px;animation-delay:-'+Math.random()*20+'s"></i>'}}
 if(o.shine)make(50,'',2.2);if(o.bubbles)make(o.wall==='Боке'?26:9,'float',18);make(o.snow,'snow',5)
 if(o.garland)for(let i=0;i<24;i++)stars+='<i style="background:'+['pink','gold','aqua'][i%3]+';left:'+i*4.3+'%;width:6px;height:6px;top:'+(7+8*Math.sin(i))+'px;animation-delay:-'+i%5+'s"></i>'
 $('#sky').innerHTML=stars
}
function render(){
 temp={};nav.hidden=!D.ready;app.className=D.ready?'':'intro'
 nav.innerHTML=Object.entries(tabs).map(([k,[i,t]])=>'<button data-a="'+k+'" class="'+(page===k?'active':'')+'">'+ico(i)+t+'</button>').join('')
 app.innerHTML=D.ready?({home,profile,edit:()=>head('Изменить профиль','profile')+profileForm(D.p[active]),dates,story:extra,awards:extra,zodiac:extra,facts:extra,calendar,gift:list,bell:list,editor,more,settings,style:options,effects:options,alerts,backup}[page])():intro()
}
function go(k){
 if(k==='style'||k==='effects'||page==='style'||page==='effects')theme()
 if(['story','facts','awards','zodiac','dates','editor'].includes(k)&&!['editor','dates'].includes(page))returnTo=page==='story'?'home':page
 if(k==='gift'||k==='bell')filter='Все'
 page=k;render();window.scrollTo(0,0);app.animate([{opacity:.35,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:240})
}
function readOptions(f){
 let o={...D.opt,...Object.fromEntries(new FormData(f))}
 for(let input of f.elements){if(input.type==='range')o[input.name]=+input.value;if(input.type==='checkbox')o[input.name]=input.checked}
 return {...o,...temp}
}
app.oninput=e=>{
 if(D.ready&&['style','effects'].includes(page)){
 let f=e.target.form
 if(!f)return
 if(page==='effects'){
 if(e.target.name==='preset'){let fast=e.target.value==='Скорость';if(fast||e.target.value!=='Своё'){for(let k of ['glass','shine','orbit','bubbles','lens'])f.elements[k].checked=!fast;f.elements.blur.value=fast?0:e.target.value==='Красота'?32:16;f.elements.snow.value=e.target.value==='Красота'?15:0}}
 else f.elements.preset.value='Своё'
 }
 theme(readOptions(f))
 }
}
app.onsubmit=async ev=>{
 ev.preventDefault();if(busy)return toast('Подожди, фото ещё загружается')
 let f=ev.target,x=Object.fromEntries(new FormData(f))
 if(('name' in x&&!x.name.trim())||('title' in x&&!x.title.trim()))return toast('Заполни название')
 if(!D.ready){
 if(step<3){Object.assign(D.p[step-1],x,temp);step++;go('home');return}
 D.start=x.start;D.ready=true;navigator.storage?.persist?.().catch(()=>{});theme();await commit('home');return
 }
 if(page==='edit'){Object.assign(D.p[active],x,temp);return commit('profile')}
 if(page==='dates'){D.start=x.start;delete x.start;D.story=x;return commit(returnTo)}
 if(page==='editor'){
 let e={...draft,...x,...temp}
 if(e.kind==='bell'&&!e.done&&new Date(e.date+'T'+e.time)<=new Date())return toast('Это время уже прошло')
 if(e.time!==draft.time||e.date!==draft.date)e.notified=false
 D.items=[e,...D.items.filter(a=>a.id!==e.id)]
 if(e.kind==='memory')day=e.date
 return commit(e.kind==='memory'?'calendar':e.kind)
 }
 D.opt=readOptions(f);theme();return commit('settings')
}
function show(html){modal.innerHTML=pile(html+btn('close','Закрыть'));modal.showModal()}
function hug(x=innerWidth/2,y=innerHeight*.36){
 toast(phrases[Math.floor(Math.random()*phrases.length)])
 if(D.opt.cuddle){app.classList.add('cuddle');setTimeout(()=>app.classList.remove('cuddle'),1000)}
 if(D.opt.effects)for(let i=0;i<20;i++){let el=document.createElement('b');el.textContent=i%3?'♥':'✦';el.className='particle';el.style.cssText='left:'+x+'px;top:'+y+'px;--x:'+(Math.random()-.5)*310+'px;--y:-'+(50+Math.random()*220)+'px;font-size:'+(10+Math.random()*23)+'px';document.body.append(el);setTimeout(()=>el.remove(),1400)}
}
let lastShake=0
function shake(e){let a=e.acceleration;if(a&&Math.hypot(a.x,a.y,a.z)>18&&Date.now()-lastShake>1500){lastShake=Date.now();hug()}}
async function output(name,data,type='application/json'){
 let file=new File([data],name,{type})
 if(standalone()&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if(e.name==='AbortError')return}}
 let a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function ics(e){
 let dt=e.date.replaceAll('-','')+'T'+e.time.replace(':','')+'00'
 output('OnlyUs.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//OnlyUs//RU','BEGIN:VEVENT','UID:'+e.id+'@onlyus','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART:'+dt,'DURATION:PT15M','SUMMARY:'+e.title.replace(/[,;\\\r\n]/g,' '),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:OnlyUs','TRIGGER:PT0S','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n'),'text/calendar')
}
document.onclick=async ev=>{
 let b=ev.target.closest('[data-a]');if(!b)return
 let [k,v]=b.dataset.a.split(':'),e=D.items.find(x=>x.id===v)
 try{switch(k){
 case 'install':return show('<h2>OnlyUs на iPhone</h2><p>Открой ссылку в Safari, нажми «Поделиться» → «На экран Домой». Включи «Открывать как веб-приложение» и нажми «Добавить».</p><p>Сначала открой иконку с интернетом, затем создай профили. Данные Safari и установленной версии могут храниться отдельно.</p><h3>'+(offline?'Офлайн-режим готов здесь':'Для офлайн-режима дождись загрузки')+'</h3>')
 case 'close':return modal.close()
 case 'start':step=1;return go('home')
 case 'prev':step--;return go('home')
 case 'profile':if(v!==undefined){active=+v;returnTo=page==='home'?'home':'more'}go('profile');return
 case 'hug':return hug(ev.clientX,ev.clientY)
 case 'pick':return $('#'+v).click()
 case 'clear':return setPic(v,'')
 case 'cut':return crop()
 case 'new':{let d=new Date(Date.now()+3600000);draft={kind:v,id:crypto.randomUUID(),date:v==='bell'?iso(d):v==='memory'&&page==='calendar'?day:iso(),time:v==='bell'?pad(d.getHours())+':'+pad(d.getMinutes()):'',from:D.p[0].name,to:D.p[1].name,color:D.opt.color};return go('editor')}
 case 'item':draft={...e};return go('editor')
 case 'delete':if(confirm('Удалить запись?')){D.items=D.items.filter(i=>i.id!==draft.id);await commit(returnTo)}return
 case 'done':e.done=!e.done;e.notified=false;return commit()
 case 'view':return show(media(e.file))
 case 'day':day=v;return render()
 case 'month':{let d=date(day);d.setDate(1);d.setMonth(d.getMonth()+Number(v));day=iso(d);return render()}
 case 'today':day=iso();return render()
 case 'filter':filter=b.textContent;return render()
 case 'export':return await output('OnlyUs-'+iso()+'.json',JSON.stringify(D))
 case 'exportP':return await output('OnlyUs-profile.json',JSON.stringify({profile:D.p[active]}))
 case 'importP':case 'restore':importMode=k;$('#importer').click();return
 case 'reset':if(confirm('Удалить оба профиля, фотографии, даты и все записи без возможности отмены?')){D=fresh();step=0;theme();await commit('home')}return
 case 'ics':return ics(e)
 case 'shake':if(!window.DeviceMotionEvent||DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()!=='granted')return toast('Нет доступа к датчику');window.addEventListener('devicemotion',shake);return toast('Реакция включена до закрытия')
 case 'notify':if(!window.Notification||!sw)return toast('Запусти OnlyUs с экрана «Домой» и проверь доступ');if(await Notification.requestPermission()!=='granted')return toast('Нет разрешения на уведомления');await sw.showNotification('OnlyUs',{body:'Проверка уведомлений',icon:'192.png'});return
 case 'update':if(!sw||!navigator.onLine)return toast('Нужно подключение к сети');await sw.update();return toast(sw.installing?'Обновление загружается. Затем открой приложение заново.':'Новых версий не найдено')
 default:go(k)
 }}catch(err){console.error(err);toast('Не удалось выполнить действие. Проверь доступ в Safari.')}
}
function setPic(k,x){temp[k]=x;$('#prev'+k).innerHTML=media(x);$('#del'+k).hidden=!x;$('#'+k).value='';if(k==='wallPic'){let f=$('form');f.elements.wall.value=x?'Своё фото':'Сияние';theme(readOptions(f))}}
function readFile(f){return new Promise((ok,no)=>{let r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)})}
app.onchange=async ev=>{
 let el=ev.target,k=el.dataset.pic,f=el.files?.[0];if(!k||!f)return
 busy++
 try{
 if(f.size>30*1024*1024)return toast('Выбери файл до 30 МБ')
 let data=await readFile(f)
 if(f.type.startsWith('image/')){
 let im=new Image();im.src=data;await im.decode()
 let canvas=document.createElement('canvas'),s=Math.min(1,1600/Math.max(im.width,im.height));canvas.width=im.width*s;canvas.height=im.height*s
 canvas.getContext('2d').drawImage(im,0,0,canvas.width,canvas.height);data=canvas.toDataURL('image/jpeg',.87)
 }else if(!f.type.startsWith('video/')||k!=='file')throw Error()
 if(el.isConnected)setPic(k,data)
 }catch{toast('Не удалось открыть файл')}finally{busy--}
}
async function crop(){
 if(!temp.file)return toast('Сначала выбери фото подарка')
 let im=new Image();im.src=temp.file;await im.decode()
 show('<h2>Обведите предмет</h2><canvas></canvas>'+field('strength','Сила обрезки фона',0,'range','min=0 max=100')+btn('undoCut','Отменить обводку')+btn('applyCut','Сохранить','primary'))
 let c=$('canvas'),ctx=c.getContext('2d',{willReadFrequently:true}),s=Math.min(1,900/Math.max(im.width,im.height)),w=c.width=Math.round(s*im.width),h=c.height=Math.round(s*im.height),points=[],drawing=false
 let slider=modal.querySelector('input')
 function draw(final=false){
 ctx.clearRect(0,0,w,h);ctx.save()
 if(points.length>2){ctx.beginPath();for(let [x,y] of points)ctx.lineTo(x,y);ctx.closePath();if(final)ctx.clip()}
 ctx.drawImage(im,0,0,w,h);ctx.restore()
 if(points.length>2&&!final){ctx.strokeStyle='hotpink';ctx.lineWidth=4;ctx.stroke()}
 if(+slider.value){let img=ctx.getImageData(0,0,w,h),a=img.data,[r,g,b]=a
 for(let n=0;n<a.length;n+=4)if((a[n]-r)**2+(a[n+1]-g)**2+(a[n+2]-b)**2<(slider.value*2.3)**2)a[n+3]=0
 ctx.putImageData(img,0,0)}
 }
 draw();slider.oninput=()=>draw()
 c.onpointerdown=e=>{drawing=true;c.setPointerCapture(e.pointerId);points=[]}
 c.onpointermove=e=>{if(drawing){points.push([e.offsetX*w/c.clientWidth,e.offsetY*h/c.clientHeight]);draw()}}
 c.onpointerup=c.onpointercancel=()=>drawing=false
 modal.querySelectorAll('button').forEach(b=>{if(b.dataset.a==='close')return;b.onclick=e=>{e.stopPropagation();if(b.dataset.a==='undoCut'){points=[];draw()}else{draw(true);setPic('file',c.toDataURL());modal.close()}}})
}
async function android(file){
 const data=new Uint8Array(await file.arrayBuffer()),v=new DataView(data.buffer),u=i=>v.getUint32(i,true),h=i=>v.getUint16(i,true),dec=new TextDecoder(),entries=new Map()
 let end=data.length-22
 while(end>=0&&u(end)!==0x06054b50)end--
 if(end<0)throw Error()
 let pos=u(end+16),total=0
 for(let n=0;n<h(end+10);n++){
 if(u(pos)!==0x02014b50||(total+=u(pos+24))>135000000)throw Error()
 let key=dec.decode(data.slice(pos+46,pos+46+h(pos+28))).split('/').pop(),p=u(pos+42),a=p+30+h(p+26)+h(p+28),chunk=new Blob([data.slice(a,a+u(pos+20))])
 if(h(pos+10)===8)chunk=await new Response(chunk.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob()
 if(chunk.size!==u(pos+24))throw Error()
 entries.set(key,chunk);pos+=46+h(pos+28)+h(pos+30)+h(pos+32)
 }
 let one=importMode==='importP',raw=JSON.parse(await entries.get(one?'profile.json':'prefs.json').text()),p=Object.fromEntries(Object.entries(raw).map(([k,v])=>[k,v?.v??v]))
 let pic=async key=>{let f=entries.get(key);if(!f)return '';let b=new Uint8Array(await f.slice(0,12).arrayBuffer());return readFile(f.slice(0,f.size,b[0]===137?'image/png':b[0]===82?'image/webp':b[4]===102?'video/mp4':'image/jpeg'))}
 let dt=x=>{if(!x)return '';if(/^\d{4}-\d\d-\d\d$/.test(x))return x;if(/^\d{2}\.\d{2}\.\d{4}$/.test(x))return x.split('.').reverse().join('-');if(+x)return iso(new Date(+x<1e6?+x*86400000:+x));return ''}
 let out=fresh()
 for(let i=1;i<=2;i++){
 let a=out.p[i-1],get=(k,s)=>p[k+i]??p[k+'_'+i]??p[i+'_'+k]??p['p'+i+'_'+k]??p[s+i]??(one?p[k]:'')
 for(let [k,s] of Object.entries({name:'n',height:'h',city:'c',gender:'g'}))a[k]=String(get(k,s)||'')
 a.birth=dt(get('birth','b'));a.photo=await pic('a'+i+'.img');a.banner=await pic('banner'+i+'.img')
 for(let k in fields)a[k]=String(get(k,k)||'')
 if(one){if(!a.name)throw Error();return {profile:a}}
 }
 out.start=dt(p.start);out.ready=true
 for(let k in moments)out.story[k]=dt(p['d_'+k])
 for(let [key,kind] of Object.entries({mem:'memory',gifts:'gift',rem:'bell'})){
 for(let it of JSON.parse(p[key]||'[]')){
 let d=kind==='memory'?it.d:it.w,when=new Date(+d)
 out.items.push({kind,id:crypto.randomUUID(),title:String(it.t||'Запись'),date:dt(d),text:kind==='memory'?'':String(it.d||''),tag:String(it.g||''),color:'#ff98c5',file:await pic(it.f),done:!!it.x,time:kind==='bell'?pad(when.getHours())+':'+pad(when.getMinutes()):''})
 }}
 return out
}
function valid(x){
 const color=s=>/^#[0-9a-f]{6}$/i.test(s),pic=s=>!s||typeof s==='string'&&/^data:(image\/(png|webp|jpeg)|video\/[a-z0-9+.-]+);base64,[a-z0-9+/=]+$/i.test(s),day=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&iso(date(s))===s
 let profile=p=>typeof p.name==='string'&&p.name.trim()&&color(p.color)&&pic(p.photo)&&pic(p.banner)&&(!p.birth||day(p.birth))
 if(importMode==='importP')return x.profile&&profile(x.profile)
 return x.ready===true&&x.version===1&&x.p.length===2&&x.p.every(profile)&&day(x.start)&&x.start<=iso()&&x.story&&Object.keys(moments).every(k=>!x.story[k]||day(x.story[k]))&&color(x.opt.color)&&pic(x.opt.wallPic)&&Object.entries(fresh().opt).every(([k,v])=>typeof x.opt[k]===typeof v&&(typeof v!=='number'||x.opt[k]>=0&&x.opt[k]<=300))&&x.opt.snow<=45&&x.opt.text>=90&&x.opt.text<=125&&x.items.every(e=>['memory','gift','bell'].includes(e.kind)&&/^[a-f0-9-]{36}$/.test(e.id)&&typeof e.title==='string'&&day(e.date)&&pic(e.file)&&(!e.tag||color(e.color))&&(e.kind!=='bell'||/^\d\d:\d\d$/.test(e.time)))
}
$('#importer').onchange=async e=>{
 let f=e.target.files[0];e.target.value='';if(!f)return
 try{
 let zip=f.name.toLowerCase().endsWith('.zip'),x=zip?await android(f):JSON.parse(await f.text())
 if(!valid(x))throw Error()
 if(!confirm((zip?'Частичный импорт из Android. Некоторые поля и вложения могут не перенестись. ':'')+(importMode==='importP'?'Заменить профиль?':'Заменить все данные? Записей в копии — '+x.items.length)))return
 let old=D
 D=importMode==='importP'?{...D,p:D.p.map((p,i)=>i===active?x.profile:p)}:x
 try{await save()}catch(err){D=old;throw err}
 step=0;theme();go(importMode==='importP'?'profile':'home');toast('Данные восстановлены')
 }catch{toast('Не получилось открыть копию. Проверь формат файла.')}
}
function check(){
 if(!D.ready||document.hidden)return
 if($('#time'))$('#time').innerHTML=time()
 let due=D.items.filter(e=>e.kind==='bell'&&!e.done&&!e.notified&&new Date(e.date+'T'+e.time)<=new Date())
 if(due.length){let body=due.map(e=>e.title).join(' · ');toast('Время пришло! '+body)
 if(sw&&window.Notification?.permission==='granted')sw.showNotification('OnlyUs',{body,icon:'192.png'}).catch(()=>{})
 due.forEach(e=>e.notified=true);save().catch(()=>toast('Ошибка сохранения'))}
}
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(r=>{sw=r;offline=true;if(page==='backup')render()}).catch(()=>toast('Офлайн-режим недоступен'))
fetch('./love.json').then(r=>r.json()).then(x=>phrases=x).catch(()=>{})
let req=indexedDB.open('onlyus',1)
req.onupgradeneeded=()=>req.result.createObjectStore('data')
req.onerror=()=>app.textContent='Не удалось открыть локальное хранилище. Проверь разрешения Safari.'
req.onsuccess=()=>{
 db=req.result;let r=db.transaction('data').objectStore('data').get('pair')
 r.onsuccess=()=>{D=r.result||fresh();theme();render();check();setInterval(check,1000);document.addEventListener('visibilitychange',check)}
 r.onerror=req.onerror
}
