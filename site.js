// The only script on the site. No outside code, no tracking, nothing stored.
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
document.documentElement.classList.add('js');
const m=$('.menu'),n=$('#nav');
if(m&&n)m.addEventListener('click',()=>m.setAttribute('aria-expanded',String(n.classList.toggle('open'))));
const s=$('.spot');
if(s){
 const hots=$$('.hot',s),count=$('.count',s),all=$('[data-all]',s),reset=$('[data-reset]',s);
 const draw=()=>{const k=hots.filter(h=>h.classList.contains('on')).length;count.textContent=k===hots.length?s.dataset.done:k+' of '+hots.length+' found';all.hidden=k===hots.length;reset.hidden=!k};
 const mark=(id,on)=>$$('[data-f="'+id+'"]',s).forEach(e=>e.classList.toggle('on',on));
 hots.forEach(h=>h.addEventListener('click',()=>{mark(h.dataset.f,true);draw()}));
 all.addEventListener('click',()=>{hots.forEach(h=>mark(h.dataset.f,true));draw();reset.focus()});
 reset.addEventListener('click',()=>{hots.forEach(h=>mark(h.dataset.f,false));draw();all.focus()});
 draw();
}
const f=$('#talk');
if(f){
 const v=k=>f.elements[k].value.trim(),said=$('.said',f);
 const body=()=>["Name: "+v("who"),...(v("plant")?["Company: "+v("plant")]:[]),...(v("city")?["City: "+v("city")]:[]),"",v("msg")].join("\r\n");
 f.addEventListener('submit',e=>{e.preventDefault();location.href='mailto:'+f.dataset.to+'?subject='+encodeURIComponent('Consultation request')+'&body='+encodeURIComponent(body());said.textContent='Your email app should be open. If it is not open, use "Copy the message" and email it to '+f.dataset.to+'.'});
 $('[data-copy]',f).addEventListener('click',async()=>{if(!f.reportValidity())return;try{await navigator.clipboard.writeText(body());said.textContent='Copied. Paste it into an email to '+f.dataset.to+'.'}catch{said.textContent='Copying did not work here. Please email us at '+f.dataset.to+'.'}});
}
})();
