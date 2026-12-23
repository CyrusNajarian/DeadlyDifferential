/* Narrative presentation does not alter medical scoring or clue checkpoints. */
function storySheet(id){return window.DD_STORY?.sheets.find(s=>s.id===id)}
function culpritStory(clue){return window.DD_STORY?.sheets.find(s=>s.kind==='culprit'&&s.clue===clue.title)}
function storyArticle(sheet,{ending=false}={}){
 return `<article class="story-sheet ${ending?'story-ending':''}" aria-labelledby="storyTitle"><header><p class="story-kicker">${esc(sheet.kicker)}</p><h2 id="storyTitle">${esc(sheet.title)}</h2></header><figure class="story-scene"><img src="${esc(sheet.image)}" alt="${esc(sheet.imageAlt)}"></figure><div class="story-prose">${sheet.html}</div>${ending?'':`<footer class="story-actions"><button type="button" class="primary" id="storyContinue">${sheet.kind==='culprit'?'Inspect the evidence':'Meet the suspects'} <span>→</span></button><a href="story-print.html?sheet=${encodeURIComponent(sheet.id)}" target="_blank" rel="noopener">Print this sheet</a><a href="${esc(sheet.source)}" target="_blank" rel="noopener">Markdown</a></footer>`}</article>`;
}
function showStoryBefore(sheet){
 if(!sheet||state.storyRead?.[sheet.id])return false;
 $('#roundContent').innerHTML=storyArticle(sheet);
 $('#storyContinue').onclick=()=>{
  state.storyRead=state.storyRead||{};state.storyRead[sheet.id]=new Date().toISOString();save();
  DDLog?.event('story_read',{section:sheet.kind==='culprit'?'culprit':'suspects',clue:sheet.clue||'Guest briefing',stage:sheet.id});render();window.scrollTo({top:0,behavior:'smooth'});
 };
 DDLog?.screen('story/'+sheet.id,{section:sheet.kind==='culprit'?'culprit':'suspects',clue:sheet.title,stage:'Narrative'});
 return true;
}
function reopenStory(id){
 if(!storySheet(id))return;state.storyRead=state.storyRead||{};delete state.storyRead[id];save();render();window.scrollTo({top:0,behavior:'smooth'});
}
function guestBackground(personId){
 const sheet=window.DD_STORY?.sheets.find(s=>s.kind==='suspect'&&s.person===personId);
 return sheet?`<details class="guest-background"><summary>Guest background · ${esc(sheet.title)}</summary><div class="story-prose">${sheet.html}</div></details>`:'';
}
function storyEnding(){const sheet=storySheet('ending');return sheet?storyArticle(sheet,{ending:true}):''}
