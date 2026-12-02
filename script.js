const products = [
  {id:1,name:"ရိုးရိုးလက်ဖက်ရည်",category:"tea",desc:"နွေးနွေးလေးနဲ့ အရသာပြည့်",price:1200,img:"https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80"},
  {id:2,name:"နို့စိမ်းလက်ဖက်ရည်",category:"tea",desc:"နို့အရသာနူးညံ့ချိုမြိန်",price:1800,img:"https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=600&q=80"},
  {id:3,name:"အိုက်စ်ကော်ဖီ",category:"coffee",desc:"အေးမြလန်းဆန်းတဲ့ ကော်ဖီ",price:2500,img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80"},
  {id:4,name:"ပလာတာ",category:"food",desc:"ကြွပ်ကြွပ်မွှေးမွှေး ပူပူလေး",price:2000,img:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"},
  {id:5,name:"ကော်ဖီမစ်",category:"coffee",desc:"နေ့တစ်နေ့ကို အားဖြည့်ပေးမယ်",price:1800,img:"https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80"},
  {id:6,name:"ကြက်ဥပလာတာ",category:"food",desc:"အရသာရှိတဲ့ မနက်စာ",price:3000,img:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"},
  {id:7,name:"လက်ဖက်သုပ်",category:"food",desc:"မြန်မာ့ရိုးရာ အရသာစစ်စစ်",price:2500,img:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80"},
  {id:8,name:"အမေရိကာနို",category:"coffee",desc:"ပြင်းပြင်းလေးနဲ့ ရနံ့မွှေး",price:2200,img:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80"}
];
let cart = [];
const money = n => n.toLocaleString("en-US") + " Ks";
const menuGrid = document.getElementById("menuGrid");
function renderMenu(category="all"){
  const shown = products.filter(p=>category==="all" || p.category===category);
  menuGrid.innerHTML = shown.map(p=>`<article class="menu-card">
    <img src="${p.img}" alt="${p.name}" loading="lazy">
    <h3>${p.name}</h3><p class="desc">${p.desc}</p>
    <div class="card-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}" aria-label="${p.name} ကိုထည့်ရန်">+</button></div>
  </article>`).join("");
}
function updateCart(){
  document.getElementById("cartCount").textContent=cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById("cartTotal").textContent=money(cart.reduce((s,i)=>s+i.price*i.qty,0));
  const box=document.getElementById("cartItems");
  if(!cart.length){box.innerHTML='<p class="empty-cart">အော်ဒါ မရှိသေးပါ။ မီနူးထဲမှ ရွေးချယ်လိုက်ပါ။</p>';return;}
  box.innerHTML=cart.map(i=>`<div class="cart-item"><div><strong>${i.name}</strong><small>${money(i.price)} × ${i.qty}</small></div><div class="qty"><button data-minus="${i.id}">−</button><span>${i.qty}</span><button data-plus="${i.id}">+</button></div></div>`).join("");
}
function toast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2100);}
menuGrid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=products.find(x=>x.id===Number(b.dataset.add));const item=cart.find(x=>x.id===p.id);item?item.qty++:cart.push({...p,qty:1});updateCart();toast("အော်ဒါထဲ ထည့်ပြီးပါပြီ");});
document.getElementById("cartItems").addEventListener("click",e=>{const plus=e.target.closest("[data-plus]"),minus=e.target.closest("[data-minus]");if(plus){cart.find(x=>x.id===Number(plus.dataset.plus)).qty++;}if(minus){const item=cart.find(x=>x.id===Number(minus.dataset.minus));item.qty--;if(item.qty<=0)cart=cart.filter(x=>x.id!==item.id);}updateCart();});
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderMenu(b.dataset.category);});
const panel=document.getElementById("cartPanel"),overlay=document.getElementById("cartOverlay");
function openCart(){panel.classList.add("open");overlay.classList.add("show");}
function closeCart(){panel.classList.remove("open");overlay.classList.remove("show");}
document.getElementById("cartOpen").onclick=openCart;document.getElementById("cartClose").onclick=closeCart;overlay.onclick=closeCart;
document.getElementById("checkoutBtn").onclick=async()=>{
  if(!cart.length){toast("အော်ဒါ မရွေးရသေးပါ");return;}
  const lines=["ရွှေရွက် Tea Shop - အော်ဒါအကျဉ်းချုပ်","",...cart.map(i=>`${i.name} x ${i.qty} = ${money(i.price*i.qty)}`),"",`စုစုပေါင်း: ${money(cart.reduce((s,i)=>s+i.price*i.qty,0))}`];
  const summary=lines.join("\n");
  try{await navigator.clipboard.writeText(summary);toast("အော်ဒါအကျဉ်းချုပ် ကူးယူပြီးပါပြီ");}
  catch{window.prompt("အော်ဒါစာသားကို ကူးယူပါ",summary);}
};
document.getElementById("menuToggle").onclick=()=>document.getElementById("navLinks").classList.toggle("show");
document.querySelectorAll("#navLinks a").forEach(a=>a.addEventListener("click",()=>document.getElementById("navLinks").classList.remove("show")));
document.getElementById("year").textContent=new Date().getFullYear();
renderMenu();updateCart();
