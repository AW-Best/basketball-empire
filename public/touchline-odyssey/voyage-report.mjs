import {knowledgeRank} from './rare-voyage.mjs?v=home1';
const number=n=>new Intl.NumberFormat('en',{maximumFractionDigits:1}).format(n);
export function reportText(game,route,url){
 const clean=new URL(url);clean.search='';clean.hash='';
 return ['⚽ FOOTBALL. BEYOND EARTH.','🚀 MY VOYAGE REPORT','',`${number(game.miles)} STAR MILES`,`${game.stamps.length} / 5 planets discovered · ${knowledgeRank(game)}`,`Route: ${route}`,'',...(game.history.length?game.history.map(r=>`✦ ${r.planet.name} · ${r.answer}\n   ${r.label} · +${number(r.miles)} miles`):['Every voyage starts somewhere. Ready for the first discovery?']),'','How far can your football knowledge take you?',clean.href].join('\n');
}
export async function shareReport(game,route,url,api=navigator){
 const text=reportText(game,route,url);
 if(api.share){try{await api.share({title:'My Football Odyssey',text});return 'shared';}catch(error){if(error.name==='AbortError')return 'cancelled';}}
 await api.clipboard.writeText(text);return 'copied';
}
