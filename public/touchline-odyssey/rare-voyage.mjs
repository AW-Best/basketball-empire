import {topics,normalize} from './game.js';
import {PLANETS,shuffle} from './expedition.js';
export const RARITY={common:{label:'Common',points:25,miles:250,color:'#a9c8dc'},uncommon:{label:'Uncommon',points:50,miles:500,color:'#b9dfb4'},rare:{label:'Rare',points:75,miles:750,color:'#e8cc87'},deep:{label:'Deep Cut',points:100,miles:1000,color:'#e5b1ed'}};
const clubCommon=['Real Madrid','Barcelona','Liverpool','Bayern Munich','Manchester United','Manchester City','Chelsea','Paris Saint-Germain','AC Milan','Inter'];
const clubUncommon=['Ajax','Juventus','Porto','Benfica','Borussia Dortmund'];
const clubDeep=['Hamburg','Red Star Belgrade','Steaua București'];
const playerCommon=['Lionel Messi','Cristiano Ronaldo','Ronaldo','Ronaldinho','Kaká','Zinédine Zidane','Luka Modrić','Karim Benzema','Rodri','Harry Kane','Ousmane Dembélé'];
const playerUncommon=['Johan Cruyff','Franz Beckenbauer','Marco van Basten','Michel Platini','George Best','Roberto Baggio','Luís Figo','Michael Owen','Andriy Shevchenko','Fabio Cannavaro','Rivaldo','George Weah'];
const playerDeep=['Josef Masopust','Omar Sívori','Flórián Albert','Allan Simonsen','Ihor Belanov','Oleh Blokhin','Jean-Pierre Papin'];
function tierFor(topic,name){if(topic==='ucl')return clubCommon.includes(name)?'common':clubUncommon.includes(name)?'uncommon':clubDeep.includes(name)?'deep':'rare';if(topic==='ballon')return playerCommon.includes(name)?'common':playerUncommon.includes(name)?'uncommon':playerDeep.includes(name)?'deep':'rare';return ['Brazil','Argentina','France','Germany'].includes(name)?'common':['Italy','Spain'].includes(name)?'uncommon':name==='England'?'rare':'deep';}
function entries(topic){const map=new Map();for(const row of topics[topic].rows){if(!map.has(row.answer))map.set(row.answer,{id:topic+':'+row.answer,name:row.answer,aliases:row.aliases,years:[],tier:tierFor(topic,row.answer)});map.get(row.answer).years.push(row.year);}return [...map.values()];}
export const BANKS=Object.fromEntries(Object.keys(topics).map(topic=>[topic,entries(topic)]));
function prompt(id,topic,text,filter,note=''){return {id,topic,text,source:topics[topic].source,note,answers:BANKS[topic].filter(filter)};}
const all=()=>true,hasYear=(from,to)=>a=>a.years.some(y=>y>=from&&y<=to);
const englishClubs=['Manchester United','Liverpool','Nottingham Forest','Aston Villa','Chelsea','Manchester City'];
const europeanNations=['Italy','Germany','England','France','Spain'];
const southAmericanNations=['Brazil','Argentina','Uruguay'];
export const PROMPTS=[
 prompt('ucl-any','ucl','Name a club that has won the European Cup or Champions League.',all,'Any winning club since 1956 counts.'),
 prompt('ucl-modern','ucl','Name a club that has won the Champions League since 1993.',hasYear(1993,2026),'The renamed Champions League era only.'),
 prompt('ucl-century','ucl','Name a club that has won the Champions League since 2000.',hasYear(2000,2026)),
 prompt('ucl-original','ucl','Name a club that won the European Cup before 1993.',hasYear(1956,1992)),
 prompt('ucl-repeat','ucl','Name a club with at least two European Cup / Champions League titles.',a=>a.years.length>=2),
 prompt('ucl-single','ucl','Name a club with exactly one European Cup / Champions League title.',a=>a.years.length===1,'Title counts include both eras, through 2026.'),
 prompt('ucl-england','ucl','Name an English club that has won the European Cup or Champions League.',a=>englishClubs.includes(a.name)),
 prompt('ucl-eighties','ucl','Name a club that won the European Cup in the 1980s.',hasYear(1980,1989)),
 prompt('ucl-nineties','ucl','Name a club that won the European Cup or Champions League in the 1990s.',hasYear(1990,1999)),
 prompt('ucl-noughties','ucl','Name a club that won the Champions League between 2000 and 2009.',hasYear(2000,2009)),
 prompt('ucl-tens','ucl','Name a club that won the Champions League between 2010 and 2019.',hasYear(2010,2019)),
 prompt('ballon-any','ballon','Name a player who has won the men’s Ballon d’Or.',all),
 prompt('ballon-century','ballon','Name a men’s Ballon d’Or winner from 2000 onward.',hasYear(2000,2026)),
 prompt('ballon-original','ballon','Name a men’s Ballon d’Or winner from before 2000.',hasYear(1956,1999)),
 prompt('ballon-repeat','ballon','Name a player who has won the men’s Ballon d’Or more than once.',a=>a.years.length>=2),
 prompt('ballon-single','ballon','Name a player who has won the men’s Ballon d’Or exactly once.',a=>a.years.length===1,'Awards through 2026 count; 2020 was cancelled.'),
 prompt('ballon-eighties','ballon','Name a men’s Ballon d’Or winner from the 1980s.',hasYear(1980,1989)),
 prompt('ballon-nineties','ballon','Name a men’s Ballon d’Or winner from the 1990s.',hasYear(1990,1999)),
 prompt('ballon-noughties','ballon','Name a men’s Ballon d’Or winner from 2000–2009.',hasYear(2000,2009)),
 prompt('ballon-sixties','ballon','Name a men’s Ballon d’Or winner from the 1960s.',hasYear(1960,1969)),
 prompt('ballon-seventies','ballon','Name a men’s Ballon d’Or winner from the 1970s.',hasYear(1970,1979)),
 prompt('ballon-recent','ballon','Name a men’s Ballon d’Or winner from 2021 onward.',hasYear(2021,2026)),
 prompt('wc-any','worldcup','Name a nation that has won the men’s World Cup.',all),
 prompt('wc-repeat','worldcup','Name a nation that has won the men’s World Cup at least twice.',a=>a.years.length>=2),
 prompt('wc-before','worldcup','Name a nation that won the men’s World Cup before 2000.',hasYear(1930,1999)),
 prompt('wc-century','worldcup','Name a nation that has won the men’s World Cup since 2000.',hasYear(2000,2026)),
 prompt('wc-europe','worldcup','Name a European nation that has won the men’s World Cup.',a=>europeanNations.includes(a.name)),
 prompt('wc-south-america','worldcup','Name a South American nation that has won the men’s World Cup.',a=>southAmericanNations.includes(a.name)),
 prompt('wc-modern','worldcup','Name a nation that has won the men’s World Cup since 1990.',hasYear(1990,2026)),
 prompt('wc-twentieth','worldcup','Name a nation that won the men’s World Cup in the 20th century.',hasYear(1901,2000))
];
export function createRareVoyage(topic='mixed',rng=Math.random){if(topic!=='mixed'&&!BANKS[topic])throw new Error('Unknown topic');const deck=shuffle(PROMPTS.filter(p=>topic==='mixed'||p.topic===topic),rng);return {topic,rng,deck,question:deck.shift(),correct:0,score:0,miles:0,history:[],used:new Set(),stamps:[],status:'playing',inventory:{scan:1,warp:1,battery:0},options:null,assisted:false,deadline:null,frozen:null,pending:null,reason:null};}
export function rareTime(g,now){return g.frozen??(g.deadline===null?300:Math.max(0,Math.ceil((g.deadline-now)/1000)));}
export function startRareClock(g,now){g.deadline=now+300000;}
export function endRare(g,now,reason='returned'){g.frozen=rareTime(g,now);g.status='finished';g.reason=reason;}
export function tickRare(g,now){if(g.status==='playing'&&rareTime(g,now)===0)endRare(g,now,'timeout');}
export function submitRare(g,input,now){tickRare(g,now);if(g.status!=='playing')return {ok:false,reason:'inactive'};const match=g.question.answers.find(a=>a.aliases.includes(normalize(input)));if(!match)return {ok:false,reason:'unverified'};if(g.used.has(match.id))return {ok:false,reason:'repeated'};const rarity=RARITY[match.tier],factor=g.assisted ? 0.5 : 1,points=rarity.points*factor,miles=rarity.miles*factor;const result={ok:true,answer:match.name,id:match.id,tier:match.tier,label:rarity.label,points,miles,assisted:g.assisted,planet:PLANETS[g.correct],prompt:g.question.text,topic:g.question.topic};g.used.add(match.id);g.correct++;g.score+=points;g.miles+=miles;g.history.push(result);g.pending=result;g.frozen=rareTime(g,now);g.status='flying';return result;}
function nextPrompt(g){for(let attempts=0;attempts<g.deck.length;attempts++){const q=g.deck.shift();if(q.answers.some(a=>!g.used.has(a.id)))return q;g.deck.push(q);}return null;}
export function completeRareFlight(g,now){if(g.status!=='flying')return false;g.stamps.push(g.pending.planet.id);g.pending=null;g.options=null;g.assisted=false;if(g.correct>=PLANETS.length){g.status='finished';g.reason='complete';return true;}g.question=nextPrompt(g);if(!g.question){g.status='finished';g.reason='complete';return true;}g.deadline=now+g.frozen*1000;g.frozen=null;g.status='playing';return true;}
export function rareItem(g,item,now){tickRare(g,now);if(g.status!=='playing'||!Object.hasOwn(g.inventory,item)||g.inventory[item]<=0)return false;if(item==='scan'){if(g.options)return false;g.options=[...g.question.answers].filter(a=>!g.used.has(a.id)).sort((a,b)=>RARITY[a.tier].points-RARITY[b.tier].points).slice(0,3).map(a=>a.name);g.assisted=true;}else if(item==='warp'){const old=g.question;const next=nextPrompt(g);if(!next)return false;g.question=next;g.deck.push(old);g.options=null;g.assisted=false;}else if(item==='battery'){g.deadline+=60000;}g.inventory[item]--;return true;}
export function knowledgeRank(g){const average=g.correct?g.score/g.correct:0;return average>=85?'Deep-space Scholar':average>=65?'Pathfinder':average>=40?'Navigator':'Explorer';}

export function beginRareReturn(g,now){
 if(!['playing','flying'].includes(g.status))return false;
 g.frozen=rareTime(g,now);
 if(g.pending){g.stamps.push(g.pending.planet.id);g.pending=null;}
 g.status='returning';return true;
}
export function completeRareReturn(g,now){if(g.status!=='returning')return false;endRare(g,now,'returned');return true;}
