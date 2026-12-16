const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const music=$('audio'), sound=$('#sound'), viewer=$('#viewer'),paper=$('#paper'), nav=$('nav'),flying=$('#flying')
const paint=['#ff6651','#ffca39','#4980dc','#47bfa3']
$('#decor').innerHTML=`<svg style="top:0;left:0;width:min(55vw,650px)" viewBox="0 0 600 120"><path d="M-20 0Q269 126 590 -30" fill="none" stroke="#374361" stroke-width="2.5"/>
${repeat(9,i=>`<path transform="translate(${i*64+10} ${10+22*i-3.35*i*i}) rotate(${20-6*i})" d="M-25 0H25L0 57Z" fill="${paint[i%4]}"/>`)}</svg>
<svg class="side" style="bottom:6%;left:1%;width:21vw" viewBox="0 0 300 180"><path d="M-5 104C86 218 173 85 89 91S95 226 210 60" fill="none" stroke="#3865ae" stroke-width="3" stroke-dasharray="9 8"/><use href="#plane" x="190" y="8"/></svg>
<svg class="side" style="right:5%;bottom:6%;width:7vw" viewBox="0 0 110 90"><path d="M5 55Q37 3 39 44T70 38T96 39" fill="none" stroke="#429d86" stroke-width="8" stroke-linecap="round"/></svg>`+
repeat(37,i=>`<i style="left:${(i*43+6)%99}%;top:${i%3===0?i*7%14+2:i%3===1?84+i*11%15:i%2?i%11:89+i%10}%;background:${paint[i%4]};width:${i%3?7:11}px;height:${i%3?17:11}px;border-radius:${i%3?2:10}px;transform:rotate(${i*63}deg);animation-delay:-${i*.25}s"></i>`)
let stage=0,index=0,timer,launching=false
const names=['封面','生日信','相册','蛋糕','祝福']
nav.innerHTML='<button aria-label="上一页">‹</button>'+names.map(n=>`<button aria-label="${n}"><i></i></button>`).join('')+'<button aria-label="下一页">›</button>'
all('nav button').forEach((b,i)=>b.onclick=()=>go(i===0?stage-1:i===6?stage+1:i-1))
function go(n){
 if(n<0||n>4||launching)return
 stage=n
 all('section').forEach((s,i)=>s.hidden=i!==n)
 nav.hidden=!n
 all('nav button').forEach((b,i)=>b.setAttribute('aria-current',i===n+1))
 nav.lastElementChild.disabled=n===4
 clearInterval(timer)
 if(n===2)slide(0)
 if(n===3)resetCake()
 scrollTo(0,0)
}
music.volume=.45
music.onplay=music.onpause=()=>{sound.setAttribute('aria-pressed',!music.paused);sound.setAttribute('aria-label',music.paused?'播放音乐':'暂停音乐')}
let chosen=false
function beginMusic(e){
 if(!chosen && music.paused && !sound.contains(e?.target||null))music.play().catch(()=>{})
}
beginMusic()
for(const event of ['click','keydown','touchend','WeixinJSBridgeReady']){
 document.addEventListener(event,beginMusic,true)
}
sound.onclick=()=>{chosen=true;music.paused?music.play().catch(()=>{}):music.pause()}
$('#open').onclick=()=>{if(launching)return;if(!chosen)music.play().catch(()=>{})
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return go(1)
 launching=true
 $('.cover').classList.add('opening')
 setTimeout(()=>{launching=false;$('.cover').classList.remove('opening');go(1)},500)}
