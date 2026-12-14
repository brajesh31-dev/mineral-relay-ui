const cap=(n,min,max)=>Math.max(min,Math.min(max,n));
const unit=n=>cap(n,0,1);
const part=(n,a,b)=>unit((n-a)/(b-a));
const mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>1-(1-t)**3;
const smooth=t=>t*t*(3-2*t);
const pulse=(n,a,b)=>n<=a||n>=b?0:Math.sin(Math.PI*part(n,a,b))**2;
const num=(v,last,max)=>(typeof v==='number'||typeof v==='string')&&String(v).trim()!==''&&Number.isFinite(Number(v))?cap(Math.round(Number(v)),0,max):last;
class MineralControl extends HTMLElement{
 static observedAttributes=['value','disabled'];
 #value=0;#pose={};
 #field;#fields;#out;#art;
 #reduced=matchMedia('(prefers-reduced-motion: reduce)');
 #motion=0;#time=0;#running=false;
 #held=NaN;#armed=-Infinity;#effort=.45;
 #motionChange=()=>this.#snap();
 constructor(){
  super();this.attachShadow({mode:'open'});
  this.shadowRoot.innerHTML=`<style>:host{display:block;color:#fcf1ee;font:500 .94rem/1.48 system-ui,sans-serif}article{overflow:hidden;border:1px solid #ad8a95;border-radius:15px;background:linear-gradient(145deg,#614259,#3b2e42 72%)}svg{display:block;width:100%;aspect-ratio:2/1;background:#453347}.label{fill:#f2dcc7;font:12px monospace}.bed{fill:url(#brass);stroke:#d6b6ac;stroke-width:2}.panel{padding:1rem 1.12rem}h2{font:600 1.42rem/1.15 Georgia,serif;margin:0}p{color:#f0dad9;margin:.35rem 0 .72rem}fieldset{border:0;padding:0;margin:0;min-inline-size:0;display:flex;flex-wrap:wrap;gap:.5rem .8rem;align-items:center}label{display:flex;align-items:center;gap:.45rem}input{accent-color:#e5b6c0;max-width:100%;min-height:44px}input[type=range]{width:clamp(88px,30vw,150px)}button,select{color:#fceade;background:#483242;border:1px solid #c5a1ac;border-radius:8px;padding:.45rem .74rem;min-height:44px;font:inherit}button:disabled{opacity:.57}progress{max-width:100%;accent-color:#e8beb0}:is(button,select,input):focus-visible{outline:3px solid #ffd09e;outline-offset:4px}output{color:#f5dbc1;display:block;font-size:.83rem;margin-top:.55rem;letter-spacing:.08em}.needle{transform-origin:360px 176px}.beam{transform-origin:360px 173px}.cards{transition:transform 620ms cubic-bezier(.22,.89,.24,1)}.w1,.w2,.w4{transition:opacity 380ms ease}@media(prefers-reduced-motion:reduce){.cards,.w1,.w2,.w4{transition:none}}</style><article><svg viewBox="0 0 720 360" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
<linearGradient id="bench" x2="0" y2="1"><stop stop-color="#573d56"/><stop offset="1" stop-color="#292735"/></linearGradient><linearGradient id="brass"><stop stop-color="#7a5c5d"/><stop offset=".37" stop-color="#d8b892"/><stop offset=".58" stop-color="#a58076"/><stop offset="1" stop-color="#6b5969"/></linearGradient><linearGradient id="quartz" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#634d7e"/><stop offset=".39" stop-color="#9e83b0"/><stop offset=".51" stop-color="#7f6993"/><stop offset="1" stop-color="#e3c5db"/></linearGradient><linearGradient id="lightband" x2="0" y2="1"><stop stop-color="#f9e4b6"/><stop offset=".43" stop-color="#d3acb7"/><stop offset="1" stop-color="#8c739f"/></linearGradient><radialGradient id="glow"><stop stop-color="#eac4e8" stop-opacity=".59"/><stop offset="1" stop-color="#eac4e8" stop-opacity="0"/></radialGradient>
<pattern id="etch" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M0 25L25 0M0 0h25" stroke="#e1c4d2" stroke-opacity=".11"/><circle cx="1" cy="1" r="1" fill="#e4c9d2" opacity=".48"/></pattern><clipPath id="slot"><rect x="222" y="103" width="277" height="152" rx="7"/></clipPath></defs>
<rect x="4" y="4" width="712" height="352" rx="18" fill="url(#bench)" stroke="#ab8998" stroke-width="2"/><rect x="17" y="17" width="686" height="326" rx="12" fill="url(#etch)" stroke="#9c7e8b"/>
<path d="M31 80V31h51m556 0h51v49m0 198v51h-51m-556 0H31v-51" stroke="#e0b991" stroke-width="2" fill="none"/>
<path d="M18 285l75-35 33 10 49-19 70 28 66-21 29 21 70-29 70 25 56-17 58 20 85-25 23 18v68H18z" fill="#230f2d" opacity=".29"/>
<path d="M31 285l166-13 143 14 136-20 171 18m-605 16l181-16 131 13 130-14 187 11" stroke="#d4aeb4" opacity=".36" fill="none"/>
<g opacity=".32" fill="#d0a394"><circle cx="88" cy="114" r="4"/><circle cx="88" cy="114" r="1.5" fill="#483a49"/><circle cx="633" cy="237" r="4"/><circle cx="633" cy="237" r="1.5" fill="#483a49"/></g>
<rect x="45" y="44" width="248" height="24" rx="4" fill="#473346" stroke="#a0808d"/><text x="56" y="61" class="label" letter-spacing="2">MINERAL RELAY / BENCH 07</text><rect x="173" y="95" width="377" height="157" rx="10" class="bed"/><path d="M185 229h355m-355 9h355" stroke="#866e6c" stroke-width="1.4"/><path d="M185 180h146" stroke="#fce8af" stroke-width="4"/><ellipse class="aura" cx="432" cy="173" rx="154" ry="76" fill="url(#glow)"/><g class="spectrum" fill="none" stroke-width="4.5" stroke-linecap="round"><path d="M385 180L536 118" stroke="#fad29c"/><path d="M385 180L536 142" stroke="#f2a0ad"/><path d="M385 180L536 167" stroke="#d796ea"/><path d="M385 180L536 193" stroke="#a5a5f8"/><path d="M385 180L536 224" stroke="#a8ece7"/></g><g class="prism"><path d="M335 111l70 38-37 72-62-41z" fill="url(#quartz)" stroke="#e3d1e8" stroke-width="2"/><path d="M335 111l33 110-62-41z" fill="#705979" opacity=".64"/><path d="M335 111l70 38-65 10-34 21z" fill="#dbc0e4" opacity=".6"/><path d="M340 159l65-10-37 72z" fill="#8578b0" opacity=".52"/><path d="M337 117l28 91m-19-50l47-7" stroke="#f4e7f4" stroke-width="1.4" opacity=".74"/><path d="M318 177l15-9m-9 16l13-7m19-47l22 11m-17-1l20 9m-17 44l19-6m-16 16l11-7" stroke="#ead7eb" stroke-width=".75" opacity=".49" fill="none"/></g><rect class="clamp" x="295" y="211" width="121" height="13" rx="4" fill="url(#brass)" stroke="#d9b589"/><path d="M230 103v131m268-131v131" stroke="#b5896e" opacity=".27" stroke-dasharray="2 6"/><text x="49" y="319" class="label" letter-spacing="2">PRISM COUPLER / 01</text></svg><div class="panel"><h2>Prism Coupler</h2><p>Tension the cradle, then couple the prism to split the light.</p><fieldset aria-label="Prism Coupler"><button id="a" type="button" aria-pressed="false">Couple prism</button></fieldset><output aria-hidden="true"></output></div></article>`;
  this.#art=this.shadowRoot.querySelector('svg');this.#field=this.shadowRoot.querySelector('fieldset');this.#out=this.shadowRoot.querySelector('output');this.#fields=[...this.#field.querySelectorAll('button,input,select')];const [a,b]=this.#fields;
  a.addEventListener('pointerdown',()=>this.#hold());a.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter')this.#hold()});a.addEventListener('pointerup',()=>this.#arm());a.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')this.#arm()});for(const event of ['blur','pointercancel','pointerleave'])a.addEventListener(event,()=>this.#abort());a.addEventListener('click',()=>this.#set(1-this.#value,true));
 }
 connectedCallback(){this.#reduced.addEventListener('change',this.#motionChange);this.#render();this.#snap()}
 disconnectedCallback(){this.#reduced.removeEventListener('change',this.#motionChange);this.#stop();this.#snap()}
 attributeChangedCallback(name,old,raw){if(name==='disabled'){if(this.disabled){this.#stop();this.#snap()}this.#render()}else this.value=raw===null?0:raw}
 get disabled(){return this.hasAttribute('disabled')}
 set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 get value(){return this.#value}
 set value(v){this.#set(v,false)}
 #set(v,emit){
  const old=this.#value;
  this.#value=num(v,old,1);
  
  this.#render();
  if(old===this.#value){return}
  if(!this.isConnected||this.#reduced.matches)this.#snap();else{this.#arm();const effort=performance.now()-this.#armed<255?this.#effort:.45;this.#armed=-Infinity;const from={...this.#pose},open=Boolean(this.#value);this.#animate(open?1080:780,ms=>({open:mix(from.open??old,this.#value,ease(part(ms,open?99:0,open?633:510))),light:mix(from.light??old,this.#value,smooth(part(ms,open?337:0,open?771:480))),wake:(open?(.29+.7*effort):.23*(from.wake??0))*pulse(ms,open?419:28,open?1023:562),tension:(from.tension??0)*(1-part(ms,0,326))}),()=>({open:this.#value,light:this.#value}));}
  if(emit)this.#emit();
 }
 #emit(){this.dispatchEvent(new CustomEvent('mineral-value-change',{bubbles:true,composed:true,detail:{value:this.value}}))}
 #render(){const v=this.#value,out=this.#out,[a,b]=this.#fields;this.#field.disabled=this.disabled;a.setAttribute('aria-pressed',String(Boolean(v)));a.textContent=v?'Decouple prism':'Couple prism';out.value=v?'COUPLED':'UNCOUPLED';}
 #draw(m){this.#pose=m;const v=this.#value,q=s=>this.#art.querySelector(s),sty=s=>q(s).style;const o=m.open??v,light=m.light??v;sty('.prism').transform='translateY('+((1-o)*23)+'px)';sty('.clamp').transform='translateX('+((m.tension??0)*17)+'px)';sty('.spectrum').opacity=String(unit(light*.65+(m.wake??0)*.37));sty('.aura').opacity=String(unit(light*.45+(m.wake??0)*.54));}
 #snap(){cancelAnimationFrame(this.#motion);this.#motion=0;this.#held=NaN;this.#draw({});}
 #animate(len,draw,rest){
  cancelAnimationFrame(this.#motion);const start=performance.now();
  const tick=now=>{const time=Math.max(0,now-start);if(time>=len){this.#motion=0;this.#draw(rest());return}this.#draw(draw(time));this.#motion=requestAnimationFrame(tick);};
  this.#motion=requestAnimationFrame(tick);
 }
 #stop(){cancelAnimationFrame(this.#motion);this.#motion=0;this.#running=false}
 #hold(){
 if(this.disabled||this.#value||this.#reduced.matches||Number.isFinite(this.#held))return;
 const at=performance.now();this.#held=at;
 const tick=now=>{if(this.#held!==at)return;const tension=part(now-at,0,540);this.#draw({...this.#pose,tension});if(tension<1)requestAnimationFrame(tick)};
 requestAnimationFrame(tick);
}
#arm(){
 if(!Number.isFinite(this.#held))return;
 this.#effort=.45+.55*part(performance.now()-this.#held,0,540);
 const mark=this.#armed=performance.now();this.#held=NaN;
 setTimeout(()=>{if(this.#armed===mark&&!this.#value){this.#armed=-Infinity;this.#draw({...this.#pose,tension:0})}},260)
}
#abort(){
 if(!Number.isFinite(this.#held))return;
 this.#held=NaN;this.#armed=-Infinity;
 if(!this.#motion){const from=this.#pose.tension??0;this.#animate(195,ms=>({...this.#pose,tension:from*(1-part(ms,0,193))}),()=>({}))}
}
}
if(!customElements.get('mineral-prism'))customElements.define('mineral-prism',MineralControl);
export {MineralControl};
