// Reuse the global counter: its existing cookie counts a browser once per UTC day.
export async function updateVisitorCount(element,fetcher=fetch){
 if(!element)return;
 try{const response=await fetcher('/api/visits',{method:'POST'});if(!response.ok)throw new Error('Unavailable');const {visits}=await response.json();if(!Number.isSafeInteger(visits)||visits<0)throw new Error('Invalid count');element.textContent=visits.toLocaleString('en-US');}
 catch{element.textContent='—';}
}
