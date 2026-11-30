import {reportText,shareReport,saveReportImage} from './voyage-report.mjs?v=image1';
import {createReportImage} from './report-image.mjs?v=image1';
import {PLANET_GUIDE} from './planet-guide.mjs';
import {PLANETS} from './expedition.js';
import {topics} from './game.js';
import {createScene} from './space-scene.js';
import {createFlightSequence} from './flight-sequence.mjs?v=home1';
import {RARITY,createRareVoyage,startRareClock,rareTime,tickRare,submitRare,completeRareFlight,rareItem,beginRareReturn,completeRareReturn,knowledgeRank} from './rare-voyage.mjs?v=home1';
const $=s=>document.querySelector(s);
const title=id=>id==='mixed'?'Grand Tour':topics[id].title;
const number=n=>new Intl.NumberFormat('en',{maximumFractionDigits:1}).format(n);
export function createRareUI({onStamp=()=>{},onBack=()=>{}}={}){
 let active=false,game=null,ticker=null,scrollY=0,optionKey='',ended=false;
 const root=$('.quiz-universe'),scene=createScene($('#planet-scene'));
 const restoredSelectors=['#end-flight','.year-label','#inventory .item[data-item="scan"] small','#inventory .item[data-item="warp"] small','#inventory .kit-tip','#inventory .item[data-item="scan"] b','#inventory .item[data-item="warp"] b'];
 const originalText=Object.fromEntries(restoredSelectors.map(s=>[s,$(s).textContent]));
 const cinema=document.createElement('div');cinema.className='flight-cinema-hud';cinema.innerHTML='<div class="cinema-top"><span>TOUCHLINE / FLIGHT SEQUENCE</span><button id="cinema-home" type="button">Go back home</button><button id="skip-flight" type="button">Skip flight</button></div><div class="cinema-destination"><span id="cinema-phase">ENGINES READY</span><h2 id="cinema-planet"></h2><p id="cinema-planet-tag"></p><p id="cinema-planet-fact"></p><a id="cinema-planet-source" target="_blank" rel="noopener">Planet facts · NASA ↗</a></div><div class="cinema-discovery" role="status" aria-live="polite"><span>DISCOVERY RATING</span><strong id="cinema-tier"></strong><p id="cinema-answer"></p><b id="cinema-miles"></b><small id="cinema-rank"></small><small class="cinema-method">Curated game rating · Not player statistics</small></div>';
 root.append(cinema);
 const landscape=document.createElement('div');landscape.className='launch-landscape';landscape.setAttribute('aria-hidden','true');landscape.innerHTML='<div class="atmosphere-glow"></div><div class="cloud-layer cloud-one"></div><div class="cloud-layer cloud-two"></div><div class="earth-horizon"><div class="earth-ground"></div></div>';root.prepend(landscape);
 const sky=document.createElement('div');sky.className='sky-destinations';sky.setAttribute('aria-label','Destinations in the sky');sky.innerHTML=PLANETS.map((p,i)=>`<button type="button" class="sky-planet sky-${i}" data-stop="${i}" aria-label="About ${p.name}"><div class="planet ${p.id}"></div><span>${p.name}</span><small>UNEXPLORED</small></button>`).join('');root.append(sky);
 const profile=document.createElement('aside');profile.className='sky-profile';profile.setAttribute('aria-live','polite');profile.innerHTML='<span id="profile-tag"></span><h3 id="profile-name"></h3><p id="profile-fact"></p><a id="profile-source" target="_blank" rel="noopener">NASA ↗</a>';root.append(profile);
 let selectedPlanet=-1;
 function showPlanet(index){const planet=PLANETS[index],guide=PLANET_GUIDE[planet.id];selectedPlanet=index;$('#profile-tag').textContent=guide.tag;$('#profile-name').textContent=planet.name;$('#profile-fact').textContent=guide.fact;$('#profile-source').href=guide.source;sky.querySelectorAll('button').forEach((node,i)=>node.classList.toggle('highlighted',i===index));}
 sky.querySelectorAll('button').forEach((node,i)=>{node.addEventListener('click',()=>showPlanet(i));node.addEventListener('mouseenter',()=>showPlanet(i));node.addEventListener('focus',()=>showPlanet(i));});
 const telemetry=document.createElement('div');telemetry.className='journey-telemetry';telemetry.innerHTML='<span id="journey-stage">EARTH · LAUNCH SITE</span><strong id="journey-distance">0 <small>STAR MILES</small></strong><span id="journey-clock">05:00 remaining</span><span class="journey-origin">DISTANCE FROM EARTH · GAME UNITS</span>';root.append(telemetry);
 const guidance=document.createElement('p');guidance.className='tool-guidance';guidance.id='tool-guidance';guidance.textContent='Stuck? Use a hint or skip. One of each per voyage.';$('#inventory').before(guidance);document.querySelectorAll('#inventory [data-item]').forEach(b=>b.setAttribute('aria-describedby','tool-guidance'));
 const last=document.createElement('p');last.className='rare-last';last.hidden=true;$('.question-card').insertBefore(last,$('.question-bottom'));
 function message(value,error=false){$('#feedback').textContent=value;$('#feedback').classList.toggle('error',error);}
 const flow=createFlightSequence({onPhase(phase,payload){
  root.dataset.flightPhase=phase;
  if(payload.returnHome){
   root.classList.toggle('cinematic-flight',phase!=='idle');root.classList.toggle('returning-home',phase!=='idle');document.body.classList.toggle('is-cinematic',phase!=='idle');
   $('#cinema-home').hidden=phase!=='idle';$('#skip-flight').textContent='Skip return';
   $('#cinema-phase').textContent=({returning:'HOMEWARD BOUND',descending:'DESCENDING · THROUGH THE CLOUDS',landed:'EARTH · WELCOME HOME'})[phase]||'';
   $('#cinema-planet').textContent='Earth';$('#cinema-planet-tag').textContent='BACK WHERE IT ALL BEGAN';$('#cinema-planet-fact').textContent='Your discoveries are safe. Your voyage report is ready on landing.';$('#cinema-planet-source').hidden=true;
   if(phase==='returning'){$('#cinema-tier').textContent='RETURN TO EARTH';$('#cinema-answer').textContent=game.stamps.length+(game.stamps.length===1?' planet discovered':' planets discovered');$('#cinema-miles').textContent=number(game.miles)+' star miles';$('#cinema-rank').textContent=knowledgeRank(game);$('#skip-flight').focus({preventScroll:true});}
   return;
  }
  $('#cinema-home').hidden=false;$('#skip-flight').textContent='Skip flight';$('#cinema-planet-source').hidden=false;
  root.classList.toggle('cinematic-flight',phase!=='idle');document.body.classList.toggle('is-cinematic',phase!=='idle');
  if(phase==='launch'){
   const result=payload.result;scrollY=window.scrollY;
   $('#cinema-planet').textContent=result.planet.name;const guide=PLANET_GUIDE[result.planet.id];$('#cinema-planet-tag').textContent=guide.tag;$('#cinema-planet-fact').textContent=guide.fact;$('#cinema-planet-source').href=guide.source;$('#cinema-tier').textContent=result.label;
   $('#cinema-answer').textContent=result.answer+(result.assisted?' · Assisted answer':'');
   $('#cinema-miles').textContent='+'+number(result.miles)+' star miles';$('#cinema-rank').textContent='Knowledge rank: '+knowledgeRank(game);
   root.style.setProperty('--discovery-color',RARITY[result.tier].color);
   $('#skip-flight').focus({preventScroll:true});
  }
  $('#cinema-phase').textContent=({launch:'EARTH · ENGINES IGNITED',travel:payload.earthLaunch?'LIFTOFF · LEAVING THE GROUND':'CROSSING THE STARFIELD',atmosphere:'ASCENDING · THROUGH THE ATMOSPHERE',space:'SPACE · EARTH FALLS AWAY',reveal:'ORBIT ESTABLISHED'})[phase]||'';
  if(phase==='idle')window.scrollTo({top:scrollY,behavior:'instant'});
 }});
 $('#skip-flight').onclick=()=>flow.skip();
 $('#cinema-home').onclick=returnHome;
 window.addEventListener('keydown',e=>{if(active&&flow.active&&e.key==='Escape'){e.preventDefault();flow.skip();}});
 function intercept(selector,event,handler){$(selector).addEventListener(event,e=>{if(!active)return;e.preventDefault();e.stopImmediatePropagation();handler(e);},true);}
 intercept('#answer-form','submit',()=>answer($('#answer').value));
 intercept('#back','click',()=>{const topic=game.topic;stop();$('#flight').hidden=true;$('#lobby').hidden=false;onBack(topic);});
 intercept('#end-flight','click',returnHome);
 intercept('#restart','click',()=>start(game.topic));
 intercept('#depart','click',()=>{});
 intercept('#share','click',()=>sendReport(false));
 const copyButton=document.createElement('button');copyButton.id='copy-report';copyButton.className='secondary';copyButton.textContent='Copy report';copyButton.hidden=true;$('#share').after(copyButton);copyButton.onclick=()=>sendReport(true);
 const saveButton=document.createElement('button');saveButton.id='save-report-image';saveButton.className='secondary';saveButton.textContent='Save image';saveButton.hidden=true;$('#share').after(saveButton);
 let reportImage=null,previewUrl=null;
 const preview=document.createElement('details');preview.className='report-image-preview';preview.hidden=true;const previewTitle=document.createElement('summary');previewTitle.textContent='Preview share image';const previewImage=document.createElement('img');previewImage.alt='Your Football Odyssey voyage report as a shareable image';preview.append(previewTitle,previewImage);$('#history').before(preview);
 saveButton.onclick=()=>{if(!reportImage){prepareReportImage();return;}saveReportImage(reportImage);shareStatus.textContent='PNG download started. Share it from your photos or downloads.';};
 async function prepareReportImage(){
  const session=game;reportImage=null;$('#share').disabled=true;saveButton.disabled=true;saveButton.textContent='Preparing image…';
  try{const file=await createReportImage(session,title(session.topic),location.href);if(!active||game!==session)return;
   reportImage=file;if(previewUrl)URL.revokeObjectURL(previewUrl);previewUrl=URL.createObjectURL(file);previewImage.src=previewUrl;preview.hidden=false;$('#share').disabled=false;saveButton.disabled=false;saveButton.textContent='Save image';
  }catch{if(!active||game!==session)return;saveButton.disabled=false;saveButton.textContent='Retry image';shareStatus.textContent='The image could not be prepared. Retry, or use Copy report.';}
 }
 const shareStatus=document.createElement('p');shareStatus.className='report-share-status';shareStatus.setAttribute('role','status');shareStatus.hidden=true;$('.result-actions').after(shareStatus);
 async function sendReport(copyOnly){
  const session=game;
  try{let outcome;if(copyOnly){await navigator.clipboard.writeText(reportText(game,title(game.topic),location.href));outcome='copied';}else{if(!reportImage)return;outcome=await shareReport(reportImage);}
   if(!active||game!==session)return;shareStatus.textContent=outcome==='saved'?'PNG download started. This browser cannot share images directly.':outcome==='shared'?'Report image shared. Invite someone on a voyage.':outcome==='copied'?'Report copied. Paste it into your favourite chat.':'';
  }catch{if(!active||game!==session)return;shareStatus.textContent='Select and copy your report below.';const manual=document.createElement('textarea');manual.className='report-manual';manual.readOnly=true;manual.value=reportText(game,title(game.topic),location.href);shareStatus.replaceChildren(document.createTextNode('Select and copy your report below.'),manual);manual.focus();manual.select();}
 }
 function returnHome(){
  if(!active||!game||game.status==='returning'||game.status==='finished')return;
  const session=game,pending=game.pending;flow.cancel();
  if(!beginRareReturn(game,Date.now()))return;
  if(pending)onStamp(game.topic,pending.planet);
  flow.start({returnHome:true,reducedMotion:window.matchMedia('(prefers-reduced-motion: reduce)').matches}).then(outcome=>{
   if(!active||game!==session||outcome.reason==='cancelled')return;
   completeRareReturn(game,Date.now());root.dataset.journey='0';root.classList.add('home-arrived');render();$('#result').scrollIntoView({block:'start',behavior:'instant'});$('#result-title').tabIndex=-1;$('#result-title').focus({preventScroll:true});
  });render();
 }

 document.querySelectorAll('[data-item]').forEach(button=>button.addEventListener('click',e=>{if(!active)return;e.preventDefault();e.stopImmediatePropagation();if(flow.active||!rareItem(game,button.dataset.item,Date.now()))return;$('#answer').value='';if(button.dataset.item==='scan')message('Pick a hint below. This answer earns half the star miles.');if(button.dataset.item==='warp')message('Prompt swapped. Your distance is safe. Skip used.');if(button.dataset.item==='battery')message('Time Cell connected: +60 seconds.');render();$('.question-card').scrollIntoView({block:'center'});if(button.dataset.item==='scan')$('#scan-options button')?.focus({preventScroll:true});else $('#answer').focus({preventScroll:true});},true));
 function updateOptions(){const signature=JSON.stringify(game.options);if(signature===optionKey)return;optionKey=signature;const options=$('#scan-options');options.replaceChildren();options.hidden=!game.options;if(game.options)for(const value of game.options){const b=document.createElement('button');b.type='button';b.textContent=value;b.onclick=()=>answer(value);options.append(b);}}
 function updateScene(){
  let stamps=[...game.stamps];if(game.pending)stamps.push(game.pending.planet.id);
  const preview={status:stamps.length?'docked':'playing',reason:game.reason,stamps,correct:stamps.length*5};scene.update(preview);
  if(game.reason==='returned'){$('.scene-caption').textContent='Earth · Welcome home';$('.scene-progress').textContent='VOYAGE COMPLETE';return;}
  if(!stamps.length){$('.scene-caption').textContent='Your first destination: Mercury';$('.scene-progress').textContent='READY FOR DISCOVERY';}
  else{$('.scene-caption').textContent=PLANETS[stamps.length-1].name+' · '+number(game.miles)+' star miles explored';$('.scene-progress').textContent='KNOWLEDGE RANK: '+knowledgeRank(game).toUpperCase();}
 }
 function render(){
  if(!active||!game)return;tickRare(game,Date.now());const playing=game.status==='playing'&&!flow.active;
  $('#answer').disabled=!playing;$('#submit').disabled=!playing;$('.play-layout').inert=!playing;$('.play-layout').setAttribute('aria-hidden',String(!playing));
  $('#end-flight').disabled=game.status==='returning'||game.status==='finished';$('#arrival').hidden=true;$('#classic-skip').hidden=true;$('#inventory').hidden=false;
  $('#flight').classList.toggle('flight-finished',game.status==='finished');
  $('#score').textContent=game.correct;$('#score-total').textContent=' / 5';$('#landed').textContent=game.stamps.length;
  const seconds=rareTime(game,Date.now());$('#timer').textContent=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;$('#timer').classList.toggle('urgent',seconds<=45);$('#journey-clock').textContent=$('#timer').textContent+' remaining';
  if(playing){const q=game.question;$('#question-category').textContent=topics[q.topic].title;$('#question-number').textContent=`Discovery ${game.correct+1} / 5 · ${number(game.miles)} star miles`;
   $('#question-year').textContent=String(game.correct+1).padStart(2,'0');$('.year-label').textContent='OPEN PROMPT';$('#question-text').textContent=({"ucl-any": "European Cup / UCL winner", "ucl-modern": "UCL winner · since 1993", "ucl-century": "UCL winner · since 2000", "ucl-original": "European Cup winner · before 1993", "ucl-repeat": "A club with 2+ European titles", "ucl-single": "A club with exactly 1 European title", "ucl-england": "An English European champion", "ucl-eighties": "European Cup winner · 1980s", "ucl-nineties": "European champion · 1990s", "ucl-noughties": "UCL winner · 2000–2009", "ucl-tens": "UCL winner · 2010–2019", "ballon-any": "A Ballon d’Or winner", "ballon-century": "Ballon d’Or winner · since 2000", "ballon-original": "Ballon d’Or winner · before 2000", "ballon-repeat": "A multiple Ballon d’Or winner", "ballon-single": "A one-time Ballon d’Or winner", "wc-any": "A World Cup champion", "wc-repeat": "A nation with 2+ World Cups", "wc-before": "World Cup winner · before 2000", "wc-century": "World Cup winner · since 2000", "wc-europe": "A European World Cup champion", "wc-south-america": "A South American World Cup champion", "wc-modern": "World Cup winner · since 1990", "wc-twentieth": "World Cup winner · 20th century", "ballon-eighties": "Ballon d’Or winner · 1980s", "ballon-nineties": "Ballon d’Or winner · 1990s", "ballon-noughties": "Ballon d’Or winner · 2000–2009", "ballon-sixties": "Ballon d’Or winner · 1960s", "ballon-seventies": "Ballon d’Or winner · 1970s", "ballon-recent": "Ballon d’Or winner · since 2021"})[q.id]||q.text;
   $('#question-note').textContent=q.note||'One name. Go beyond the obvious.';$('#answer').placeholder=topics[q.topic].placeholder;$('#data-source').href=q.source;
  }
  const destination=PLANETS[Math.min(game.correct,4)];$('#destination').textContent='Next stop: '+destination.name;
  $('#distance').textContent=flow.active?'In transit · Timer paused':'One correct answer = one planet';$('#map-status').textContent=flow.active?'In transit':'Ready for discovery';
  $('#route-caption').textContent=`${game.stamps.length} / 5 planets · ${number(game.miles)} star miles`;
  $('#ship').style.left=(game.correct/5*100)+'%';$('#route-fill').style.width=(game.correct/5*100)+'%';
  document.querySelectorAll('.planet-node').forEach((node,i)=>{node.classList.toggle('reached',game.stamps.includes(PLANETS[i].id));node.querySelector('.node-lock').textContent=game.stamps.includes(PLANETS[i].id)?'✓':'○';});
  for(const item of ['scan','warp','battery']){const button=document.querySelector(`[data-item="${item}"]`);$('#count-'+item).textContent=game.inventory[item]||'Used';if(item!=='battery')button.setAttribute('aria-label',(item==='scan'?'Hint':'Skip')+' · '+game.inventory[item]+' remaining');button.disabled=!playing||game.inventory[item]<=0||(item==='scan'&&!!game.options);}
  const stage=game.reason==='returned'?0:Math.min(game.stamps.length,5);if(!flow.active&&root.dataset.journey!==String(stage))showPlanet(Math.min(stage,4));root.dataset.journey=String(stage);
  $('#journey-stage').textContent=['EARTH · LAUNCH SITE','ASCENDING · CLOUD LAYER','ATMOSPHERE · EDGE OF EARTH','SPACE · BEYOND THE BLUE','DEEP SPACE · NEW WORLDS','OUTER WORLDS · VOYAGE COMPLETE'][stage];
  $('#journey-distance').innerHTML=number(game.miles)+' <small>STAR MILES</small>';
  sky.querySelectorAll('.sky-planet').forEach((node,i)=>{node.classList.toggle('visited',i<stage);node.classList.toggle('next',i===stage);node.querySelector('small').textContent=i<stage?'DISCOVERED':i===stage?'NEXT STOP':'UNEXPLORED';});
  updateScene();updateOptions();if(game.status==='finished'&&!ended)report();
 }
 function answer(value){
  if(!active||flow.active||game.status!=='playing')return;const session=game,result=submitRare(game,value,Date.now());
  if(!result.ok){message(result.reason==='repeated'?'You have already used that answer. Find another one.':result.reason==='inactive'?'This voyage has ended.':'Not in this prompt’s verified answer bank. Check the clue or try another.',true);$('#answer').select();render();return;}
  $('#answer').value='';last.hidden=false;last.textContent=`${result.answer} · ${result.label} · +${number(result.miles)} star miles${result.assisted?' · Assisted':''}`;
  const promise=flow.start({arrival:true,earthLaunch:game.correct===1,result,reducedMotion:window.matchMedia('(prefers-reduced-motion: reduce)').matches});render();
  promise.then(outcome=>{if(!active||game!==session||outcome.reason==='cancelled')return;completeRareFlight(game,Date.now());onStamp(game.topic,result.planet);render();if(game.status==='playing'){message(`${result.label} discovery! You reached ${result.planet.name}. Try another angle on the next prompt.`);$('.question-card').classList.remove('question-return');void $('.question-card').offsetWidth;$('.question-card').classList.add('question-return');$('#answer').focus({preventScroll:true});}else $('#result').scrollIntoView({block:'center'});});
 }
 function report(){
  ended=true;clearInterval(ticker);$('#result').hidden=false;copyButton.hidden=false;saveButton.hidden=false;shareStatus.hidden=false;shareStatus.textContent='';$('#result').classList.add('voyage-report');$('#result-title').textContent=game.reason==='returned'?'Welcome home, explorer.':game.reason==='complete'?'Five planets. Your own path through the stars.':'Your voyage, mapped in discoveries.';
  $('#result-copy').textContent=`${number(game.miles)} star miles · ${game.correct}/5 planets · Knowledge rank: ${knowledgeRank(game)}. Rarity is a curated game rating, not a player percentile or a measure of intelligence.`;
  let card=$('#report-summary');if(!card){card=document.createElement('div');card.id='report-summary';$('#result-copy').after(card);}card.replaceChildren();
  const score=document.createElement('div');score.className='report-score';const value=document.createElement('strong');value.textContent=number(game.miles);const label=document.createElement('span');label.textContent='STAR MILES EXPLORED';score.append(value,label);
  const rank=document.createElement('p');rank.className='report-rank';rank.textContent=knowledgeRank(game)+' · '+title(game.topic);const route=document.createElement('div');route.className='report-route';route.setAttribute('aria-label','Planets discovered');
  for(const planet of PLANETS){const stop=document.createElement('span');stop.className='report-stop'+(game.stamps.includes(planet.id)?' discovered':'');const globe=document.createElement('i');globe.className='planet '+planet.id;const name=document.createElement('b');name.textContent=planet.name;const state=document.createElement('small');state.textContent=game.stamps.includes(planet.id)?'DISCOVERED':'NEXT VOYAGE';stop.append(globe,name,state);route.append(stop);}card.append(score,rank,route);
  $('#restart').textContent='Discover another route';$('#share').textContent='Share report';const history=$('#history');history.replaceChildren();
  for(const result of game.history){const row=document.createElement('div');row.className='history-row correct';const left=document.createElement('span');left.textContent=result.planet.name+' · '+result.answer;const right=document.createElement('span');right.textContent=`${result.label} / +${number(result.miles)} star miles`;row.append(left,right);history.append(row);}
  prepareReportImage();
 }
 function stop(){active=false;reportImage=null;if(previewUrl)URL.revokeObjectURL(previewUrl);previewUrl=null;previewImage.removeAttribute('src');preview.hidden=true;preview.open=false;saveButton.hidden=true;$('#share').disabled=false;flow.cancel();clearInterval(ticker);root.classList.remove('cinematic-flight','returning-home','home-arrived');copyButton.hidden=true;shareStatus.hidden=true;$('#report-summary')?.remove();$('#result').classList.remove('voyage-report');document.body.classList.remove('open-sky-active');document.body.classList.remove('is-cinematic');delete root.dataset.flightPhase;last.hidden=true;$('.play-layout').inert=false;$('.play-layout').removeAttribute('aria-hidden');document.querySelectorAll('#inventory [data-item]').forEach(b=>b.removeAttribute('aria-label'));for(const[s,value]of Object.entries(originalText))$(s).textContent=value;}
 function start(topic){
  stop();active=true;document.body.classList.add('open-sky-active');game=createRareVoyage(topic);startRareClock(game,Date.now());optionKey='';ended=false;selectedPlanet=-1;delete root.dataset.journey;
  $('#lobby').hidden=true;$('#flight').hidden=false;$('#flight').className='rare-mode';$('#result').hidden=true;$('#arrival').hidden=true;$('#answer').value='';last.hidden=true;
  $('#end-flight').textContent='Go back home';$('#flight-topic').textContent=title(topic);$('#flight-mode').textContent='Rare Answers · One discovery, one planet';$('#inventory .item[data-item="scan"] b').textContent='Hint';$('#inventory .item[data-item="warp"] b').textContent='Skip';$('#inventory .item[data-item="scan"] small').textContent='Show up to 3 valid answers · Half reward';$('#inventory .item[data-item="warp"] small').textContent='Swap the prompt without losing progress';
  $('#planet-nodes').replaceChildren();PLANETS.forEach((p,i)=>{const node=document.createElement('div');node.className='planet-node';node.style.left=((i+1)*20)+'%';node.innerHTML=`<div class="planet ${p.id}"></div><span>${p.name}</span><span class="node-lock">○</span>`;$('#planet-nodes').append(node);});
  message('Start on Earth. Answer to ascend.');root.classList.remove('hint-intro');void root.offsetWidth;root.classList.add('hint-intro');render();ticker=setInterval(render,250);$('#flight').scrollIntoView({block:'start'});$('#answer').focus({preventScroll:true});
 }
 return {start,stop,get active(){return active;}};
}
