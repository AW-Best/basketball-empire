import {knowledgeRank} from './rare-voyage.mjs?v=home1';
const number=n=>new Intl.NumberFormat('en',{maximumFractionDigits:1}).format(n);
export function reportText(game,route,url){
 const clean=new URL(url);clean.search='';clean.hash='';
 return ['⚽ FOOTBALL. BEYOND EARTH.','🚀 MY VOYAGE REPORT','',`${number(game.miles)} STAR MILES`,`${game.stamps.length} / 5 planets discovered · ${knowledgeRank(game)}`,`Route: ${route}`,'',...(game.history.length?game.history.map(r=>`✦ ${r.planet.name} · ${r.answer}\n   ${r.label} · +${number(r.miles)} miles`):['Every voyage starts somewhere. Ready for the first discovery?']),'','How far can your football knowledge take you?',clean.href].join('\n');
}
// A prepared File preserves the click gesture required by native file sharing.
export async function shareReport(file,api=navigator,save=saveReportImage){
 if(api.share&&api.canShare){try{if(api.canShare({files:[file]})){await api.share({title:'My Football Odyssey',files:[file]});return 'shared';}}catch(error){if(error.name==='AbortError')return 'cancelled';}}
 save(file);return 'saved';
}
export function saveReportImage(file){
 const url=URL.createObjectURL(file),link=document.createElement('a');
 link.href=url;link.download=file.name;document.body.append(link);link.click();link.remove();
 // Give mobile browsers time to consume the download URL.
 setTimeout(()=>URL.revokeObjectURL(url),60000);
}
