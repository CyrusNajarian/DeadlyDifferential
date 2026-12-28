const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),{buildStory}=require('../scripts/build-story.cjs'),data=buildStory();
const sheets=data.sheets,player=sheets.filter(s=>s.kind!=='ending'),print=fs.readFileSync(path.join(root,'story-print.html'),'utf8');
assert.equal(sheets.filter(s=>s.kind==='culprit').length,5);
assert.equal(sheets.filter(s=>s.kind==='suspect').length,6);
assert.equal(sheets.filter(s=>s.kind==='suspect-intro').length,1);
for(const s of player){assert(print.includes(s.html));assert(print.includes(`id="${s.id}"`));assert(fs.existsSync(path.join(root,s.source)));assert(fs.existsSync(path.join(root,s.image)));}
assert(sheets.find(s=>s.id==='neck').html.includes('You enter the study and see a body hunched over the desk.'));assert(!sheets.some(s=>/caretaker/i.test(s.html)));assert(sheets.find(s=>s.id==='neck').html.includes('You are the first person to enter the room.'));assert(!print.includes('Hand out'));
assert(!print.includes(sheets.find(s=>s.kind==='ending').html));assert(!print.includes('knowingly altered'));
const nodes=new Map(),events=[];let renders=0,saves=0;
const get=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',onclick:null,setAttribute(name,value){this[name]=value}});return nodes.get(id)};
const context={window:{scrollTo(){}},state:{flow:{sentinel:{catalogFound:['s-weakness']}}},$ :get,save(){saves++},render(){renders++},esc:s=>String(s),DDLog:{event:(event,body)=>events.push({event,...body}),screen(){}},encodeURIComponent};
vm.createContext(context);for(const file of ['story-data.js','story.js','case-config.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context);
assert(!context.storyModeEnabled());assert(!context.showStoryBefore(context.storySheet('neck')));assert.equal(context.guestBackground('A'),'');assert.equal(context.storyEnding(),'');assert(!context.culpritStory(context.window.CASE_CONFIG.clues[0]));
context.setStoryMode(true);assert(context.storyModeEnabled());assert.equal(get('#storyButton')['aria-checked'],'true');
for(const clue of context.window.CASE_CONFIG.clues)assert(context.culpritStory(clue));
const prior=JSON.stringify(context.state.flow),sheet=context.storySheet('neck');
assert(context.showStoryBefore(sheet));assert(get('#roundContent').innerHTML.includes(sheet.html));assert(get('#roundContent').innerHTML.includes('story-print.html?sheet=neck'));
assert(!get('#roundContent').innerHTML.includes(context.storySheet('safe').html));
get('#storyContinue').onclick();assert(context.state.storyRead.neck);assert(!context.showStoryBefore(sheet));assert.equal(JSON.stringify(context.state.flow),prior);assert.equal(events[0].event,'story_read');assert.equal(renders,1);
context.reopenStory('neck');assert(!context.state.storyRead.neck);assert.equal(renders,2);
for(const id of ['A','B','C','D','E','F']){const html=context.guestBackground(id);assert(html.includes(sheets.find(s=>s.person===id).html));assert(!html.includes('knowingly altered'));}
assert(context.storyEnding().includes('knowingly altered'));assert(!context.storyEnding().includes('storyContinue'));
const app=fs.readFileSync(path.join(root,'app.js'),'utf8'),resolution=fs.readFileSync(path.join(root,'case-resolution.js'),'utf8');
assert(app.indexOf('showStoryBefore(narrative)')<app.indexOf("mountFlow($('#sharedFlow')"));
assert(resolution.includes('locked?outcome+storyEnding()'));
const medication=context.window.CASE_CONFIG.clues.find(c=>c.title==='Medication').stages[0];assert(medication.media.src.endsWith('prednisone-bottle.svg'));assert(fs.existsSync(path.join(root,medication.media.src)));
context.setStoryMode(false);assert.equal(get('#storyButton')['aria-checked'],'false');assert.equal(context.storyEnding(),'');assert.equal(context.guestBackground('A'),'');assert.equal(JSON.stringify(context.state.flow),prior);assert.equal(JSON.parse(JSON.stringify(context.state)).storyEnabled,false);
console.log('PASS: optional saved story mode; five illustrated narrative sheets and six guest files match their Markdown and print packet; stories preserve scoring, replay, and delay the ending until lock.');