all('[data-next]').forEach(b=>b.onclick=()=>go(stage+1))
$('#retry').onclick=()=>go(3)
$('#again').onclick=()=>go(0)
const photos=[[0,'树荫下的小小读书家'],[5,'下雨也挡不住探险家'],[10,'在字里行间合个影'],[7,'这一串，真香！'],[1,'戴上耳机，进入我的世界'],[3,'今天大厨掌勺'],[8,'吃饭时间到！'],[9,'抱住满怀的喜气'],[11,'窗边的小小少年'],[2,'笑起来，眼睛弯弯'],[6,'双份的耶，双倍的快乐'],[4,'一起去看更大的世界']]
const thumbs=$('.thumbs')
thumbs.innerHTML=photos.map(([id,title])=>`<button aria-label="${title}"><img loading="lazy" src="${id}.jpg" alt=""></button>`).join('')
function slide(i){
 index=(i+photos.length)%photos.length
 const [id,title]=photos[index]
 $('.snap i').className='toon boy s'+Math.floor(index/4)+' q'+index%4
 $('.snap b').textContent=['再读一页！','冒雨出发！','挥毫一笔','烤串分你一串！','音乐响起来','大厨登场！','开饭啦！','送你一束花','窗外有晴天','笑眯眯','耶！再来一个','跟我走吧！'][index]
 $('#zoom img').src=$('#viewer img').src=id+'.jpg'
 $('.album figcaption').textContent=(index+1)+' / 12　'+title
 all('.thumbs button').forEach((b,j)=>b.setAttribute('aria-current',index===j))
 const b=thumbs.children[index]
 thumbs.scrollLeft=b.offsetLeft-thumbs.offsetLeft-thumbs.clientWidth/2+b.clientWidth/2
 clearInterval(timer)
 if(!viewer.open&&stage===2)timer=setInterval(()=>slide(index+1),4800)
}
all('.thumbs button').forEach((b,i)=>b.onclick=()=>slide(i))
$('#prev').onclick=$('#viewer button:nth-of-type(2)').onclick=()=>slide(index-1)
$('#next').onclick=$('#viewer button:last-child').onclick=()=>slide(index+1)
$('#zoom').onclick=()=>{clearInterval(timer);viewer.showModal()}
viewer.onclose=()=>slide(index)
$('#viewer button').onclick=()=>viewer.close()
let start
for(const el of [viewer,$('.slides')]){
 el.ontouchstart=e=>start=e.touches[0].clientX
 el.ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>45)slide(index-Math.sign(dx))}
}
const candles=all('.candle'),light=$('#light')
function count(){return candles.filter(c=>c.getAttribute('aria-pressed')==='true').length}
function refresh(){
 const n=count()
 $('#hint').textContent=n===10?'烛光亮齐啦，许个愿吧！':`轻点蜡烛，把它点亮　${n} / 10`
 light.textContent=n===10?'许个愿吧':'全部点亮'
}
function resetCake(){candles.forEach(c=>c.setAttribute('aria-pressed',false));refresh()}
candles.forEach(c=>c.onclick=()=>{if(launching)return;c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')!=='true');refresh();if(count()===10)paper.showModal()})
light.onclick=()=>{if(launching)return;if(count()===10)return paper.showModal();candles.forEach(c=>c.setAttribute('aria-pressed',true));refresh()}
$('form button').onclick=()=>paper.close()
$('form').onsubmit=e=>{
 e.preventDefault();paper.close();$('textarea').value='';launching=true
 resetCake();$('#hint').textContent='愿望出发啦！';light.style.visibility='hidden';flying.hidden=false
 setTimeout(()=>{launching=false;flying.hidden=true;light.style.visibility='';go(4)
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)for(let i=0;i<65;i++){
 const bit=document.createElement('i')
 bit.style.cssText=`position:fixed;top:-20px;left:${Math.random()*100}%;width:10px;height:17px;background:${paint[i%4]};pointer-events:none`
 document.body.append(bit)
 bit.animate([{transform:'none'},{transform:'translate(5vw,110vh) rotate(700deg)'}],{duration:1800+Math.random()*2000,delay:Math.random()*500}).onfinish=()=>bit.remove()
 }
 },1700)
}
document.onkeydown=e=>{
 if(paper.open||launching)return
 const dir=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0
 if(dir){if(viewer.open)slide(index+dir);else if(!stage&&dir===1)$('#open').click();else go(stage+dir)}
 if(e.code==='Space'&&e.target===document.body&&!viewer.open){e.preventDefault();stage?go(stage+1):$('#open').click()}
}


