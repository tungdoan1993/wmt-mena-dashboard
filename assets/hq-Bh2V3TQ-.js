import{l as A,e as a,a as H,d as q,S as m,C as y,o as j,r as O,m as D,K as x,b as N,f as r,i as S,c as I,g as B,h as K,j as U,k as _,n as C}from"./format-DoUcEupK.js";const M="wmt-v2-proof:v1:",P="wmt-v2-stmt:v1:",$=["all","matched","linked","missing","clarify","internal"];let d=null,o={month:"",scope:"all",status:"all",q:""};const h=()=>document.getElementById("app");function f(){return o.scope==="all"?x.slice():o.scope==="mena"?C.mena.slice():o.scope==="wg"?C.wg.slice():[o.scope]}function J(t){try{return JSON.parse(localStorage.getItem(M+t))||{}}catch{return{}}}function R(t,e){localStorage.setItem(M+t,JSON.stringify(e))}function F(t,e){try{return JSON.parse(localStorage.getItem(P+t+":"+e))||{}}catch{return{}}}function V(t,e,n){localStorage.setItem(P+t+":"+e,JSON.stringify(n))}function g(){return K(U(d,f(),[o.month])).map(t=>{const e=J(t.id);return{...t,channel:_(t),proof:e,status:I(t,e)}})}function v(){var u;const t=document.activeElement&&h().contains(document.activeElement)?document.activeElement.id:"",e=g(),n=j(d,f(),[o.month]),s=O(d,f(),o.month),i=[...d.expenseMonths].reverse(),c=Object.fromEntries($.map(l=>[l,l==="all"?e.length:e.filter(p=>p.status===l).length]));h().innerHTML=`
    <header class="top">
      <div>
        <h1>Báo cáo Thu Chi cho Kế toán HQ</h1>
        <p>Statement &amp; Proof · cổng riêng, không nằm trong CEO Cockpit · as of ${a(d.asof||"—")} · AED ÷ ${a(d.rates.AED)}</p>
      </div>
      <a href="/">Về CEO Cockpit</a>
    </header>
    <div class="wrap">
      <div class="bar">
        <label>Tháng<select id="hq-month">${i.map(l=>`<option value="${l}" ${l===o.month?"selected":""}>${a(D(l))}</option>`).join("")}</select></label>
        <label>Phạm vi<select id="hq-scope">
          <option value="all" ${o.scope==="all"?"selected":""}>Tất cả văn phòng</option>
          <option value="mena" ${o.scope==="mena"?"selected":""}>WMT MENA</option>
          <option value="wg" ${o.scope==="wg"?"selected":""}>WeGolden</option>
          ${x.map(l=>`<option value="${a(l)}" ${o.scope===l?"selected":""}>${a(N(l))}</option>`).join("")}
        </select></label>
        <label class="grow">Tìm<input id="hq-search" type="search" placeholder="mô tả, ghi chú, số tiền" value="${a(o.q)}"></label>
        <div class="actions">
          <button type="button" id="export-csv">Xuất CSV</button>
          <button type="button" class="ghost" id="export-json">Xuất JSON</button>
        </div>
      </div>
      <section class="card" id="carry">
        <div class="carry">
          <div><span>Money in</span><b>${r(n.moneyIn,2)}</b></div>
          <div><span>Money out</span><b class="neg">${r(n.moneyOut,2)}</b></div>
          <div><span>Net</span><b>${r(n.net,2)}</b></div>
          <div><span>Giao dịch / nội bộ</span><b>${n.txn.toLocaleString("en-US")} / ${n.internal.toLocaleString("en-US")}</b></div>
          <div><span>Tồn quỹ đầu kỳ</span><b>${s?r(s.openingFund,2):"—"}</b></div>
          <div class="${s&&s.fundClose<0?"warn":""}"><span>Dư quỹ cuối kỳ</span><b>${s?r(s.fundClose,2):"—"}</b></div>
        </div>
        <p class="note">Dư quỹ = tồn + HQ chuyển vào (${s?r(s.hqIn,2):"—"}) − chi thực tế (${s?r(s.cost,2):"—"}). Tiền mặt cuối kỳ ${s?r(s.cashClose,2):"—"} = tồn tiền mặt + money in − chi. Chuyển nội bộ không vào money in, money out hay chi. Thu khác ${s?r(s.otherIn,2):"—"} chỉ cộng vào tiền mặt. Proof lưu trên trình duyệt này, không sửa số.</p>
      </section>
      <details class="stmts" ${window.innerWidth>=720?"open":""}>
        <summary>Statement theo kênh · ${y.length} kênh <span>(bấm để thu gọn / mở)</span></summary>
        <section class="channels" id="statements">${W(e)}</section>
      </details>
      <div class="filters" id="statuses">
        ${$.map(l=>`<button type="button" id="status-${l}" data-status="${l}" aria-pressed="${o.status===l}">${a(l==="all"?"Tất cả":m[l])} (${c[l]})</button>`).join("")}
      </div>
      <div class="sheet card"><table id="ledger"><thead><tr>
        <th>Ngày</th><th>VP</th><th>Kênh</th><th>Hạng mục</th><th>Mô tả</th><th class="num">USD</th><th class="num">Số gốc</th><th>Trạng thái</th><th>Proof note</th><th>Proof link</th><th>Khớp</th>
      </tr></thead><tbody>${e.map(G).join("")}</tbody></table></div>
    </div>`,b(),t&&((u=document.getElementById(t))==null||u.focus({preventScroll:!0}))}function W(t){return y.map(e=>{const n=t.filter(l=>l.channel===e),s=n.filter(l=>!S(l)&&l.usd<0).reduce((l,p)=>l-p.usd,0),i=F(o.month,e),c=n.length===0,u=i.status||(c?"none":"missing");return`<article class="ch">
      <b>${a(e)}</b>
      <small>${n.length} dòng · chi ${r(s,2)}</small>
      <select class="stmt-status" data-channel="${a(e)}" aria-label="Statement ${a(e)}">
        <option value="missing" ${u==="missing"?"selected":""}>Chưa có statement</option>
        <option value="attached" ${u==="attached"?"selected":""}>Đã đính kèm</option>
        <option value="none" ${u==="none"?"selected":""}>Không phát sinh</option>
      </select>
      <input class="stmt-link" data-channel="${a(e)}" type="url" placeholder="Link statement (tự dán)" value="${a(i.link||"")}">
      <input class="stmt-note" data-channel="${a(e)}" type="text" placeholder="Ghi chú kỳ" value="${a(i.note||"")}">
    </article>`}).join("")}function G(t){const e=[t.date,t.office,t.channel,t.cat,t.type,t.desc,t.notes,t.cur,t.amt].join(" ").toLowerCase(),n=t.proof.link||"",s=S(t);return`<tr data-id="${a(t.id)}" data-status="${a(t.status)}" data-blob="${a(e)}">
    <td data-label="Ngày">${a(t.date||t.mk)}</td>
    <td data-label="VP">${a(N(t.office))}</td>
    <td data-label="Kênh">${a(t.channel)}</td>
    <td data-label="Hạng mục">${a(t.cat||"")}${s?" · nội bộ":""}</td>
    <td data-label="Mô tả" class="desc" title="${a([t.desc,t.notes].filter(Boolean).join(" · "))}">${a([t.desc,t.notes].filter(Boolean).join(" · "))}</td>
    <td data-label="USD" class="num ${t.usd<0?"neg":""}">${r(t.usd,2)}</td>
    <td data-label="Số gốc" class="num">${a((t.amt<0?"−":"")+Math.abs(t.amt).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})+" "+t.cur)}</td>
    <td data-label="Trạng thái"><span class="status pill ${a(t.status)}">${a(m[t.status])}</span></td>
    <td data-label="Proof note"><input class="proof-note" type="text" value="${a(t.proof.note||"")}" aria-label="Proof note"></td>
    <td data-label="Proof link"><input class="proof-link" type="url" value="${a(n)}" placeholder="https://" aria-label="Proof link"></td>
    <td data-label="Khớp"><label class="ok-wrap"><input class="proof-ok" type="checkbox" ${t.proof.confirmed?"checked":""} ${s||n.trim().length<8?"disabled":""} aria-label="Đã khớp proof"></label></td>
  </tr>`}function Q(){return[...document.querySelectorAll("#ledger tbody tr")].filter(t=>!t.hidden)}function b(){const t=o.q.trim().toLowerCase();document.querySelectorAll("#ledger tbody tr").forEach(e=>{const n=o.status==="all"||e.dataset.status===o.status,s=!t||(e.dataset.blob||"").includes(t);e.hidden=!(n&&s)})}function E(t){const e=t.dataset.id,n=t.querySelector(".proof-note").value,s=t.querySelector(".proof-link").value.trim(),i=t.querySelector(".proof-ok"),c=t.dataset.status==="internal"&&S(L(e));i.disabled=c||s.length<8,i.disabled&&(i.checked=!1);const u={note:n,link:s,confirmed:i.checked&&s.length>=8};R(e,u);const l=L(e),p=I(l,u);t.dataset.status=p;const k=t.querySelector(".status");k.className="status pill "+p,k.textContent=m[p],X(),b()}function L(t){return g().find(e=>e.id===t)}function X(){const t=g();for(const e of $){const n=e==="all"?t.length:t.filter(i=>i.status===e).length,s=document.getElementById("status-"+e);s&&(s.textContent=(e==="all"?"Tất cả":m[e])+" ("+n+")")}}function z(){const t=new Set(Q().map(e=>e.dataset.id));return g().filter(e=>t.has(e.id))}function Y(t){const e=["date","office","channel","category","type","description","notes","usd","currency","native_amount","audit_status","proof_note","proof_link"],n=t.map(s=>[s.date,s.office,s.channel,s.cat,s.type,s.desc,s.notes,s.usd.toFixed(2),s.cur,s.amt,m[s.status],s.proof.note||"",s.proof.link||""].map(B).join(","));return"\uFEFF"+e.join(",")+`
`+n.join(`
`)}function Z(){h().addEventListener("change",t=>{var n,s;if(t.target.id==="hq-month"){o.month=t.target.value,v();return}if(t.target.id==="hq-scope"){o.scope=t.target.value,v();return}if(t.target.classList.contains("stmt-status")||t.target.classList.contains("stmt-link")||t.target.classList.contains("stmt-note")){T(t.target.dataset.channel);return}const e=(s=(n=t.target).closest)==null?void 0:s.call(n,"tr");e&&t.target.classList.contains("proof-ok")&&E(e)}),h().addEventListener("input",t=>{var n,s;if(t.target.id==="hq-search"){o.q=t.target.value,b();return}if(t.target.classList.contains("stmt-link")||t.target.classList.contains("stmt-note")){T(t.target.dataset.channel);return}const e=(s=(n=t.target).closest)==null?void 0:s.call(n,"tr");e&&(t.target.classList.contains("proof-note")||t.target.classList.contains("proof-link"))&&E(e)}),h().addEventListener("click",t=>{var n,s;const e=(s=(n=t.target).closest)==null?void 0:s.call(n,"[data-status]");if(e){o.status=e.dataset.status,document.querySelectorAll("#statuses button").forEach(i=>i.setAttribute("aria-pressed",String(i===e))),b();return}if(t.target.id==="export-csv"&&q(`hq-${o.month}.csv`,Y(z()),"text/csv;charset=utf-8"),t.target.id==="export-json"){const i={month:o.month,scope:o.scope,carry:O(d,f(),o.month),flow:j(d,f(),[o.month]),statements:Object.fromEntries(y.map(c=>[c,F(o.month,c)])),rows:g().map(c=>({...c,proof:c.proof,status:m[c.status]}))};q(`hq-${o.month}.json`,JSON.stringify(i,null,2),"application/json")}})}function T(t){var n;const e=(n=[...document.querySelectorAll(".stmt-status")].find(s=>s.dataset.channel===t))==null?void 0:n.closest(".ch");e&&V(o.month,t,{status:e.querySelector(".stmt-status").value,link:e.querySelector(".stmt-link").value.trim(),note:e.querySelector(".stmt-note").value})}async function w(){Z(),h().innerHTML='<div class="boot">Đang tải sổ chi…</div>';try{const t=await A();if(d=t.model,t.errors.length){h().innerHTML=`<div class="boot error"><b>Chưa cập nhật — ${a(t.errors.map(e=>e.file).join(", "))} lỗi</b><div>Not updated</div></div>`;return}}catch(t){h().innerHTML=`<div class="boot error"><b>Chưa cập nhật — ${a(t.file||"manifest.json")} lỗi</b><p>${a(t.message||t)}</p></div>`;return}o.month=H(d),v()}w();
