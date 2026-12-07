
// V43: photos exist in the document before scripts run; carousel is native horizontal scrolling.
function drawPhoto(z){
 var list=z.querySelector('.photolist'), imgs=Array.from(list.querySelectorAll('img')); if(!imgs.length)return;
 var title=z.closest('article').querySelector('h3').textContent, i=0;
 imgs.forEach(function(im,j){im.alt=title+' 사진 '+(j+1);im.addEventListener('click',function(){var d=document.getElementById('lightbox');d.querySelector('img').src=im.src;d.showModal()})});
 var num=z.querySelector('.static-counter'); if(!num)return; num.textContent='1 / '+imgs.length;
 if(imgs.length<2)return;
 var prev=document.createElement('button'),next=document.createElement('button');prev.type=next.type='button';prev.className='photo-nav prev';next.className='photo-nav next';prev.textContent='‹';next.textContent='›';prev.setAttribute('aria-label','이전 사진');next.setAttribute('aria-label','다음 사진');z.appendChild(prev);z.appendChild(next);
 function update(){if(list.clientWidth>0)i=Math.max(0,Math.min(imgs.length-1,Math.round(list.scrollLeft/list.clientWidth)));num.textContent=(i+1)+' / '+imgs.length;prev.disabled=i===0;next.disabled=i===imgs.length-1;}
 function move(j){i=Math.max(0,Math.min(imgs.length-1,j));list.scrollLeft=i*list.clientWidth;update()}
 prev.addEventListener('click',function(){move(i-1)});next.addEventListener('click',function(){move(i+1)});list.addEventListener('scroll',update,{passive:true});update();
}
document.querySelectorAll('.photozone').forEach(drawPhoto);
