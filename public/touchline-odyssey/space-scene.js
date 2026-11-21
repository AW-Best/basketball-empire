import {PLANETS,RULES} from './expedition.js';
// Presentation state only: animation never advances the game or awards a pass.
export function sceneState(game){
 const arrived=game.status==='docked'||(game.status==='finished'&&game.reason==='complete');
 const index=Math.min(PLANETS.length-1,Math.max(0,game.stamps.length-(arrived?1:0)));
 const progress=arrived?1:(game.correct%RULES.perPlanet)/RULES.perPlanet;
 return {planet:PLANETS[index],progress,orbiting:arrived,scale:0.68+progress*0.52,shipX:12+progress*27,completed:Math.round(progress*RULES.perPlanet)};
}
export function createScene(element){
 let previous='';
 return {update(game){const state=sceneState(game),key=`${state.planet.id}:${state.progress}:${state.orbiting}:${game.status}`;if(previous===key)return;previous=key;
 element.dataset.planet=state.planet.id;element.dataset.phase=state.orbiting?'orbit':'approach';
 element.style.setProperty('--planet-scale',state.scale);element.style.setProperty('--ship-x',state.shipX+'%');
 element.querySelector('.scene-name').textContent=state.planet.english;
 element.querySelector('.scene-caption').textContent=state.orbiting?`${state.planet.name} · Orbit established`:`Approaching ${state.planet.name} · ${state.completed} / ${RULES.perPlanet}`;
 element.querySelector('.scene-progress').textContent=state.orbiting?'ORBIT ESTABLISHED':`APPROACH ${Math.round(state.progress*100)}%`;
 }};
}
