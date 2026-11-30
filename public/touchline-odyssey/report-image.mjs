import {PLANETS} from './expedition.js';
import {knowledgeRank} from './rare-voyage.mjs?v=home1';
const number=n=>new Intl.NumberFormat('en',{maximumFractionDigits:1}).format(n);
function wrap(value,measure,width){
 const lines=[];let line='';
 for(const char of String(value)){if(line&&measure(line+char)>width){lines.push(line.trim());line='';}line+=char;}
 if(line.trim())lines.push(line.trim());return lines;
}
export function reportImageLayout(game,route,url,measure=text=>Array.from(text).length*17){
 let y=960;
 const rows=game.history.map(result=>{const lines=wrap(result.answer,measure,720),row={planet:result.planet.name,lines,label:result.label,miles:number(result.miles),y};y+=112+lines.length*42;return row;});
 return {width:1080,height:Math.max(1350,y+250),miles:number(game.miles),rank:knowledgeRank(game),route:wrap(route,measure,880),stamps:[...game.stamps],rows,link:new URL(url).hostname};
}
export function drawReportImage(canvas,game,route,url){
 let ctx=canvas.getContext('2d');if(!ctx)throw new Error('Canvas is unavailable');
 ctx.font='30px sans-serif';const layout=reportImageLayout(game,route,url,text=>ctx.measureText(text).width);
 canvas.width=layout.width;canvas.height=layout.height;ctx=canvas.getContext('2d');
 const {width:w,height:h}=layout;
 const background=ctx.createLinearGradient(0,0,w,h);background.addColorStop(0,'#162e3d');background.addColorStop(.5,'#0b192b');background.addColorStop(1,'#070f1e');ctx.fillStyle=background;ctx.fillRect(0,0,w,h);
 for(let i=0;i<100;i++){ctx.fillStyle=`rgba(193,218,229,${.12+(i%4)*.08})`;ctx.beginPath();ctx.arc(36+(i*173)%1008,32+(i*337)%(h-64),i%5===0?2:1,0,Math.PI*2);ctx.fill();}
 ctx.strokeStyle='#8da89a55';ctx.lineWidth=2;ctx.strokeRect(32,32,w-64,h-64);
 function text(value,x,y,size=30,color='#eef3ed',weight='400'){ctx.fillStyle=color;ctx.font=`${weight} ${size}px sans-serif`;ctx.textAlign='left';ctx.fillText(value,x,y);}
 function line(y){ctx.strokeStyle='#b4d0c433';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(80,y);ctx.lineTo(w-80,y);ctx.stroke();}
 text('HOOPIRE  /  FOOTBALL ODYSSEY',80,110,22,'#c9edab','700');
 text('FOOTBALL.',80,218,70,'#eef3ed','800');text('BEYOND EARTH.',80,300,70,'#c9edab','800');
 text('MY VOYAGE REPORT',80,372,22,'#9fb7c8');
 const scoreSize=Math.min(150,850/Math.max(layout.miles.length,1)*1.5);text(layout.miles,74,540,scoreSize,'#c9edab','800');
 text('STAR MILES EXPLORED',80,594,24,'#b2c6cf','600');
 text(layout.rank,80,660,36,'#f2ce8e','600');layout.route.forEach((value,i)=>text(value,80,710+i*36,28,'#b2c6cf'));
 line(758);
 const colors=[['#e7d2aa','#665a50'],['#f1cd83','#825529'],['#e9a084','#813c35'],['#e6caad','#956954'],['#e4d5a1','#8c795b']];
 PLANETS.forEach((planet,i)=>{const x=160+i*190,y=831,visited=layout.stamps.includes(planet.id);ctx.globalAlpha=visited?1:.3;
  if(i===4){ctx.strokeStyle='#d8c69a';ctx.lineWidth=9;ctx.beginPath();ctx.ellipse(x,y,67,16,-.35,0,Math.PI*2);ctx.stroke();}
  const gradient=ctx.createRadialGradient(x-16,y-17,2,x,y,38);gradient.addColorStop(0,colors[i][0]);gradient.addColorStop(.65,colors[i][1]);gradient.addColorStop(1,'#16202a');ctx.fillStyle=gradient;ctx.beginPath();ctx.arc(x,y,38,0,Math.PI*2);ctx.fill();
  ctx.textAlign='center';ctx.fillStyle='#eef3ed';ctx.font='22px sans-serif';ctx.fillText(planet.name,x,y+72);ctx.fillStyle=visited?'#c9edab':'#a4b9c6';ctx.font='14px sans-serif';ctx.fillText(visited?'DISCOVERED':'NEXT VOYAGE',x,y+102);ctx.globalAlpha=1;
 });
 line(976); // Separate the map from the discovery log.
 if(!layout.rows.length){text('Every voyage starts somewhere.',80,1045,32);text('Your next discovery is waiting.',80,1095,26,'#a8c0ce');}
 layout.rows.forEach((row,i)=>{const y=row.y+70;text(String(i+1).padStart(2,'0'),80,y,22,'#c9edab');text(row.planet.toUpperCase(),140,y,20,'#a8c0ce','600');row.lines.forEach((value,j)=>text(value,140,y+48+j*42,30,'#eef3ed','600'));text(`${row.label}  /  +${row.miles} miles`,140,y+48+row.lines.length*42,23,'#f2ce8e');});
 line(h-178);text(`${layout.stamps.length} / 5 PLANETS DISCOVERED`,80,h-125,21,'#c9edab','600');text('How far can your football knowledge take you?',80,h-79,24,'#c7d7df');
 ctx.textAlign='right';ctx.fillStyle='#f2ce8e';ctx.font='600 22px sans-serif';ctx.fillText(layout.link,w-80,h-125);
 return layout;
}
export async function createReportImage(game,route,url){
 const canvas=document.createElement('canvas');drawReportImage(canvas,game,route,url);
 const blob=await new Promise((resolve,reject)=>canvas.toBlob(value=>value?resolve(value):reject(new Error('PNG export failed')),'image/png'));
 return new File([blob],`football-odyssey-${game.miles}-star-miles.png`,{type:'image/png'});
}
