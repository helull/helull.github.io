import {iconButton} from './hds-icons.js';
/* HDS 1.1 — opt-in UI helpers */
export function menuToggle(button,panel){button.classList.add('hds-menu-toggle');const set=open=>{button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Lukk meny':'Åpne meny');panel.hidden=!open};set(false);const click=()=>set(panel.hidden);const key=e=>{if(e.key==='Escape'&&!panel.hidden){set(false);button.focus()}};button.addEventListener('click',click);document.addEventListener('keydown',key);return {close:()=>set(false),destroy(){set(false);button.removeEventListener('click',click);document.removeEventListener('keydown',key)}}}
export function modal({title,body,actions=[],nested=false,rotate=false}={}){
 const d=document.createElement('dialog');d.className='hds-dialog'+(rotate?' hds-dialog--rotate':'');d.dataset.nested=String(nested||!!document.querySelector('dialog[open]'));d.setAttribute('aria-label',title||'Dialog');
 const close=iconButton('close','Lukk');close.classList.add('hds-close');d.append(close);
 const h=document.createElement('h2');h.textContent=title||'';d.append(h);
 if(body instanceof Node)d.append(body);else if(body){const p=document.createElement('p');p.textContent=body;d.append(p)}
 let value=null;const finish=v=>{value=v;d.close()};close.onclick=()=>finish(null);
 if(actions.length){const row=document.createElement('div');row.className='hds-actions';for(const a of actions){const b=document.createElement('button');b.type='button';b.className='hds-button hds-button--'+(a.primary?'primary':'secondary');b.textContent=a.label;b.onclick=()=>finish(a.value);row.append(b)}d.append(row)}
 const previous=document.activeElement;const result=new Promise(resolve=>d.addEventListener('close',()=>{d.remove();if(previous?.isConnected)previous.focus();resolve(value)},{once:true}));document.body.append(d);d.showModal();return {element:d,result,close:()=>finish(null)};
}
export async function confirmAction({title,body,label='Bekreft',nested=false}){return (await modal({title,body,nested,actions:[{label,value:true,primary:true}]}).result)===true}
export async function requireLandscape({nested=false,signal}={}){
 if(signal?.aborted)return false;const mq=matchMedia('(orientation: landscape)');if(mq.matches)return true;
 const prompt=modal({title:'Snu telefonen!',rotate:true,nested});let ready=false;
 const change=()=>{if(mq.matches&&prompt.element.open){ready=true;prompt.close()}};
 const abort=()=>{ready=false;prompt.close()};mq.addEventListener('change',change);signal?.addEventListener('abort',abort,{once:true});change();
 try{await prompt.result;return ready&&!signal?.aborted}finally{mq.removeEventListener('change',change);signal?.removeEventListener('abort',abort)}
}
export function pulse(element){element.classList.remove('hds-pulse');void element.offsetWidth;element.classList.add('hds-pulse')}
export function introOnce(element,key){if(!key||matchMedia('(prefers-reduced-motion: reduce)').matches)return false;try{if(localStorage.getItem('hds-intro:'+key))return false;localStorage.setItem('hds-intro:'+key,'1')}catch{return false}element.classList.add('hds-intro');element.addEventListener('animationend',()=>element.classList.remove('hds-intro'),{once:true});return true}

/* HDS 1.1 — outlined header rule cards; existing click handlers are preserved. */
export function ruleCardButton(button){
 if(!button||button.dataset.hdsRuleReady)return;
 button.dataset.hdsRuleReady='1';
 const header=button.closest('header');if(!header)return;
 const bg=getComputedStyle(header).backgroundImage;
 const colors=bg.match(/rgba?\([^)]*\)/g);
 const solid=getComputedStyle(header).backgroundColor;
 button.style.setProperty('--hds-rule-bg',colors?.at(-1)||(solid==='rgba(0, 0, 0, 0)'?'#294a67':solid));
 button.classList.add('hds-rule-button');
 const face=document.createElement('span');face.className='hds-rule-face';face.setAttribute('aria-hidden','true');
 const label=document.createElement('span');label.className='hds-rule-label';label.textContent='Regelkort';
 const glyph=iconButton('book','Regelkort').firstElementChild;face.append(glyph,label);button.replaceChildren(face);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  requestAnimationFrame(()=>{button.classList.add('hds-rule-intro');setTimeout(()=>button.classList.remove('hds-rule-intro'),2300)});
 }
 button.addEventListener('click',()=>button.classList.remove('hds-rule-intro'));
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)button.classList.add('hds-rule-compact');else setTimeout(()=>button.classList.add('hds-rule-compact'),2950);
}
