/* A chapter URL prints just that chapter; the unfiltered packet contains all player scenes. */
const selectedStory=new URLSearchParams(location.search).get('sheet');
if(selectedStory){
 const selected=document.getElementById(selectedStory);
 if(selected?.classList.contains('print-sheet')){
  document.querySelectorAll('.print-sheet').forEach(sheet=>sheet.hidden=sheet!==selected);
  document.title=selected.querySelector('h1').textContent+' · Deadly Differential';
 }
}
document.getElementById('printStory').addEventListener('click',()=>window.print());
