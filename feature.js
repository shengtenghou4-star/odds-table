function topics(pool){
 if(!skills[0].attempts)return [0,...pool.filter(n=>n!==0)]
 return pool
}
function banner(){return `<div class="mast"><div><small>${"MONTE CARLO   /   P(X)"}</small><h1>${lang==='cn'&&run()?.deck[run().idx]%6===0?"连续抛硬币，全是正面的概率有多小？":t('subtitle')}</h1></div>${button(t('library')+' ↗','special','dark')}</div>`}
function custom(v){
 if(v.v===0)return '<div class="coins">'+Array(v.a).fill('<span>H</span>').join('')+'</div>'
 if(v.v===1)return '<div class="coins">'+[1,2,3,4,5,6].map(x=>'<b style="opacity:'+(x>=v.a?1:.3)+'">'+String.fromCharCode(9855+x)+'</b>').join('')+'</div>'
 if(v.v===4)return '<div class="coins">'+Array.from({length:v.a},(_,n)=>'<em>'+(n+1)+'</em>').join('')+'</div>'
 if(v.v===5)return '<div class="coins">'+Array(v.a-1).fill('<span class="red"></span>').join('')+Array(v.b).fill('<span class="blue"></span>').join('')+'</div>'
 return '<pre>'+(v.extra||'1 / '+v.a+'   ×   '+v.b+'   −   '+v.c)+'</pre>'
}
function widget(r){return r?button(t('sim'),'sim','wide')+'<div id="trial"></div>':''}
function after(){return ''}
function activate(r){
 if(!r)return
 $('[data-do="sim"]').onclick=()=>{
  const {a,b,c,v}=q,n=k=>Math.floor(Math.random()*k)
  let total=0
  for(let j=0;j<1000;j++)total+=[Number(n(2**a)===0),Number(n(6)+1>=a),[a,b,c][n(3)],(n(a)===0?b:0)-c,0,Number(n(a+b-1)<a-1)][v]
  if(v===4){
   const pairs=new Set()
   for(let j=0;j<1000;j++){const x=n(a);let y=n(a-1);if(y>=x)y++;pairs.add([x,y].sort().join('-'))}
   $('#trial').textContent='|{i, j}| ≈ '+pairs.size
  }else $('#trial').textContent=(v===3||v===2?'E ≈ ':'P ≈ ')+(total/1000)
 }
}
