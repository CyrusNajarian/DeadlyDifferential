/* Markdown is the single source for the in-game story and player print packet. */
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function buildStory(){
 const sheets=fs.readdirSync(path.join(root,'story')).filter(n=>/^\d.*\.md$/.test(n)).sort().map(name=>{
  const source=fs.readFileSync(path.join(root,'story',name),'utf8'),match=source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);if(!match)throw Error('Missing story metadata: '+name);
  const meta=Object.fromEntries(match[1].split('\n').map(line=>{const i=line.indexOf(':');if(i<1)throw Error('Invalid story metadata');return [line.slice(0,i),line.slice(i+1).trim()]}));
  const body=match[2].trim(),heading=body.match(/^# (.+)\n/);if(!heading)throw Error('Missing story title: '+name);
  if(!/^[a-z-]+$/.test(meta.id)||!['culprit','suspect-intro','suspect','ending'].includes(meta.kind))throw Error('Invalid story ID or kind');
  const content=body.slice(heading[0].length).trim(),picture=content.match(/^!\[([^\]]*)\]\(\.\.\/(assets\/[^)]+)\)\s*/);if(!picture)throw Error('Missing Markdown illustration: '+name);
  meta.image=picture[2];meta.imageAlt=picture[1];
  if(!meta.image?.startsWith('assets/')||meta.image.includes('..')||!fs.existsSync(path.join(root,meta.image)))throw Error('Missing story image: '+name);
  const html=content.slice(picture[0].length).trim().split(/\n\s*\n/).map(p=>`<p>${escape(p.replace(/\n/g,' '))}</p>`).join('\n');
  return {...meta,title:heading[1],html,source:'story/'+name};
 });
 if(new Set(sheets.map(s=>s.id)).size!==sheets.length)throw Error('Duplicate story IDs');
 const data={title:'Deadly Differential · The Blackwater House case',sheets};
 fs.writeFileSync(path.join(root,'story-data.js'),'/* Generated from story/*.md by npm run build:story. */\nwindow.DD_STORY='+JSON.stringify(data,null,2)+';\n');
 const player=sheets.filter(s=>s.kind!=='ending');
 const articles=player.map(s=>`<article class="print-sheet" id="${escape(s.id)}"><header><span class="print-brand">DEADLY DIFFERENTIAL / BLACKWATER HOUSE</span><p class="story-kicker">${escape(s.kicker)}</p><h1>${escape(s.title)}</h1></header><figure class="${s.kind==='suspect'?'portrait':'scene'}"><img src="${escape(s.image)}" alt="${escape(s.imageAlt)}"></figure><div class="story-prose">${s.html}</div><footer>${escape(s.source)} · ${s.kind==='culprit'?'Read before '+escape(s.clue):'Guest investigation'}</footer></article>`).join('\n');
 fs.writeFileSync(path.join(root,'story-print.html'),`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Blackwater House · Player Story Packet</title><link rel="stylesheet" href="story.css?v=47"></head><body class="story-print"><nav class="print-toolbar"><a href="index.html">Return to game</a><button id="printStory" type="button">Print / Save as PDF</button><a href="Player_Story_Packet.pdf">Download player PDF</a><span>Read each chapter aloud when its matching clue opens.</span></nav><main>${articles}</main><script src="story-print.js?v=47"></script></body></html>\n`);
 return data;
}
if(require.main===module){buildStory();console.log('Story sheets generated from Markdown.');}
module.exports={buildStory};
