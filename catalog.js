(async()=>{
 const fallback=[{points:700,price_usdt:5},{points:1500,price_usdt:10,featured:true},{points:3200,price_usdt:20},{points:5950,price_usdt:35},{points:9000,price_usdt:50},{points:14630,price_usdt:77}];
 let packs=fallback;
 try{const r=await fetch('/api/catalog');if(r.ok){const data=await r.json();if(data.packs?.length)packs=data.packs}}catch{}
 const box=document.getElementById('pointPacks');
 for(const p of packs){
  const b=document.createElement('button');b.className='pack'+(p.featured?' featured':'');b.dataset.pack=String(p.points);
  const n=document.createElement('b');n.textContent=Number(p.points).toLocaleString();
  const label=document.createElement('span');label.textContent='POINTS';
  const price=document.createElement('strong');price.textContent=Number(p.price_usdt).toFixed(2)+' USDT';
  b.append(n,label,price);b.onclick=()=>startCheckout(String(p.points));box.append(b);
 }
})();