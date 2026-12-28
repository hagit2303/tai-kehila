
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
$$('.flip').forEach(function(b){b.addEventListener('click',function(){b.classList.toggle('on');b.setAttribute('aria-pressed',b.classList.contains('on'))})});
$$('.filters button').forEach(function(b){b.addEventListener('click',function(){var f=b.dataset.f;$$('.filters button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});$$('.flip[data-tool="cc"]').forEach(function(c){c.classList.toggle('hide',f!=='all'&&c.dataset.cat!==f)})})});
$$('.fold').forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')})});
var toast=$('#toast'),tt;
function show(m){toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},1600)}
$$('[data-copy]').forEach(function(b){b.addEventListener('click',function(){var t=b.parentNode.querySelector('pre').innerText;
 function ok(){b.textContent='הועתק ✓';show('הועתק ✓ עכשיו מדביקים בג׳מיני');setTimeout(function(){b.textContent='העתקה'},1800)}
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(ok,fb)}else fb();
 function fb(){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){show('סמנו והעתיקו ידנית')}a.remove()}
})});
var why={slides:'✨ «שקפים» מתאים ל«מצגת, שקפים» ← bio-slides-wow',sim:'✨ «הדמיה» מתאים ל«אנימציה, סימולציה, הדמיה» ← bio-sim-html',video:'✨ «רילס» מתאים ל«תסריט, סרטון, רילס» ← bio-video-script',none:'🙂 אף סקיל לא מתאים. ג׳מיני פשוט עונה, בלי סקיל.'};
$$('[data-req]').forEach(function(b){b.addEventListener('click',function(){var r=b.dataset.req;$$('[data-req]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});$$('.sk').forEach(function(s){s.classList.toggle('lit',s.dataset.sk===r)});$('.why').textContent=why[r]})});
$$('.yt').forEach(function(b){b.addEventListener('click',function(){var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title=b.getAttribute('aria-label');b.innerHTML='';b.appendChild(f)},{once:true})});

// ---------- router ----------
var legacy={lib:'maagar',library:'maagar',sochnim:'m1',office:'guide/office',dict:'guide/dict',work:'guide/gemini',skills:'guide/skill',agents:'guide/agents',together:'m1/products',top:'home','office-video':'m1/video',omri:'guide/gemini'};
var views=$$('.view'),titles={home:'בית',m1:'מפגש 1',m2:'מפגש 2',meetings:'המפגשים',maagar:'מאגר החומרים',guide:'מדריך למידה',ask:'שאלו שאלה'};
var HOSTQ=/[?&]host=/.test(location.search);
function route(){var r=decodeURIComponent(location.hash.replace(/^#\/?/,''))||(HOSTQ?'maagar':'home');if(legacy[r])r=legacy[r];
 var v=views.filter(function(x){return x.dataset.view===r})[0];if(!v){r='home';v=views[0]}
 views.forEach(function(x){if(x!==v){x.hidden=true;$$('video',x).forEach(function(m){try{m.pause()}catch(e){}})}});v.hidden=false;
 var top=r.split('/')[0],sub=r.split('/')[1]||'';
 var navTop=top==='meetings'?'m1':top;
 $$('[data-nav]').forEach(function(a){var on=a.dataset.nav===navTop;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 $$('[data-sub]',v).forEach(function(a){var on=a.dataset.sub===sub;a.classList.toggle('on',on);if(on){a.setAttribute('aria-current','page');try{a.scrollIntoView({block:'nearest',inline:'center'})}catch(e){}}else a.removeAttribute('aria-current')});
 document.body.dataset.view=top;window.scrollTo(0,0);
 var hd=$('h2',v)||$('h1',v);document.title=(hd&&top!=='home'?hd.textContent.replace(/^[^\u0590-\u05FFA-Za-z0-9]+/,'')+' · ':'')+'TAI בינלוגיה';
 try{v.focus({preventScroll:true})}catch(e){}
 if(top==='ask')chatStart();
 try{document.dispatchEvent(new CustomEvent('tai:route',{detail:{view:r}}))}catch(e){}}
window.addEventListener('hashchange',route);
// ---------- start checklist (this device only) ----------
var KEY='tai-start-v1',st={};try{st=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
$$('#start-list input').forEach(function(c){c.checked=!!st[c.dataset.k];c.addEventListener('change',function(){st[c.dataset.k]=c.checked;try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}})});
// ---------- שאלוגיה: answers from the course question bank, nothing sent anywhere ----------
var QA=window.QA||[],log=$('#chat-log'),chips=$('#chat-chips'),form=$('#chat-form'),inp=$('#chat-in'),started=false;
function norm(t){return (t||'').toLowerCase().replace(/[\u0591-\u05C7]/g,'').replace(/[׳'`״"]/g,'').replace(/ך/g,'כ').replace(/ם/g,'מ').replace(/ן/g,'נ').replace(/ף/g,'פ').replace(/ץ/g,'צ').replace(/[^\u05D0-\u05EAa-z0-9@.\/]+/g,' ').replace(/\s+/g,' ').trim()}
function variants(w){var out=[w],x=w;for(var i=0;i<2;i++){if(x.length>3&&'והבלמשכ'.indexOf(x[0])>=0){x=x.slice(1);out.push(x)}else break}return out}
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;var p=[],i,j;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){var c=[i];for(j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
QA.forEach(function(e){e.nk=e.k.map(norm);e.nq=norm(e.q).split(' ').filter(function(w){return w.length>2})});
var STOP={'מה':1,'זה':1,'איך':1,'את':1,'של':1,'על':1,'אני':1,'יש':1,'לי':1,'אפשר':1,'צריך':1,'עם':1,'מי':1,'אם':1,'או':1,'גם':1,'כל':1,'לא':1,'הוא':1,'היא':1};
function score(q){var nq=norm(q),toks=nq.split(' ').filter(function(w){return w&&!STOP[w]}),tv=[];toks.forEach(function(w){tv=tv.concat(variants(w))});
 return QA.map(function(e){var s=0;e.nk.forEach(function(k){if(!k)return;if(k.indexOf(' ')>0){if((' '+nq+' ').indexOf(' '+k)>=0||nq.indexOf(k)>=0)s+=3;return}
  var best=0;tv.forEach(function(w){if(w===k)best=Math.max(best,2);else if(k.length>=4&&w.length>=4&&(w.indexOf(k)===0||k.indexOf(w)===0))best=Math.max(best,1.5);else if(k.length>=4&&w.length>=4&&lev(w,k)<=(k.length>=7?2:1))best=Math.max(best,1)});s+=best});
  e.nq.forEach(function(w){if(tv.indexOf(w)>=0)s+=.5});return {e:e,s:s}}).sort(function(a,b){return b.s-a.s})}
function bubble(cls,html){var d=document.createElement('div');d.className='bub '+cls;d.innerHTML=html;log.appendChild(d);log.scrollTop=log.scrollHeight;return d}
function esc(t){return t.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function setChips(list){chips.innerHTML='';list.forEach(function(q){var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=q;b.addEventListener('click',function(){ask(q)});chips.appendChild(b)})}
function botSay(html,after){var t=bubble('bot typing','<span></span><span></span><span></span>');setTimeout(function(){t.classList.remove('typing');t.innerHTML=html;log.scrollTop=log.scrollHeight;if(after)after()},450)}
function chatStart(){if(started)return;started=true;botSay('היי, אני <b>שאלוגיה</b> 🧬 שואלים אותי על AI, ג׳מיני, קלוד קוד, סקילים והקורס. אפשר לכתוב שאלה, או לבחור:',function(){setChips(window.QA_CHIPS||[])})}
function ask(q){q=(q||'').trim();if(!q)return;bubble('me',esc(q));chips.innerHTML='';var r=score(q),b=r[0];
 if(!b||b.s<1.5){botSay('את זה עוד אין לי במאגר 🙈 כדאי לשאול את חגית וחגית בקורס. אולי זה נמצא כאן:<div class="ans-links"><a href="#guide">📘 מדריך למידה</a><a href="#m1">📅 מפגש 1</a></div>',function(){setChips(['מה זה סקיל?','מה זה המשרד?','אני לא מבין כלום, מאיפה מתחילים?'])});return}
 var html=esc(b.e.a)+'<div class="ans-links"><a href="#'+b.e.go+'">'+esc(b.e.gl)+' ←</a></div>';
 var alt=r[1]&&r[1].s>=1.5&&r[1].s>=b.s-0.5?r[1].e.q:null;
 botSay(html,function(){var next=[];if(alt)next.push(alt);QA.forEach(function(e){if(next.length<3&&e!==b.e&&e.q!==alt&&e.go.split('/')[0]===b.e.go.split('/')[0]&&next.indexOf(e.q)<0)next.push(e.q)});
  (window.QA_CHIPS||[]).forEach(function(q){if(next.length<3&&q!==b.e.q&&next.indexOf(q)<0)next.push(q)});if(alt)bubble('bot hint','אולי התכוונתם גם: «'+esc(alt)+'»');setChips(next)})}
if(form)form.addEventListener('submit',function(ev){ev.preventDefault();var q=inp.value;inp.value='';ask(q)});
window.__askTAI=ask;
route();

// ---------- next meeting: today / now on Zoom / ended (Israel time) ----------
(function(){var n=document.getElementById('nx-next');if(!n)return;
 function ilDay(t){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jerusalem'}).format(new Date(t))}
 function tick(){var now=Date.now(),s=Date.parse(n.dataset.start),e=Date.parse(n.dataset.end),w=document.getElementById('nx-when');
  var ended=now>=e;n.classList.toggle('live',now>=s&&now<e);n.classList.toggle('ended',ended);
  if(now>=s&&now<e)w.textContent='🔴 עכשיו בזום!';
  else if(ended)w.textContent='התקיים 25.1';
  else{var d=Math.round((Date.parse(ilDay(s))-Date.parse(ilDay(now)))/864e5);w.textContent=d<=0?'היום!':d===1?'מחר':'בעוד '+d+' ימים'}
  document.getElementById('nx-zoom').hidden=ended;document.getElementById('nx-after').hidden=!ended;
  $$('.nx-zstrip').forEach(function(z){z.hidden=now>=Date.parse(z.dataset.end)})}
 tick();setInterval(tick,30000);})();
})();
(function(){var sw=document.querySelectorAll('.toolsw button');if(!sw.length)return;var fl=document.querySelector('#v-guide-dict .filters');
function setTool(tool){sw.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.tool===tool)});
document.querySelectorAll('#v-guide-dict .flip').forEach(function(c){c.classList.toggle('hide',c.dataset.tool!==tool)});
if(fl){fl.hidden=tool!=='cc';fl.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.f==='all')})}
try{localStorage.setItem('dictTool',tool)}catch(e){}}
sw.forEach(function(b){b.addEventListener('click',function(){setTool(b.dataset.tool)})});
var saved='gm';try{saved=localStorage.getItem('dictTool')||'gm'}catch(e){}setTool(saved);})();
