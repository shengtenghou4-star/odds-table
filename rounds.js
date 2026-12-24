const PRODUCT='odds-table';
const tracks=[PRODUCT];
const icons=['M10 10h23v23H10z M16 16h.1M27 27h.1M21.5 21.5h.1M27 16h.1M16 27h.1 M19 6l17 3 3 16'];
function glyph(i){return '<svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3.3" stroke-linejoin="round" stroke-linecap="round" d="'+icons[i]+'"/></svg>'}
const E=v=>String(v).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
function rng(v){return ()=>{v=(Math.imul(v,1664525)+1013904223)>>>0;return v/4294967296}}
function shuffle(a,r=Math.random){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const dims=[6,6,6,6,6,12,6,10,6,6];
function generate(i,seed){
 const v=seed%dims[i],r=rng(Math.imul(seed+13,317701)),n=(b=6)=>Math.floor(r()*b)+1;
 const num=(prompt,ans,eq,extra='')=>({kind:'number',prompt,ans,eq,extra});
 if(i===0){
  const a=[n(5)+1,n(4)+1,n(12),n(4)+1,n(9)+2,n(8)+1][v],b=n(9)+2,c=n(5),sum=a+b+c;
  const ans=[1/(2**a),(7-a)/6,sum/3,b/a-c,a*(a-1)/2,(a-1)/(a+b-1)][v];
  return {v,a,b,c,...num(t(['coin','dice','mean','profit','comb','cond'][v],{a,b,c}),ans,['1 / 2^'+a,'(7 − '+a+') / 6','('+a+' + '+b+' + '+c+') / 3',b+' / '+a+' − '+c,a+' × '+(a-1)+' / 2',(a-1)+' / '+(a+b-1)][v],v===2?[a,b,c].join('   ·   '):'')}
 }

}
function makeSet(i){const pool=shuffle(Array.from({length:dims[i]},(_,j)=>j));return topics(pool).slice(0,5).map(v=>Math.floor(Math.random()*1000000)*dims[i]+v)}
function asNumber(s){
 s=s.trim().normalize('NFKC').replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[٫,]/g,'.').replace('−','-').replace('٪','%')
 if(!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:\/\d+\.?\d*|%)?$/.test(s))return NaN;
 if(s.endsWith('%'))return +s.slice(0,-1)/100
 const [a,b=1]=s.split('/');return a/b
}
