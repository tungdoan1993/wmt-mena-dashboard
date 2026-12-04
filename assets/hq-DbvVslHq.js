import{l as P,e as a,a as H,d as k,S as p,C as T,o as j,r as O,m as D,K as x,b as N,f as l,i as y,c as F,g as B,h as U,j as _,k as J,n as q}from"./format-Nvf3LtVm.js";const M="wmt-v2-proof:v1:",A="wmt-v2-stmt:v1:",$=["all","matched","linked","missing","clarify","internal"];let r=null,o={month:"",scope:"all",status:"all",q:""};const h=()=>document.getElementById("app");function f(){return o.scope==="all"?x.slice():o.scope==="mena"?q.mena.slice():o.scope==="wg"?q.wg.slice():[o.scope]}function K(t){try{return JSON.parse(localStorage.getItem(M+t))||{}}catch{return{}}}function R(t,e){localStorage.setItem(M+t,JSON.stringify(e))}function I(t,e){try{return JSON.parse(localStorage.getItem(A+t+":"+e))||{}}catch{return{}}}function G(t,e,s){localStorage.setItem(A+t+":"+e,JSON.stringify(s))}function g(){return U(_(r,f(),[o.month])).map(t=>{const e=K(t.id);return{...t,channel:J(t),proof:e,status:F(t,e)}})}function v(){const t=g(),e=j(r,f(),[o.month]),s=O(r,f(),o.month),n=[...r.expenseMonths].reverse(),c=Object.fromEntries($.map(i=>[i,i==="all"?t.length:t.filter(d=>d.status===i).length]));h().innerHTML=`
    <header class="top">
      <div>
        <h1>Báo cáo Thu Chi cho Kế toán HQ</h1>
        <p>Statement &amp; Proof · cổng riêng, không nằm trong CEO Cockpit · as of ${a(r.asof||"—")} · AED ÷ ${a(r.rates.AED)}</p>
      </div>
      <a href="/">Về CEO Cockpit</a>
    </header>
    <div class="wrap">
      <div class="bar">
        <label>Tháng<select id="hq-month">${n.map(i=>`<option value="${i}" ${i===o.month?"selected":""}>${a(D(i))}</option>`).join("")}</select></label>
        <label>Phạm vi<select id="hq-scope">
          <option value="all" ${o.scope==="all"?"selected":""}>Tất cả văn phòng</option>
          <option value="mena" ${o.scope==="mena"?"selected":""}>WMT MENA</option>
          <option value="wg" ${o.scope==="wg"?"selected":""}>WeGolden</option>
          ${x.map(i=>`<option value="${a(i)}" ${o.scope===i?"selected":""}>${a(N(i))}</option>`).join("")}
        </select></label>
        <label class="grow">Tìm<input id="hq-search" type="search" placeholder="mô tả, ghi chú, số tiền" value="${a(o.q)}"></label>
        <div class="actions">
          <button type="button" id="export-csv">Xuất CSV</button>
          <button type="button" class="ghost" id="export-json">Xuất JSON</button>
        </div>
      </div>
      <section class="card" id="carry">
        <div class="carry">
          <div><span>Money in</span><b>${l(e.moneyIn,2)}</b></div>
          <div><span>Money out</span><b class="neg">${l(e.moneyOut,2)}</b></div>
          <div><span>Net</span><b>${l(e.net,2)}</b></div>
          <div><span>Giao dịch / nội bộ</span><b>${e.txn.toLocaleString("en-US")} / ${e.internal.toLocaleString("en-US")}</b></div>
          <div><span>Tồn quỹ đầu kỳ</span><b>${s?l(s.openingFund,2):"—"}</b></div>
          <div class="${s&&s.fundClose<0?"warn":""}"><span>Dư quỹ cuối kỳ</span><b>${s?l(s.fundClose,2):"—"}</b></div>
        </div>
        <p class="note">Dư quỹ = tồn + HQ chuyển vào (${s?l(s.hqIn,2):"—"}) − chi thực tế (${s?l(s.cost,2):"—"}). Tiền mặt cuối kỳ ${s?l(s.cashClose,2):"—"} = tồn tiền mặt + money in − chi. Chuyển nội bộ không vào money in, money out hay chi. Thu khác ${s?l(s.otherIn,2):"—"} chỉ cộng vào tiền mặt. Proof lưu trên trình duyệt này, không sửa số.</p>
      </section>
      <section class="channels" id="statements">${V(t)}</section>
      <div class="filters" id="statuses">
        ${$.map(i=>`<button type="button" id="status-${i}" data-status="${i}" aria-pressed="${o.status===i}">${a(i==="all"?"Tất cả":p[i])} (${c[i]})</button>`).join("")}
      </div>
      <div class="sheet card"><table id="ledger"><thead><tr>
        <th>Ngày</th><th>VP</th><th>Kênh</th><th>Hạng mục</th><th>Mô tả</th><th class="num">USD</th><th class="num">Số gốc</th><th>Trạng thái</th><th>Proof note</th><th>Proof link</th><th>Khớp</th>
      </tr></thead><tbody>${t.map(W).join("")}</tbody></table></div>
    </div>`,b()}function V(t){return T.map(e=>{const s=t.filter(u=>u.channel===e),n=s.filter(u=>!y(u)&&u.usd<0).reduce((u,m)=>u-m.usd,0),c=I(o.month,e),i=s.length===0,d=c.status||(i?"none":"missing");return`<article class="ch">
      <b>${a(e)}</b>
      <small>${s.length} dòng · chi ${l(n,2)}</small>
      <select class="stmt-status" data-channel="${a(e)}" aria-label="Statement ${a(e)}">
        <option value="missing" ${d==="missing"?"selected":""}>Chưa có statement</option>
        <option value="attached" ${d==="attached"?"selected":""}>Đã đính kèm</option>
        <option value="none" ${d==="none"?"selected":""}>Không phát sinh</option>
      </select>
      <input class="stmt-link" data-channel="${a(e)}" type="url" placeholder="Link statement (tự dán)" value="${a(c.link||"")}">
      <input class="stmt-note" data-channel="${a(e)}" type="text" placeholder="Ghi chú kỳ" value="${a(c.note||"")}">
    </article>`}).join("")}function W(t){const e=[t.date,t.office,t.channel,t.cat,t.type,t.desc,t.notes,t.cur,t.amt].join(" ").toLowerCase(),s=t.proof.link||"",n=y(t);return`<tr data-id="${a(t.id)}" data-status="${a(t.status)}" data-blob="${a(e)}">
    <td>${a(t.date||t.mk)}</td>
    <td>${a(N(t.office))}</td>
    <td>${a(t.channel)}</td>
    <td>${a(t.cat||"")}${n?" · nội bộ":""}</td>
    <td class="desc" title="${a([t.desc,t.notes].filter(Boolean).join(" · "))}">${a([t.desc,t.notes].filter(Boolean).join(" · "))}</td>
    <td class="num ${t.usd<0?"neg":""}">${l(t.usd,2)}</td>
    <td class="num">${a((t.amt<0?"−":"")+Math.abs(t.amt).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})+" "+t.cur)}</td>
    <td><span class="status pill ${a(t.status)}">${a(p[t.status])}</span></td>
    <td><input class="proof-note" type="text" value="${a(t.proof.note||"")}" aria-label="Proof note"></td>
    <td><input class="proof-link" type="url" value="${a(s)}" placeholder="https://" aria-label="Proof link"></td>
    <td><input class="proof-ok" type="checkbox" ${t.proof.confirmed?"checked":""} ${n||s.trim().length<8?"disabled":""} aria-label="Đã khớp proof"></td>
  </tr>`}function Q(){return[...document.querySelectorAll("#ledger tbody tr")].filter(t=>!t.hidden)}function b(){const t=o.q.trim().toLowerCase();document.querySelectorAll("#ledger tbody tr").forEach(e=>{const s=o.status==="all"||e.dataset.status===o.status,n=!t||(e.dataset.blob||"").includes(t);e.hidden=!(s&&n)})}function C(t){const e=t.dataset.id,s=t.querySelector(".proof-note").value,n=t.querySelector(".proof-link").value.trim(),c=t.querySelector(".proof-ok"),i=t.dataset.status==="internal"&&y(L(e));c.disabled=i||n.length<8,c.disabled&&(c.checked=!1);const d={note:s,link:n,confirmed:c.checked&&n.length>=8};R(e,d);const u=L(e),m=F(u,d);t.dataset.status=m;const S=t.querySelector(".status");S.className="status pill "+m,S.textContent=p[m],X(),b()}function L(t){return g().find(e=>e.id===t)}function X(){const t=g();for(const e of $){const s=e==="all"?t.length:t.filter(c=>c.status===e).length,n=document.getElementById("status-"+e);n&&(n.textContent=(e==="all"?"Tất cả":p[e])+" ("+s+")")}}function z(){const t=new Set(Q().map(e=>e.dataset.id));return g().filter(e=>t.has(e.id))}function Y(t){const e=["date","office","channel","category","type","description","notes","usd","currency","native_amount","audit_status","proof_note","proof_link"],s=t.map(n=>[n.date,n.office,n.channel,n.cat,n.type,n.desc,n.notes,n.usd.toFixed(2),n.cur,n.amt,p[n.status],n.proof.note||"",n.proof.link||""].map(B).join(","));return"\uFEFF"+e.join(",")+`
`+s.join(`
`)}function Z(){h().addEventListener("change",t=>{var s,n;if(t.target.id==="hq-month"){o.month=t.target.value,v();return}if(t.target.id==="hq-scope"){o.scope=t.target.value,v();return}if(t.target.classList.contains("stmt-status")||t.target.classList.contains("stmt-link")||t.target.classList.contains("stmt-note")){E(t.target.dataset.channel);return}const e=(n=(s=t.target).closest)==null?void 0:n.call(s,"tr");e&&t.target.classList.contains("proof-ok")&&C(e)}),h().addEventListener("input",t=>{var s,n;if(t.target.id==="hq-search"){o.q=t.target.value,b();return}if(t.target.classList.contains("stmt-link")||t.target.classList.contains("stmt-note")){E(t.target.dataset.channel);return}const e=(n=(s=t.target).closest)==null?void 0:n.call(s,"tr");e&&(t.target.classList.contains("proof-note")||t.target.classList.contains("proof-link"))&&C(e)}),h().addEventListener("click",t=>{var s,n;const e=(n=(s=t.target).closest)==null?void 0:n.call(s,"[data-status]");if(e){o.status=e.dataset.status,document.querySelectorAll("#statuses button").forEach(c=>c.setAttribute("aria-pressed",String(c===e))),b();return}if(t.target.id==="export-csv"&&k(`hq-${o.month}.csv`,Y(z()),"text/csv;charset=utf-8"),t.target.id==="export-json"){const c={month:o.month,scope:o.scope,carry:O(r,f(),o.month),flow:j(r,f(),[o.month]),statements:Object.fromEntries(T.map(i=>[i,I(o.month,i)])),rows:g().map(i=>({...i,proof:i.proof,status:p[i.status]}))};k(`hq-${o.month}.json`,JSON.stringify(c,null,2),"application/json")}})}function E(t){var s;const e=(s=[...document.querySelectorAll(".stmt-status")].find(n=>n.dataset.channel===t))==null?void 0:s.closest(".ch");e&&G(o.month,t,{status:e.querySelector(".stmt-status").value,link:e.querySelector(".stmt-link").value.trim(),note:e.querySelector(".stmt-note").value})}async function w(){Z(),h().innerHTML='<div class="boot">Đang tải sổ chi…</div>';try{const t=await P();if(r=t.model,t.errors.length){h().innerHTML=`<div class="boot error"><b>Chưa cập nhật — ${a(t.errors.map(e=>e.file).join(", "))} lỗi</b><div>Not updated</div></div>`;return}}catch(t){h().innerHTML=`<div class="boot error"><b>Chưa cập nhật — ${a(t.file||"manifest.json")} lỗi</b><p>${a(t.message||t)}</p></div>`;return}o.month=H(r),v()}w();
