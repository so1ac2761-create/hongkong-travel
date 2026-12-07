
let memos={};try{memos={...JSON.parse(localStorage.getItem('hkguideCosts2027')||'{}'),...JSON.parse(localStorage.getItem('hkguideMemos2027')||'{}')}}catch(e){};
document.querySelectorAll('[data-memo]').forEach(x=>{x.value=memos[x.dataset.memo]||'';x.addEventListener('input',()=>{memos[x.dataset.memo]=x.value;try{localStorage.setItem('hkguideMemos2027',JSON.stringify(memos));x.title='메모 자동 저장됨'}catch(e){x.title='브라우저 저장 제한으로 새로 열면 메모가 사라질 수 있습니다'}})});
function goSpot(id){let card=document.getElementById(id);if(card.hidden){document.querySelector('#reset').click()}card.scrollIntoView({behavior:'smooth',block:'start'});}
