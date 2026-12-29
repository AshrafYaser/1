// Minimal display-only adapter for the standalone branded status pages.
// The original displayed message remains the authoritative source.
(function(){
'use strict';
var cfg=(typeof window!=='undefined'&&window.__EL_TITSH_PRESENTATION_CONFIG__)||{};
function norm(v){return String(v||'').replace(/\s+/g,' ').replace(/^\s+|\s+$/g,'');}
function outcome(raw){
  var t=norm(raw);
  if(/^GoldHEN(?:\s+v[0-9a-z.\-]+)?\s+(?:is\s+)?Already Loaded(?:\s*[.!]+)?$/i.test(t))return {state:'already',text:'\u062c\u0648\u0644\u062f \u0647\u064a\u0646 \u0645\u062d\u0645\u0644 \u0628\u0627\u0644\u0641\u0639\u0644'};
  if(/^GoldHEN(?:\s+v[0-9a-z.\-]+)?\s+Loaded(?:\s*[.!]+)?$/i.test(t))return {state:'success',text:'\u062a\u0645 \u062a\u0639\u062f\u064a\u0644 \u0627\u0644\u062c\u0647\u0627\u0632 \u0627\u0633\u062a\u0645\u062a\u0639 \u0628\u0648\u0642\u062a\u0643'};
  if(/^(Failed to Load|Load Failed)/i.test(t))return {state:'error',text:'\u0641\u0634\u0644 \u0627\u0644\u062a\u062d\u0645\u064a\u0644. \u0623\u0639\u062f \u062a\u0634\u063a\u064a\u0644 \u0627\u0644\u062c\u0647\u0627\u0632'};
  if(/^Content not Found/i.test(t))return {state:'error',text:'\u0627\u0644\u0645\u0644\u0641\u0627\u062a \u0645\u0634 \u0645\u0648\u062c\u0648\u062f\u0629. \u0627\u0645\u0633\u062d \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0645\u062a\u0635\u0641\u062d \u0648\u0623\u0639\u062f \u062a\u062b\u0628\u064a\u062a \u0645\u0644\u0641\u0627\u062a \u0627\u0644\u062a\u0634\u063a\u064a\u0644'};
  if(/^Unsupported Firmware/i.test(t))return {state:'error',text:t.replace(/^Unsupported Firmware\s*:?/i,'\u0625\u0635\u062f\u0627\u0631 \u0627\u0644\u0646\u0638\u0627\u0645 \u063a\u064a\u0631 \u0645\u062f\u0639\u0648\u0645: ')};
  if(/^Only for PS4 with Firmware/i.test(t))return {state:'error',text:'\u0645\u062e\u0635\u0635 \u0644\u0623\u062c\u0647\u0632\u0629 PS4 \u0628\u0646\u0638\u0627\u0645 5.05 \u0648\u0645\u0646 7.00 \u0625\u0644\u0649 14.02'};
  if(/^Loading GoldHEN/i.test(t))return {state:'loading',text:'\u062c\u0627\u0631\u064d \u062a\u062d\u0645\u064a\u0644 GoldHEN\u060c \u064a\u0631\u062c\u0649 \u0627\u0644\u0627\u0646\u062a\u0638\u0627\u0631...'};
  if(/^Loading/i.test(t))return {state:'loading',text:'\u062c\u0627\u0631\u064d \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u060c \u064a\u0631\u062c\u0649 \u0627\u0644\u0627\u0646\u062a\u0638\u0627\u0631...'};
  return {state:'unknown',text:t};
}
if(typeof module==='object'&&module.exports){module.exports={outcome:outcome};return;}
var doc=document,root=doc.documentElement,body=doc.body,msg=doc.getElementById('msgs');
if(!body||!msg)return;
function add(el,c){if((' '+el.className+' ').indexOf(' '+c+' ')<0)el.className=norm(el.className+' '+c);}
function remove(el,c){if((' '+el.className+' ').indexOf(' '+c+' ')>=0)el.className=norm((' '+el.className+' ').replace(' '+c+' ',' '));}
function el(n,c,v){var e=doc.createElement(n);if(c)e.className=c;if(typeof v==='string')e.textContent=v;return e;}
function text(node){return norm(node.textContent||node.innerText||'');}
function translated(node,value){if(node.getAttribute('data-et-display')!==value)node.setAttribute('data-et-display',value);add(node,'et-localized');}
add(root,'et-theme');add(root,'et-single');root.setAttribute('lang','ar');
var heading=body.querySelector('h1'),hr=body.querySelector('hr'),title='\u062a\u0639\u062f\u064a\u0644 \u0633\u0648\u0641\u062a \u0648\u064a\u0631 \u0645\u0646 5.05 \u0625\u0644\u0649 14.02 - Ashraf Yaser';
if(heading&&heading!==msg){add(heading,'et-header');translated(heading,title);}
doc.title=title;
add(msg,'et-status');
var headings=body.querySelectorAll('h1'),i;
for(i=0;i<headings.length;i++)if(/^(Special Thanks to:|Designed by:)/i.test(text(headings[i])))add(headings[i],'et-original-credit');
var brand=el('div','et-brand'),halo=el('div','et-halo'),logo=el('img');
brand.appendChild(halo);
if(cfg.profile==='sasa'){add(brand,'et-sasa-brand');brand.appendChild(el('span','et-sasa','SaSa'));logo.src=cfg.goldLogo;logo.alt='GOLD HEN';}
else{logo.src=cfg.logo;logo.alt='\u0627\u0644\u062a\u062a\u0634 \u00b7 GOLD HEN';}
brand.appendChild(logo);
if(hr&&hr.parentNode===body)body.insertBefore(brand,hr.nextSibling);else body.insertBefore(brand,body.firstChild);
var footer=el('div','et-footer');
footer.appendChild(el('div','et-phone',cfg.phone||'01015573160'));
footer.appendChild(el('div','et-prayer','\u0643\u0644 \u0645\u0646 \u0644\u0647 \u0646\u0628\u064a \u064a\u0635\u0644\u064a \u0639\u0644\u064a\u0647'));
body.appendChild(footer);
var lastRaw=null,terminal=false;
function render(){
  var raw=text(msg);
  if(raw===lastRaw)return;
  lastRaw=raw;
  var result=outcome(raw);
  terminal=/^(already|success|error)$/.test(result.state);
  if(result.state==='error')add(root,'et-error');else remove(root,'et-error');
  if(result.state==='already'||result.state==='success')add(root,'et-status-success');else remove(root,'et-status-success');
  if(result.text!==raw){translated(msg,result.text);}
  else{remove(msg,'et-localized');msg.removeAttribute('data-et-display');}
  msg.setAttribute('data-et-status-state',result.state);
}
render();
var Watcher=window.MutationObserver||window.WebKitMutationObserver,observing=false;
if(Watcher){
  try{var observer=new Watcher(render);observer.observe(msg,{childList:true,characterData:true,subtree:true});observing=true;}catch(ignore){}
}
if(!observing&&!terminal){
  var fallback=function(){render();if(!terminal)window.setTimeout(fallback,900);};
  window.setTimeout(fallback,900);
}
})();
