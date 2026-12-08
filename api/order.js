const PRODUCTS=require("../products.js");
const done=new Set(),hits=new Map(); // xotiradagi oddiy himoya: server qayta ishga tushsa tozalanadi
module.exports=async(req,res)=>{
 const fail=(c,error)=>res.status(c).json({ok:false,error});
 if(req.method!=="POST")return fail(405,"method");
 const {TELEGRAM_BOT_TOKEN:token,TELEGRAM_CHAT_ID:chat}=process.env; // Vercel Environment Variables
 if(!token||!chat)return fail(500,"config");
 const b=req.body||{},s=(v,m)=>String(v??"").trim().slice(0,m);
 const name=s(b.name,80),phone=s(b.phone,20),address=s(b.address,200),note=s(b.note,300),id=s(b.orderId,60);
 if(!id||name.length<3||!/^\+998\d{9}$/.test(phone)||address.length<8||!Array.isArray(b.items)||!b.items.length||b.items.length>30)return fail(400,"invalid");
 let total=0;const lines=[];
 for(const i of b.items){const p=PRODUCTS.find(p=>p.id===i?.id);
  if(!p||!Number.isInteger(i.qty)||i.qty<1||i.qty>10)return fail(400,"item");
  total+=p.price*i.qty;lines.push(`- ${p.name} — ${i.qty} dona`)}
 if(done.has(id))return res.status(200).json({ok:true});
 const ip=String(req.headers["x-forwarded-for"]||"").split(",")[0],now=Date.now(),recent=(hits.get(ip)||[]).filter(t=>now-t<600000);
 if(recent.length>=5)return fail(429,"limit");hits.set(ip,[...recent,now]);
 done.add(id);
 const text=`🛍️ YANGI LUXORA BUYURTMASI\n\n👤 Mijoz: ${name}\n📞 Telefon: ${phone}\n📍 Manzil: ${address}\n\n🕶️ Mahsulotlar:\n${lines.join("\n")}\n\n💰 Jami: ${total.toLocaleString("ru-RU")} so‘m\n📝 Izoh: ${note||"—"}\n📅 Buyurtma vaqti: ${new Date().toLocaleString("ru-RU",{timeZone:"Asia/Tashkent"})}`;
 try{const r=await fetch(`https://api.telegram.org/bot${token}/sendMessage`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:chat,text})});
  if(!r.ok)throw 0;return res.status(200).json({ok:true})}
 catch{done.delete(id);return fail(502,"telegram")}
};
