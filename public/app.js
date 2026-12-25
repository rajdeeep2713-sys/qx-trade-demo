const money = n => new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(Number(n||0));
async function refresh(){
  try{
    const r=await fetch("/.netlify/functions/state",{cache:"no-store"});
    if(!r.ok) throw new Error("Could not load demo data");
    const d=await r.json();
    document.querySelector("#balance").textContent=money(d.balance);
    document.querySelector("#updated").textContent=new Date(d.updatedAt).toLocaleString();
    document.querySelector("#trades").innerHTML=d.trades.length?d.trades.slice(0,8).map(t=>`<div class="entry"><span>${esc(t.asset)} · ${esc(t.result)}</span><span>${money(t.amount)}</span></div>`).join(""):'<div class="empty">No demo trades yet.</div>';
    document.querySelector("#transactions").innerHTML=d.transactions.length?d.transactions.slice(0,8).map(t=>`<div class="entry"><span>${esc(t.type)} · ${esc(t.note)}</span><span>${money(t.amount)}</span></div>`).join(""):'<div class="empty">No demo transactions yet.</div>';
  }catch(e){document.querySelector("#updated").textContent="Deployment setup pending";}
}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
refresh();setInterval(refresh,15000);
