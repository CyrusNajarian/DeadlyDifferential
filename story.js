/* Narrative presentation does not alter medical scoring or clue checkpoints. */
function storyModeEnabled(){return state.storyEnabled===true}
const storyFormDrafts=new Map();
function rememberStoryInputs(){
 if(typeof document==='undefined')return;
 const fields=[...document.querySelectorAll('#roundContent input[id],#roundContent select[id]')];
 if(fields.length)storyFormDrafts.set(location.hash,Object.fromEntries(fields.map(el=>[el.id,el.value])));
}
function restoreStoryInputs(){
 if(typeof document==='undefined')return;
 const values=storyFormDrafts.get(location.hash)||{};
 for(const [id,value] of Object.entries(values)){const el=document.getElementById(id);if(el){el.value=value;el.refreshDetails?.()}}
}
function syncStoryMode(){
 const enabled=storyModeEnabled(),button=$('#storyButton');
 if(button){button.setAttribute('aria-checked',String(enabled));button.textContent=`Story mode: ${enabled?'On':'Off'}`;}
 if(typeof config!=='undefined'&&config){
  const fields={caseLabel:enabled?config.caseLabel:'Case 01 · Neurology investigation',openingDescription:enabled?config.openingDescription:'The department chair has been found dead. Translate the evidence into neurologic findings and work toward the culprit.',playerInstructions:enabled?'Read each scene aloud as a group, then inspect the evidence, revise your differential, and choose the culprit.':'Identify neurologic signs, revise your differential, diagnose the six suspects, and choose the culprit.'};
  for(const [id,value] of Object.entries(fields)){const el=$('#'+id);if(el)el.textContent=value||'';}
 }
}
function setStoryMode(enabled){
 rememberStoryInputs();state.storyEnabled=!!enabled;save();syncStoryMode();
 if(state.team){render();restoreStoryInputs()}
}
function storySheet(id){return window.DD_STORY?.sheets.find(s=>s.id===id)}
function culpritStory(clue){if(!storyModeEnabled())return;return window.DD_STORY?.sheets.find(s=>s.kind==='culprit'&&s.clue===clue.title)}
function storyArticle(sheet,{ending=false}={}){
 return `<article class="story-sheet ${ending?'story-ending':''}" aria-labelledby="storyTitle"><header><p class="story-kicker">${esc(sheet.kicker)}</p><h2 id="storyTitle">${esc(sheet.title)}</h2></header><figure class="story-scene"><img src="${esc(sheet.image)}" alt="${esc(sheet.imageAlt)}"></figure><div class="story-prose">${sheet.html}</div>${ending?'':`<footer class="story-actions"><button type="button" class="primary" id="storyContinue">${sheet.kind==='culprit'?'Inspect the evidence':'Meet the suspects'} <span>→</span></button><a href="story-print.html?sheet=${encodeURIComponent(sheet.id)}" target="_blank" rel="noopener">Print this sheet</a><a href="${esc(sheet.source)}" target="_blank" rel="noopener">Markdown</a></footer>`}</article>`;
}
function showStoryBefore(sheet){
 if(!storyModeEnabled()||!sheet||state.storyRead?.[sheet.id])return false;
 $('#roundContent').innerHTML=storyArticle(sheet);
 $('#storyContinue').onclick=()=>{
  state.storyRead=state.storyRead||{};state.storyRead[sheet.id]=new Date().toISOString();save();
  DDLog?.event('story_read',{section:sheet.kind==='culprit'?'culprit':'suspects',clue:sheet.clue||'Guest briefing',stage:sheet.id});render();restoreStoryInputs();window.scrollTo({top:0,behavior:'smooth'});
 };
 DDLog?.screen('story/'+sheet.id,{section:sheet.kind==='culprit'?'culprit':'suspects',clue:sheet.title,stage:'Narrative'});
 return true;
}
function reopenStory(id){
 if(!storyModeEnabled()||!storySheet(id))return;state.storyRead=state.storyRead||{};delete state.storyRead[id];save();render();window.scrollTo({top:0,behavior:'smooth'});
}
function guestBackground(personId){
 if(!storyModeEnabled())return '';
 const sheet=window.DD_STORY?.sheets.find(s=>s.kind==='suspect'&&s.person===personId);
 return sheet?`<details class="guest-background"><summary>Guest background · ${esc(sheet.title)}</summary><div class="story-prose">${sheet.html}</div></details>`:'';
}
function storyEnding(){if(!storyModeEnabled())return '';const sheet=storySheet('ending');return sheet?storyArticle(sheet,{ending:true}):''}
