(function(){
 const root=document.querySelector('.mp'); if(!root)return;
 const track=(event,detail)=>{if(typeof window.gtag==='function')window.gtag('event',event,detail);};
 root.querySelectorAll('[data-mp-mode-btn]').forEach(b=>b.addEventListener('click',()=>{
 root.dataset.mpMode=b.dataset.mpModeBtn;root.querySelectorAll('[data-mp-mode-btn]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 }));
 root.querySelectorAll('[data-mp-cat]').forEach(b=>b.addEventListener('click',()=>{
 root.querySelectorAll('[data-mp-cat]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 root.querySelectorAll('[data-mp-list]').forEach(x=>x.hidden=x.dataset.mpList!==b.dataset.mpCat);
 track('equipment_category_selected',{category:b.dataset.mpCat});
 }));
 const f=root.querySelector('[data-mp-rfq]');
 f.addEventListener('submit',e=>{e.preventDefault();if(!f.reportValidity())return;
 const lines=Array.from(new FormData(f)).filter(([,v])=>String(v).trim()).map(([k,v])=>k+': '+String(v).trim());
 track('quote_complete',{source:'mining-preview'});window.open('https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(lines.join('\n')+'\n'+location.href),'_blank','noopener');
 });
})();
