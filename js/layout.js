
// Responsive layout: explicit column count independent of implicit grid tracks.
function packFeeds(){
 document.querySelectorAll('.cards').forEach(g=>{
  if(!g.getClientRects().length)return;
  const width=g.clientWidth, gap=23;
  const cols=Math.max(1,Math.min(3,Math.floor((width+gap)/(300+gap))));
  const visible=[...g.children].filter(a=>a.matches('article')&&!a.hidden);
  // Reset old placements before changing the number of columns.
  [...g.children].forEach(a=>{a.style.gridColumn='';a.style.gridRow=''});
  g.style.setProperty('--feed-cols',cols);
  const full=visible.filter(a=>!a.classList.contains('compact'));
  const mini=visible.filter(a=>a.classList.contains('compact'));
  function place(a,col,row,span){a.style.gridColumn=String(col+1);a.style.gridRow=`${row+1} / span ${span}`;}
  full.forEach((a,i)=>place(a,i%cols,Math.floor(i/cols)*3,3));
  let rem=full.length%cols, row=Math.floor(full.length/cols)*3, i=0;
  if(rem){for(let col=rem;col<cols&&i<mini.length;col++){for(let r=0;r<3&&i<mini.length;r++)place(mini[i++],col,row+r,1);}row+=3;}
  // Standalone compact cards fill rows horizontally.
  for(let k=0;i<mini.length;i++,k++)place(mini[i],k%cols,row+Math.floor(k/cols),1);
 });
}
const originalFilterV11=filter;filter=function(){originalFilterV11();packFeeds()};
const feedObserver=new MutationObserver(()=>packFeeds());
document.querySelectorAll('article,.region,.macro').forEach(a=>feedObserver.observe(a,{attributes:true,attributeFilter:['hidden']}));
const feedResize=new ResizeObserver(()=>packFeeds());feedResize.observe(document.querySelector('main'));
window.addEventListener('resize',packFeeds);packFeeds();
