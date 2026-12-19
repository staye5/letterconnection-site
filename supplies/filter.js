
const buttons=document.querySelectorAll('nav button')
for(const btn of buttons)btn.addEventListener('click',()=>{
 for(const b of buttons)b.setAttribute('aria-pressed',String(btn===b))
 let count=0
 for(const c of document.querySelectorAll('.card')){
   c.hidden=btn.dataset.filter!=='-1'&&c.dataset.tag!==btn.dataset.filter
   if(!c.hidden)count++
 }
 for(const group of document.querySelectorAll('.block'))group.hidden=!group.querySelector('.card:not([hidden])')
 document.querySelector('.count').textContent=btn.dataset.filter==='-1'?'6 services · 3 box sizes · 20 supplies':count+' '+(btn.dataset.filter==='4'?'services':btn.dataset.filter==='5'?'box sizes':'items')
})
