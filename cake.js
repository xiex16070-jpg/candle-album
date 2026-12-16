const cake=document.querySelector('.cake')
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const colors=['#ef5160','#329be8','#ffb525','#20ba9a','#ab75ed']
cake.innerHTML=`<svg viewBox="0 0 600 500" aria-label="草莓奶油生日蛋糕">
<defs>
<linearGradient id="cream"><stop stop-color="#f1ac77"/><stop offset=".26" stop-color="#fff2d3"/><stop offset=".6" stop-color="#fff9e6"/><stop offset="1" stop-color="#efaa75"/></linearGradient>
<linearGradient id="choc" x2="0" y2="1"><stop stop-color="#aa503b"/><stop offset=".5" stop-color="#713023"/><stop offset="1" stop-color="#481d20"/></linearGradient>
<radialGradient id="berry" cx=".32" cy=".28" r=".75"><stop stop-color="#ff9b74"/><stop offset=".5" stop-color="#ff393c"/><stop offset="1" stop-color="#c11630"/></radialGradient>
<linearGradient id="gold"><stop stop-color="#ec8623"/><stop offset=".45" stop-color="#ffdf62"/><stop offset="1" stop-color="#ed8522"/></linearGradient>
<g id="fruit"><path fill="url(#berry)" d="M-23 0Q-32 -18 -10 -49Q0 -65 12 -48Q38 -5 19 3Q0 12 -23 0"/>
${repeat(12,i=>`<ellipse fill="#ffd580" cx="${(i%4-1.5)*(10-Math.floor(i/4)*1.6)}" cy="${-5-Math.floor(i/4)*14-i%2*4}" rx="1.5" ry="2.6"/>`)}
<path d="M-11 -39L-16 -30" stroke="#fff9" stroke-width="5" stroke-linecap="round"/></g>
<g id="swirl" fill="url(#cream)" stroke="#edb483" stroke-width="1"><ellipse cy="-4" rx="28" ry="11"/><path d="M-26 -4C-39 -31 7 -24 -5 -47Q43 -21 19 0Q-4 9 -26 -4"/><path d="M-15 1C-19 -21 18 -18 1 -41Q39 -16 6 3"/></g>
</defs>
<ellipse cx="304" cy="422" rx="259" ry="65" fill="#81523320"/>
<ellipse cx="300" cy="399" rx="264" ry="77" fill="#3667ad"/>
<ellipse cx="300" cy="389" rx="266" ry="77" fill="#abdcff" stroke="#faffff" stroke-width="6"/>
<ellipse cx="300" cy="392" rx="233" ry="62" fill="#639dc8"/>
<path d="M86 213H514V380A214 62 0 0 1 86 380Z" fill="url(#cream)"/>
${[302,355].map(y=>`<path d="M86 ${y}a214 62 0 0 0 428 0v17a214 62 0 0 1 -428 0Z" fill="#f78b77"/><path d="M86 ${y+5}a214 62 0 0 0 428 0" fill="none" stroke="#cb4743" stroke-width="4"/>`).join('')}
${repeat(25,i=>`<use href="#swirl" transform="translate(${85+430*i/24} ${388+59*Math.sqrt(1-(i/12-1)**2)}) scale(.54)"/>`)}
<path fill="url(#choc)" d="M84 208H516V238A216 63 0 0 1 84 238Z"/>
${repeat(13,i=>{let x=98+i*33.6,y=232+61*Math.sqrt(1-(i/6.6-.91)**2),h=[36,15,41,19,55][i%5];return `<rect x="${x-10}" y="${y-11}" width="20" height="${h}" rx="10" fill="#682922"/><path d="M${x-5} ${y}v${h/2}" stroke="#ffa47066" stroke-width="3" stroke-linecap="round"/>`})}
<ellipse cx="300" cy="208" rx="217" ry="69" fill="#84412c" stroke="#ad5f43" stroke-width="3"/>
<ellipse cx="300" cy="202" rx="209" ry="64" fill="#fff2d6"/>
${repeat(45,i=>`<rect x="${112+i*89%367}" y="${185+i*57%49}" width="10" height="4" rx="2" fill="${colors[i%5]}" transform="rotate(${i*47} ${112+i*89%367} ${185+i*57%49})"/>`)}
${repeat(13,i=>`<use href="#${i%2?'swirl':'fruit'}" transform="translate(${101+i*33} ${213+60*Math.sqrt(1-(i/6-1)**2)}) scale(.85)"/>`)}
<g transform="translate(300 355) rotate(-5)"><rect x="-91" y="-39" width="182" height="78" rx="34" fill="#542027" stroke="#e9a052" stroke-width="4"/><text text-anchor="middle" y="22" font-family="Georgia" font-weight="bold" font-size="66" fill="url(#gold)">10</text><text text-anchor="middle" y="9" fill="#ffd768" font-size="26">★　　　　 ★</text></g>
</svg>`+repeat(10,i=>`<button class="candle" style="left:${23+i%5*12+(i>=5?6:0)}%;top:${i<5?36:45}%" aria-label="第 ${i+1} 支蜡烛" aria-pressed="false">
<svg viewBox="0 0 60 130" preserveAspectRatio="none">
<ellipse cx="30" cy="128" rx="16" ry="5" fill="#65211144"/>
<rect x="19" y="56" width="22" height="73" rx="4" fill="${colors[i%5]}"/>
<path stroke="#fff9" stroke-width="7" d="M19 74l22 -12M19 94l22 -12M19 114l22 -12M26 129l15 -9"/>
<path stroke="#fff7" stroke-width="3" d="M23 58v67"/><path stroke="#462328" stroke-width="3" d="M30 58v-12"/>
<g class="flame"><path fill="#ff8618" d="M30 51Q5 45 31 5Q57 45 30 51"/><path fill="#fff68a" d="M30 50Q17 46 30 23Q45 47 30 50"/></g>
</svg></button>`)
