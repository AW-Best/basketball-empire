const {test}=require('node:test');
const assert=require('node:assert/strict');
async function setup(){
 const {createFlightSequence}=await import('../public/touchline-odyssey/flight-sequence.mjs');
 let next=0;const timers=new Map(),phases=[];
 const flow=createFlightSequence({onPhase:(phase,payload)=>phases.push({phase,payload}),setTimer:(fn,delay)=>{const id=++next;timers.set(id,{fn,delay});return id;},clearTimer:id=>timers.delete(id)});
 function flush(){for(const [id,{fn}] of [...timers].sort((a,b)=>a[1].delay-b[1].delay)){timers.delete(id);fn();}}
 return {flow,timers,phases,flush};
}
test('cinematic phases finish before allowing the next question',async()=>{const {flow,phases,flush}=await setup();const done=flow.start({arrival:false});assert.equal(flow.active,true);assert.deepEqual(phases.map(p=>p.phase),['launch']);flush();assert.equal((await done).reason,'complete');assert.equal(flow.active,false);assert.deepEqual(phases.map(p=>p.phase),['launch','travel','reveal','idle']);});
test('rapid duplicate submissions cannot queue another flight',async()=>{const {flow,timers,flush}=await setup();const first=flow.start();assert.equal(flow.start(),first);assert.equal(timers.size,3);flush();await first;});
test('cancel resolves safely and stale callbacks cannot reveal a different session',async()=>{const {flow,timers,phases,flush}=await setup();const first=flow.start();const stale=[...timers.values()].map(t=>t.fn);flow.cancel();assert.equal((await first).reason,'cancelled');const second=flow.start({arrival:true});const count=phases.length;stale.forEach(fn=>fn());assert.equal(phases.length,count);assert.equal(flow.active,true);flush();await second;});
test('skip clears all scheduled motion and still completes the current presentation',async()=>{const {flow,timers}=await setup();const done=flow.start({arrival:true});flow.skip();assert.equal((await done).reason,'skipped');assert.equal(timers.size,0);assert.equal(flow.active,false);});
test('reduced motion uses a short transition and keeps the same feedback order',async()=>{const {flow,timers,phases,flush}=await setup();const done=flow.start({reducedMotion:true});assert.ok(Math.max(...[...timers.values()].map(t=>t.delay))<=200);flush();await done;assert.deepEqual(phases.map(p=>p.phase),['launch','travel','reveal','idle']);});
test('Earth departure crosses atmosphere and space before planet introduction',async()=>{const {flow,timers,phases,flush}=await setup();const done=flow.start({arrival:true,earthLaunch:true});assert.ok(Math.max(...[...timers.values()].map(t=>t.delay))>=8000);flush();await done;assert.deepEqual(phases.map(p=>p.phase),['launch','travel','atmosphere','space','reveal','idle']);});
