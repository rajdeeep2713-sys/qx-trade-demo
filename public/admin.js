const $=s=>document.querySelector(s);
const msg=t=>$("#message").textContent=t;
async function send(payload){
  const user=prompt("Admin username","admin"); if(user===null)return;
  const pass=prompt("Admin password"); if(pass===null)return;
  const auth="Basic "+btoa(unescape(encodeURIComponent(user+":"+pass)));
  const r=await fetch("/.netlify/functions/state",{method:"POST",headers:{"Content-Type":"application/json","Authorization":auth},body:JSON.stringify(payload)});
  const d=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(d.error||"Request failed");
  msg("Saved successfully. Public demo dashboard will update shortly.");
}
$("#saveBalance").onclick=async()=>{try{await send({action:"setBalance",amount:$("#balanceInput").value})}catch(e){msg(e.message)}};
$("#addTx").onclick=async()=>{try{await send({action:"addTransaction",type:$("#txType").value,amount:$("#txAmount").value,note:$("#txNote").value})}catch(e){msg(e.message)}};
$("#addTrade").onclick=async()=>{try{await send({action:"addTrade",asset:$("#asset").value,result:$("#result").value,amount:$("#tradeAmount").value})}catch(e){msg(e.message)}};
