/* 度数分布・代表値GAMBA：図の場面とボタンのつけ先 */
(function(){
const U=()=>window.VXU,RED='#e03131',BLU='#1971c2',ORG='#e8590c',GRN='#2f9e44',INK='#343a40';
window.VXFG={
 /* 全体の中の割合の帯 */
 obi(f,t){const {svg,T}=U();const n=f.v.reduce((a,b)=>a+b,0);let x=10,b=T(220,24,f.top||'',INK,16);const col=['#ffc078','#a5d8ff','#b2f2bb','#ffec99','#eebefa'];
  f.v.forEach((v,i)=>{const w=420*v/n;b+=`<rect x="${x}" y="40" width="${w}" height="54" fill="${f.hi==null||f.hi===i?col[i]:'#f1f3f5'}" stroke="${INK}" stroke-width="2"/>`;if(w>24)b+=T(x+w/2,73,v+'人',INK,14);if(f.lab&&t>(i+.5)/(f.v.length+.5))b+=T(x+w/2,(i%2&&w<60)?136:114,f.lab[i],RED,14);x+=w});return svg(440,146,b)},
 /* でこぼこをならすと平均 */
 nara(f,t){const {svg,T,L,ez}=U();const n=f.v.length,m=f.v.reduce((a,b)=>a+b,0)/n,mx=Math.max(...f.v),w=400/n,H=v=>v/mx*150,u=f.keep?0:ez(Math.max(0,Math.min(1,(t-.25)/.6)));let b='';
  f.v.forEach((v,i)=>{const h=H(v+(m-v)*u);b+=`<rect x="${30+i*w+3}" y="${180-h}" width="${w-6}" height="${h}" fill="#a5d8ff" stroke="${BLU}" stroke-width="2"/>`+T(30+i*w+w/2,196,v,INK,13)});
  b+=L(24,180,436,180,INK,2);if(!f.keep&&t>.85)b+=L(24,180-H(m),436,180-H(m),RED,3,'8 5')+T(230,180-H(m)-10,'平均 '+m,RED,18);return svg(444,204,b)},
 /* 度数の棒 */
 bars(f,t){const {svg,T,L}=U();const n=f.v.length,mx=Math.max(...f.v),w=400/n;let b='';f.v.forEach((v,i)=>{const h=v/mx*140*Math.min(1,t*2),on=f.hi===i&&t>.6;b+=`<rect x="${30+i*w}" y="${172-h}" width="${w}" height="${h}" fill="${on?'#ffe066':'#a5d8ff'}" stroke="${BLU}" stroke-width="2"/>`+T(30+i*w+w/2,166-h,v,on?RED:INK,15);if(f.kc)b+=T(30+i*w+w/2,208,f.kc[i],on?RED:'#868e96',on?17:13)});
  for(let i=0;i<=n;i++)b+=T(30+i*w,188,f.lo+i*f.w,INK,12);b+=L(24,172,436,172,INK,2);if(f.kc)b+=T(230,226,'↑ 階級値（階級の真ん中）',GRN,13);return svg(444,232,b)},
 /* 階級の真ん中 */
 kai(f,t){const {svg,T,L,ez}=U();const X=v=>40+(v-f.a)/(f.b-f.a)*360,m=(f.a+f.b)/2,u=ez(t);let b=L(20,90,424,90,INK,2)+T(X(f.a),122,f.a,INK,18)+T(X(f.b),122,f.b,INK,18)+`<rect x="40" y="60" width="360" height="30" fill="#d0ebff" stroke="${BLU}" stroke-width="2"/>`+T(220,40,f.a+f.u+'以上 '+f.b+f.u+'未満',BLU,16);
  [[f.a,1],[f.b,-1]].forEach(([a,s])=>{b+=L(X(a),90,X(a+(m-a)*u),90,ORG,5)});if(t>.85)b+=L(X(m),52,X(m),98,RED,4)+T(X(m),126,f.q?'？':m,RED,22);return svg(440,140,b)},
 /* いちばん大きい数を変えて、平均値と中央値をくらべる */
 out:{ctl:[{k:'v',lab:'いちばん大きい数',min:10,max:46,step:4}],draw(f,t,v){const {svg,T,L}=U();const d=[3,4,4,5,7,8,9,9,v.v],s=d.reduce((a,b)=>a+b,0)/9,X=q=>20+q/48*400;let b=L(16,100,430,100,INK,2);const c={};d.forEach(q=>{c[q]=(c[q]||0)+1;b+=`<circle cx="${X(q)}" cy="${100-c[q]*17+7}" r="7.5" fill="${q===v.v?'#ffa8a8':'#a5d8ff'}" stroke="${INK}"/>`});for(let q=0;q<=48;q+=8)b+=T(X(q),118,q,'#868e96',12);
   b+=L(X(7),40,X(7),104,GRN,3)+T(X(7),32,'中央値 7',GRN,15)+L(X(s),124,X(s),150,RED,3)+T(Math.max(70,X(s)),168,'平均値 約'+(Math.round(s*10)/10),RED,15);return svg(440,176,b)}}
};
window.VXHOOK=function(add){
 const go=(el)=>()=>{const m=el.parentElement&&[...el.closest('section').querySelectorAll('.tag.mini')].find(m=>el.compareDocumentPosition(m)&4);(m||el).scrollIntoView({behavior:'smooth',block:'center'})};
 const E=[...document.querySelectorAll('.tag.ex')].map(t=>t.closest('.card'));
 const want=['相対度数','うでたてふせ','体重の表','並べかえて','最頻値を探'];
 E.forEach((c,i)=>{if(c.textContent.indexOf(want[i])<0){console.warn('vx: 例題がちがう',i);return}
  if(i<3)add(['r1','m1','c1'][i],c,'end',go(c));
  else if(i===3)['d1','d2','d3'].forEach(k=>{const d=document.createElement('div');c.append(d);add(k,d,'end',go(c))});
  else{add('s1',c.querySelector('#modeOut'),'after',go(c));add('s2',c.querySelector('#m2'),'after',go(c))}})};
})();
