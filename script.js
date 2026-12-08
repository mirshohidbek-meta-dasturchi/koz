const $=s=>document.querySelector(s),d=$("#dlg");
const load=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))??v}catch{return v}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
let cart=load("lx_cart",[]),fav=load("lx_fav",[]),cat="",orderId="";
const find=id=>PRODUCTS.find(p=>p.id===id),money=n=>n.toLocaleString("ru-RU")+" so‘m",sum=()=>cart.reduce((s,i)=>s+find(i.id).price*i.qty,0),clamp=n=>Math.min(10,Math.max(1,n));
const names={men:"Erkaklar",women:"Ayollar",unisex:"Unisex",computer:"Kompyuter"};
const show=h=>{d.innerHTML=`<button class="btn-close float-end" data-a="close" aria-label="Yopish"></button>${h}`;if(!d.open)d.showModal()};
function render(){
 const q=$("#q").value.toLowerCase(),s=+$("#sort").value;
 const l=PRODUCTS.filter(p=>(!cat||(cat==="fav"?fav.includes(p.id):p.cat===cat))&&p.name.toLowerCase().includes(q));
 if(s)l.sort((a,b)=>(a.price-b.price)*s);
 $("#grid").innerHTML=`<p>${l.length} ta mahsulot</p>`+l.map(p=>`<div class="col-6 col-lg-3"><div class="card h-100" data-id="${p.id}"><img src="assets/${p.id}.webp" alt="${p.name}" loading="lazy" data-a="view" class="card-img-top"><div class="card-body d-flex flex-column"><small>${names[p.cat]}</small><h6>${p.name}</h6><small>${p.desc}</small><b class="my-2 mt-auto">${money(p.price)}</b><button class="btn btn-gold btn-sm mb-1" data-a="add">Savatga</button><button class="btn btn-outline-secondary btn-sm mb-1" data-a="view">Batafsil</button><button class="btn btn-sm" data-a="fav">${fav.includes(p.id)?"♥":"♡"}</button></div></div></div>`).join("");
 $("#count").textContent=cart.reduce((n,i)=>n+i.qty,0);
}
const showCart=()=>show(`<h4>Savatcha</h4>${cart.map((i,n)=>`<div class="d-flex gap-2 align-items-center mb-2" data-n="${n}"><img src="assets/${i.id}.webp" width="56" alt=""><span class="me-auto">${find(i.id).name}<br>${money(find(i.id).price)}</span><button class="btn btn-sm" data-a="less">−</button>${i.qty}<button class="btn btn-sm" data-a="more">+</button><button class="btn btn-sm" data-a="del">🗑</button></div>`).join("")||"<p>Savatcha bo‘sh</p>"}<h5>Jami: ${money(sum())}</h5>${cart.length?'<button class="btn btn-gold" data-a="checkout">Buyurtma berish</button>':""}`);
function checkout(){orderId=Date.now()+"-"+Math.random().toString(36).slice(2);
 show(`<h4>Buyurtma</h4><p>${cart.map(i=>`${find(i.id).name} × ${i.qty}`).join("<br>")}<br><b>${money(sum())}</b></p><form class="d-grid gap-2"><input class="form-control" name="name" placeholder="Ism va familiya" required minlength="3"><input class="form-control" name="phone" type="tel" placeholder="+998901234567" required pattern="\\+998[0-9]{9}"><input class="form-control" name="address" placeholder="Manzil" required minlength="8"><textarea class="form-control" name="note" placeholder="Izoh" maxlength="300"></textarea><button class="btn btn-gold">Yuborish</button><div class="text-danger" id="err"></div></form>`)}
document.addEventListener("click",e=>{
 const c=e.target.closest("[data-c]");if(c){cat=c.dataset.c;render()}
 if(e.target.closest(".nav-link"))bootstrap.Collapse.getInstance($("#menu"))?.hide();
 const t=e.target.closest("[data-a]");if(!t)return;
 const a=t.dataset.a,box=t.closest("[data-id]"),p=box&&find(+box.dataset.id),n=t.closest("[data-n]")?.dataset.n;
 if(a==="close")d.close();
 if(a==="view")show(`<div data-id="${p.id}"><img class="big" src="assets/${p.id}.webp" alt="${p.name}">${p.img.length>1?p.img.map(x=>`<img src="assets/${x}.webp" width="64" data-a="pic" alt="Boshqa ko‘rinish">`).join(""):""}<h4>${p.name}</h4><p>${p.desc}</p><h5>${money(p.price)}</h5><button class="btn" data-a="dec">−</button><span class="qty">1</span><button class="btn" data-a="inc">+</button><button class="btn btn-gold" data-a="add">Savatga</button><div class="msg"></div></div>`);
 if(a==="pic")box.querySelector(".big").src=t.src;
 if(a==="inc"||a==="dec"){const x=box.querySelector(".qty");x.textContent=clamp(+x.textContent+(a==="inc"?1:-1))}
 if(a==="fav"){fav=fav.includes(p.id)?fav.filter(x=>x!==p.id):[...fav,p.id];save("lx_fav",fav);render()}
 if(a==="add"){const q=+(box.querySelector(".qty")?.textContent||1),old=cart.find(i=>i.id===p.id);old?old.qty=clamp(old.qty+q):cart.push({id:p.id,qty:q});save("lx_cart",cart);render();const m=box.querySelector(".msg");if(m)m.textContent="Savatga qo‘shildi";else t.textContent="✓ Qo‘shildi"}
 if(["more","less","del"].includes(a)){if(a==="del")cart.splice(n,1);else cart[n].qty=clamp(cart[n].qty+(a==="more"?1:-1));save("lx_cart",cart);render();showCart()}
 if(a==="checkout")checkout();
});
document.addEventListener("submit",async e=>{e.preventDefault();const f=e.target,b=f.querySelector(".btn");b.disabled=true;
 try{const r=await fetch("/api/order",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...Object.fromEntries(new FormData(f)),items:cart,orderId})});
  if(!r.ok)throw 0;cart=[];save("lx_cart",cart);render();show("<h4>✅ Buyurtmangiz qabul qilindi</h4><p>Tez orada bog‘lanamiz.</p>")}
 catch{f.querySelector("#err").textContent="Buyurtma yuborilmadi. Qayta urinib ko‘ring.";b.disabled=false}});
$("#q").oninput=$("#sort").onchange=render;$("#cartBtn").onclick=showCart;
const theme=l=>document.documentElement.dataset.bsTheme=l;
theme(load("lx_theme","light"));
$("#theme").onclick=()=>{const t=document.documentElement.dataset.bsTheme==="dark"?"light":"dark";theme(t);save("lx_theme",t)};
render();
