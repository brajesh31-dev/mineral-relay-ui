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
 #value=[24,76];#pose={};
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
<rect x="45" y="44" width="248" height="24" rx="4" fill="#473346" stroke="#a0808d"/><text x="56" y="61" class="label" letter-spacing="2">MINERAL RELAY / BENCH 07</text><rect x="217" y="89" width="286" height="179" rx="13" class="bed"/><path d="M237 100h246v154H237z" fill="#44344a"/><rect x="277" y="111" width="166" height="128" rx="7" fill="url(#quartz)" opacity=".37"/><rect class="band" x="278" y="151" width="164" height="54" fill="url(#lightband)" opacity=".8"/><path class="lower" d="M266 239h190" stroke="#f4dab0" stroke-width="2" stroke-dasharray="5 5"/><path class="upper" d="M266 239h190" stroke="#c5d6f3" stroke-width="2" stroke-dasharray="5 5"/><path d="M247 119h16m-16 19h10m-10 19h16m-16 19h10m-10 19h16m-16 19h10m-10 19h16m193-114h16m-10 19h10m-16 19h16m-10 19h10m-16 19h16m-10 19h10m-16 19h16" stroke="#ddc1b2" opacity=".66"/><text x="49" y="319" class="label" letter-spacing="2">LIGHT GATE BAND / 04</text></svg><div class="panel"><h2>Light Gate Band</h2><p>Set two physical-looking aperture marks without crossing their ranges.</p><fieldset aria-label="Light Gate Band"><label>Lower edge <input id="a" type="range" min="0" max="100" value="24"></label><label>Upper edge <input id="b" type="range" min="0" max="100" value="76"></label></fieldset><output aria-hidden="true"></output></div></article>`;
  this.#art=this.shadowRoot.querySelector('svg');this.#field=this.shadowRoot.querySelector('fieldset');this.#out=this.shadowRoot.querySelector('output');this.#fields=[...this.#field.querySelectorAll('button,input,select')];const [a,b]=this.#fields;
  a.addEventListener('input',()=>this.#set([+a.value,this.#value[1]],true));b.addEventListener('input',()=>this.#set([this.#value[0],+b.value],true));
 }
 connectedCallback(){this.#reduced.addEventListener('change',this.#motionChange);this.#render();this.#snap()}
 disconnectedCallback(){this.#reduced.removeEventListener('change',this.#motionChange);this.#stop();this.#snap()}
 attributeChangedCallback(name,old,raw){if(name==='disabled'){if(this.disabled){this.#stop();this.#snap()}this.#render()}else this.value=raw===null?[24,76]:raw.split(',')}
 get disabled(){return this.hasAttribute('disabled')}
 set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 get value(){return [...this.#value]}
 set value(v){this.#set(v,false)}
 #set(v,emit){
  const old=this.#value;
  if(!Array.isArray(v)||v.length!==2)return;const [a,b]=v.map((n,i)=>num(n,old[i],100));this.#value=[Math.min(a,b),Math.max(a,b)];
  
  this.#render();
  if(old.every((n,i)=>n===this.#value[i])){return}
  if(!this.isConnected||this.#reduced.matches)this.#snap();else{this.#draw({});}
  if(emit)this.#emit();
 }
 #emit(){this.dispatchEvent(new CustomEvent('mineral-value-change',{bubbles:true,composed:true,detail:{value:this.value}}))}
 #render(){const v=this.#value,out=this.#out,[a,b]=this.#fields;this.#field.disabled=this.disabled;a.max=v[1];b.min=v[0];a.value=v[0];b.value=v[1];out.value=v[0]+'% TO '+v[1]+'%';}
 #draw(m){this.#pose=m;const v=this.#value,q=s=>this.#art.querySelector(s),sty=s=>q(s).style;q('.band').setAttribute('y',String(239-v[1]*1.24));q('.band').setAttribute('height',String((v[1]-v[0])*1.24));sty('.lower').transform='translateY('+(-v[0]*1.24)+'px)';sty('.upper').transform='translateY('+(-v[1]*1.24)+'px)';}
 #snap(){cancelAnimationFrame(this.#motion);this.#motion=0;this.#held=NaN;this.#draw({});}
 #animate(len,draw,rest){
  cancelAnimationFrame(this.#motion);const start=performance.now();
  const tick=now=>{const time=Math.max(0,now-start);if(time>=len){this.#motion=0;this.#draw(rest());return}this.#draw(draw(time));this.#motion=requestAnimationFrame(tick);};
  this.#motion=requestAnimationFrame(tick);
 }
 #stop(){cancelAnimationFrame(this.#motion);this.#motion=0;this.#running=false}
 
}
if(!customElements.get('mineral-gate'))customElements.define('mineral-gate',MineralControl);
export {MineralControl};
