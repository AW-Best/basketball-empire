// A cancellable presentation sequence, independent of question type and scoring.
// The caller pauses its game clock and locks input while active, then resumes
// only when the user skips this sequence for the same game session.
// Reveal stays visible indefinitely so planet facts can be read at any pace.
export function createFlightSequence({onPhase=()=>{},setTimer=setTimeout,clearTimer=clearTimeout}={}){
 let flight=null,serial=0;
 function settle(reason){
  if(!flight)return;
  const ending=flight;flight=null;
  for(const handle of ending.handles)clearTimer(handle);
  onPhase('idle',{...ending.payload,reason});
  ending.resolve({reason,id:ending.id});
 }
 return {
  get active(){return flight!==null;},
  start(payload={}){
   if(flight)return flight.promise;
   const id=++serial;let resolve;
   const promise=new Promise(done=>{resolve=done;});
   flight={id,payload,promise,resolve,handles:[]};
   if(payload.returnHome){
    onPhase('returning',payload);
    for(const [delay,phase] of (payload.reducedMotion?[[0,'descending'],[100,'landed']]:[[2400,'descending'],[4800,'landed']]))flight.handles.push(setTimer(()=>{if(flight?.id===id)onPhase(phase,payload);},delay));
    flight.handles.push(setTimer(()=>{if(flight?.id===id)settle('complete');},payload.reducedMotion?180:6000));
    return promise;
   }
   onPhase('launch',payload);
   const reduced=payload.reducedMotion===true;
   const times=reduced?[0,100]:payload.earthLaunch?[350,4700]:payload.arrival?[280,2100]:[240,1500];
   const stages=[[times[0],'travel'],...(payload.earthLaunch&&!reduced?[[1700,'atmosphere'],[3200,'space']]:[]),[times[1],'reveal']];
   for(const [delay,phase] of stages){
   flight.handles.push(setTimer(()=>{if(flight?.id===id)onPhase(phase,payload);},delay));
   }
   return promise;
  },
  skip(){settle('skipped');},
  cancel(){settle('cancelled');}
 };
}
