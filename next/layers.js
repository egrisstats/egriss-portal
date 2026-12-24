/* Portal: the globe stays in the centre for GAIN, SDG and ID Questions; the text is laid out around it */
(function(){
const st=document.createElement('style');st.textContent=`.wrap{max-width:1360px!important}.side .chead{flex-direction:column;align-items:flex-start;gap:12px}.side .chead h2{font-size:21px;line-height:1.25}.side .chead>span,.side .chead>a,.side .chead>button{margin-left:0!important}.side .band{padding:16px}.side .ptiles{grid-template-columns:1fr;gap:0}.side .ptiles div{flex-direction:row;align-items:baseline;gap:10px;border:0;border-top:1px solid var(--line);border-radius:0;background:none;padding:9px 0}.side .ptiles b{font-size:21px;min-width:2.2em}.side .ptiles span{font-size:13px;color:var(--soft)}
.side .fnd .fr>span{flex:1 0 100%}.side .fnd .chip{padding:0 9px;font-size:13px}.side .fnd .fl{max-height:none}.side .ccard{display:contents}.side .clist{max-height:420px!important}.side .kex,.side .kmapcol{min-width:0;width:auto}.side .czr{grid-template-columns:minmax(0,1fr) auto!important;gap:3px 10px}.side .czr .czb{grid-column:1/-1;order:3;height:5px}.side .czr>.pill{grid-column:1/-1;justify-self:start;order:2}.side .wsbtn,.side .actbtn{white-space:normal;text-align:left;height:auto}#main.cty>.under{display:grid;grid-template-columns:repeat(auto-fit,minmax(480px,1fr));gap:14px;align-items:start}#main.cty>.under>*{min-width:0}#main.cty>.sideR:empty{display:none}`;document.head.append(st);
const main=$('main'),mid=main.querySelector('.cmapcol'),P=$('panel'),L=document.createElement('div'),R=document.createElement('div');L.className='side sideL';R.className='side sideR';mid.classList.add('mid');P.classList.add('under');main.classList.add('around');mid.before(L);mid.after(R);
function arrange(){const k=[...P.children],take=(t,e)=>e&&t.append(e),hd=k.find(e=>e.matches('.chead')),bk=k.find(e=>e.matches('.fback'));take(L,bk);take(L,hd);
  main.classList.toggle('cty',level==='country');if(level==='country'){const b=k.filter(e=>!e.matches('.chead,.fback,details,.lrn'));const n=layer==='gain'?2:1;b.slice(0,n).forEach(e=>take(L,e));b.slice(n,n+1).forEach(e=>take(R,e));return}
  const cc=P.querySelector('.ccard');if(cc){take(L,cc.querySelector('.kmapcol'));take(R,cc.querySelector('.kex'));cc.remove();return}
  const b=k.filter(e=>e.matches('.band,.fl')&&!e.matches('details,.lrn'));if(!chosen){take(L,b[0]);b.slice(1).forEach(e=>take(e.id||e.querySelector('input')?R:L,e));return}
  take(L,b[0]);b.slice(1).forEach(e=>take(e.matches('.fl')?L:R,e))}
const _r=render;render=function(){L.innerHTML='';R.innerHTML='';_r.apply(this,arguments);arrange()};
let sw=null,off=null,offP=null;const cv=$('gcv');
/* old: the layer we come from, drawn live so the globe can keep turning; or img: a picture, when we come from another page */
function wash(o){const spin=sw?sw.spin:o.spin;sw={...o,spin,t0:performance.now(),r0:G.rot[0]};G.spin=false;(function go(){if(!sw)return;const p=(performance.now()-sw.t0)/(sw.ms||SKIN.ms);if(p>=1){const s=sw;sw=null;grow=window.TMODE?0:1;G.spin=s.spin;draw();return}if(sw.turn&&G.spin===false)G.rot[0]=sw.r0+sw.turn*SKIN.ease(p);draw();requestAnimationFrame(go)})()}
const wrapGlobe=(img,col,spin,ms)=>wash({img,col,spin,turn:0,ms});
const _d=draw;draw=function(){if(!(sw&&G&&level==='world'&&view==='3d')){_d.apply(this,arguments);return}
  const p=Math.max(0,Math.min(1,(performance.now()-sw.t0)/(sw.ms||SKIN.ms))),e=SKIN.ease(p);let src=sw.img;
  if(sw.old){if(!off){off=document.createElement('canvas')}if(off.width!==cv.width||off.height!==cv.height){off.width=cv.width;off.height=cv.height}const c=G.ctx,P=G.path,l=layer;G.ctx=off.getContext('2d');G.path=d3.geoPath(G.proj,G.ctx);layer=sw.old;weights();grow=1-.55*SKIN.soft((p-.15)/.7);_d();G.ctx=c;G.path=P;layer=l;weights();src=off}
  grow=window.TMODE?0:.35+.65*SKIN.soft((p-.2)/.7);_d.apply(this,arguments);G.ctx.setTransform(G.dpr,0,0,G.dpr,0,0);SKIN.over(G.ctx,src,G.W,G.H,G.tr[0],G.tr[1],G.k,e,sw.col)};
window.WASH=l=>{if(!SKIN.calm&&G&&level==='world'&&view==='3d'&&!busy){flow();wash({old:layer,col:LAYER[l].col,spin:G.spin,turn:chosen?0:46})}};window.wrapSkin=wrapGlobe;const flow=()=>{main.classList.remove('flowin');void main.offsetWidth;main.classList.add('flowin');clearTimeout(flow.t);flow.t=setTimeout(()=>main.classList.remove('flowin'),1500)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act=layer]');if(b&&b.dataset.v!==layer){flow();if(!SKIN.calm&&G&&level==='world'&&view==='3d'&&!busy)wash({old:layer,col:LAYER[b.dataset.v].col,spin:G.spin,turn:chosen?0:46});return}
  const a=e.target.closest('a[href*="gain_sdg_workstream"]');if(a){e.preventDefault();e.stopPropagation();location.href='../sdg/index.html'+(new URL(a.href).hash||'')}},true);
addEventListener('pagehide',()=>{if(G&&level==='world'&&view==='3d'){draw();SKIN.keep({rot:G.rot,layer,img:cv.toDataURL('image/webp',.9)})}});
addEventListener('flowin',flow);const from=SKIN.take();if(from&&from.rot)G.rot=from.rot;
render();dispatchEvent(new Event('resize'));draw();
if(from){flow();if(from.img&&!SKIN.calm&&from.layer!==layer){const im=new Image();im.onload=()=>wrapGlobe(im,LAYER[layer].col,true);im.src=from.img}}
})();
