import{p as S,e as i,q as Kt,s as N,f as m,t as Bt,b as at,d as Nt,g as bt,l as Wt,u as _,a as ut,m as $,n as D,v as j,w as ht,x as R,y as Qt,z as Pt,A as St,B as H,D as Ht,E as It,j as pt,i as mt,F as vt,G as Ut,H as Ft,k as Gt,I as Lt,J as ft,L as Rt,r as yt}from"./format-BWtXKXg0.js";function E(t,e,a){const n=Object.entries(e).filter(([,o])=>o!=null).map(([o,s])=>`${o}="${i(s)}"`).join(" ");return a==null?`<${t} ${n}/>`:`<${t} ${n}>${a}</${t}>`}function Vt(t,e){const a=Math.max(280,t.clientWidth||360),n=Math.max(150,t.clientHeight||210),o={l:36,r:8,t:16,b:42},s=[];let d=0;for(const l of e)if(l.kind==="total")s.push({...l,y0:Math.min(0,l.value),y1:Math.max(0,l.value)});else{const A=d;d+=l.value,s.push({...l,y0:A,y1:d})}const g=s.flatMap(l=>[l.y0,l.y1,0]),h=Math.max(...g,1),r=Math.min(...g,0),x=a-o.l-o.r,M=n-o.t-o.b,p=l=>o.t+(h-l)/(h-r)*M,f=x/Math.max(s.length,1),v=Math.min(46,f*.62),w=p(0),C=4;let B="";for(let l=0;l<=C;l+=1){const A=r+(h-r)*(l/C),P=p(A);B+=E("line",{x1:o.l,x2:a-o.r,y1:P,y2:P,class:"grid"})}let k="",I="";s.forEach((l,A)=>{const P=o.l+f*A+(f-v)/2,J=p(Math.max(l.y0,l.y1)),ct=Math.max(1.5,Math.abs(p(l.y0)-p(l.y1)));k+=E("rect",{x:P,y:J,width:v,height:ct,rx:3,fill:l.color,class:"bar","data-act":"pick","data-pick":l.pick,tabindex:"0",role:"button"});const it=Math.min(J,w)-4,V=f<78,Y=V&&{Revenue:"Rev","−Payout":"Pay","−Ads":"Ads","−Actual Cost":"Cost",Profit:"Profit"}[l.label]||l.label;if(k+=E("text",{x:P+v/2,y:it,"text-anchor":"middle",class:"vlab"},i(Kt(l.display))),k+=E("text",{x:P+v/2,y:n-(V?14:22),"text-anchor":"middle",class:"hlab"},i(Y)),V||(k+=E("text",{x:P+v/2,y:n-8,"text-anchor":"middle",class:"slab"},i(l.sub||""))),A<s.length-1&&l.kind!=="total"){const qt=o.l+f*(A+1)+(f-v)/2,gt=p(l.y1);I+=E("line",{x1:P+v,x2:qt,y1:gt,y2:gt,class:"link"})}}),t.innerHTML=`<svg viewBox="0 0 ${a} ${n}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Waterfall P and L">${B}<line x1="${o.l}" x2="${a-o.r}" y1="${w}" y2="${w}" class="axis"/>${I}${k}</svg>`}function Yt(t,e,a){const n=Math.max(300,t.clientWidth||420),o=Math.max(150,t.clientHeight||210),s={l:36,r:32,t:18,b:28},d=n-s.l-s.r,g=o-s.t-s.b,h=Math.max(1,...e.map(l=>Math.max(l.revenue,l.deductions))),r=e.map(l=>a==="payout"?l.payoutRatio:l.margin).filter(l=>l!=null&&Number.isFinite(l)),x=Math.max(.6,...r,.1),M=l=>s.t+(1-l/h)*g,p=l=>s.t+(1-Math.max(0,l)/x)*g,f=d/Math.max(e.length,1),v=Math.min(14,f*.28);let w="";for(let l=0;l<=3;l+=1){const A=s.t+g*(l/3);w+=E("line",{x1:s.l,x2:n-s.r,y1:A,y2:A,class:"grid"})}let C="";const B=[];e.forEach((l,A)=>{const P=s.l+f*A+f/2,J=g*(l.revenue/h),ct=g*(l.deductions/h),it=P-v-1,V=P+1;C+=E("rect",{x:it,y:M(l.revenue),width:v,height:Math.max(0,J),rx:2,fill:"#1E3A6E",class:"bar","data-act":"bar","data-mk":l.mk,"data-side":"revenue",tabindex:"0",role:"button"}),C+=E("rect",{x:V,y:M(l.deductions),width:v,height:Math.max(0,ct),rx:2,fill:"#E15B5B",class:"bar","data-act":"bar","data-mk":l.mk,"data-side":"deductions",tabindex:"0",role:"button"});const Y=a==="payout"?l.payoutRatio:l.margin;Y!=null&&l.ratioKnown&&B.push({x:P,y:p(Y),label:S(Y,1)}),C+=E("text",{x:P,y:o-8,"text-anchor":"middle",class:"hlab"},i(N(l.mk)))});let k="";if(B.length){k+=E("polyline",{points:B.map(l=>l.x+","+l.y).join(" "),class:"trend"});for(const l of B){k+=E("circle",{cx:l.x,cy:l.y,r:3.2,class:"dot"});const A=l.y<s.t+18?l.y+12:l.y-8;k+=E("text",{x:l.x,y:A,"text-anchor":"middle",class:"plab halo"},i(l.label)),k+=E("text",{x:l.x,y:A,"text-anchor":"middle",class:"plab"},i(l.label))}}const I=E("text",{x:n-4,y:s.t+8,"text-anchor":"end",class:"slab"},"60%".replace("60",String(Math.round(x*100))));t.innerHTML=`<svg viewBox="0 0 ${n} ${o}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Revenue versus payout and cost">${w}${C}${k}${I}</svg>`}function _t(t,e,a){const n=Math.max(120,Math.min(t.clientWidth||180,t.clientHeight||180)),o=n*.36,s=n/2,d=Math.max(14,n*.11),g=e.reduce((M,p)=>M+p.value,0)||1;let h=-Math.PI/2;const r=e.map(M=>{const p=M.value/g*Math.PI*2,f=h;h+=p;const v=p>Math.PI?1:0,w=s+o*Math.cos(f),C=s+o*Math.sin(f),B=s+o*Math.cos(f+p),k=s+o*Math.sin(f+p),I=`M ${w} ${C} A ${o} ${o} 0 ${v} 1 ${B} ${k}`;return{...M,d:I}}),x=r.map(M=>E("path",{d:M.d,stroke:M.color,"stroke-width":d,fill:"none","stroke-linecap":"butt",class:"slice","data-act":"slice","data-key":M.key,tabindex:"0",role:"button"})).join("");return t.innerHTML=`<svg viewBox="0 0 ${n} ${n}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${i(a.caption)}">
    <circle cx="${s}" cy="${s}" r="${o}" fill="none" stroke="#EEF2F7" stroke-width="${d}"/>
    ${x}
    <text x="${s}" y="${s-2}" text-anchor="middle" class="donut-val">${i(a.value)}</text>
    <text x="${s}" y="${s+14}" text-anchor="middle" class="donut-cap">${i(a.caption)}</text>
  </svg>`,r}function zt(t,e){return t.map(a=>{const n=e?Math.round(a.value/e*100):0;return`<li><button type="button" data-act="slice" data-key="${i(a.key)}"><i style="background:${a.color}"></i><span>${i(a.label)}</span><b>${n}%</b></button></li>`}).join("")}function $t(t){const e=t.revenue,a=n=>e?S(n/e,1)+" rev":"";return[{key:"revenue",pick:"revenue",label:"Revenue",value:t.revenue,display:t.revenue,color:"#1E3A6E",kind:"up",sub:""},{key:"payout",pick:"payout",label:"−Payout",value:-t.payout,display:-t.payout,color:"#64748B",kind:"down",sub:a(t.payout)},{key:"ads",pick:"ads",label:"−Ads",value:-t.ads,display:-t.ads,color:"#94A3B8",kind:"down",sub:a(t.ads)},{key:"cost",pick:"cost",label:"−Actual Cost",value:-t.cost,display:-t.cost,color:"#475569",kind:"down",sub:a(t.cost)},{key:"profit",pick:"profit",label:"Profit",value:t.profit,display:t.profit,color:t.profit>=0?"#2F9E62":"#C43232",kind:"total",sub:t.margin==null?"":"margin "+S(t.margin,1)}]}let b=null;function U(){return document.getElementById("drawer")}function Xt(){const t=U();return!!t&&!t.hidden}function W(){const t=U(),e=document.getElementById("overlay");t&&(t.hidden=!0),e&&(e.hidden=!0),b=null}function Jt(){var t,e,a,n;return{office:((t=document.getElementById("drawer-office"))==null?void 0:t.value)||"all",category:((e=document.getElementById("drawer-category"))==null?void 0:e.value)||"all",min:((a=document.getElementById("drawer-min"))==null?void 0:a.value)||"",q:(((n=document.getElementById("drawer-search"))==null?void 0:n.value)||"").trim().toLowerCase()}}function Zt(t){return[t.date,t.mk,t.office,t.cat,t.kind,t.country,t.desc,t.notes,t.label].filter(Boolean).join(" ").toLowerCase()}function T(t){return Number.isFinite(t.usd)?t.usd:0}function te(){const t=Jt(),e=t.min===""?null:Number(t.min);return(b.rows||[]).filter(a=>!(t.office!=="all"&&a.office!==t.office||t.category!=="all"&&a.cat!==t.category||e!=null&&Number.isFinite(e)&&Math.abs(T(a))<e||t.q&&!Zt(a).includes(t.q)))}function ee(t){const e=b.sortKey,a=b.sortDir==="asc"?1:-1;return t.slice().sort((n,o)=>{const s=e==="usd"?T(n):String(n.date||n.mk||n.country||""),d=e==="usd"?T(o):String(o.date||o.mk||o.country||"");return s<d?-1*a:s>d?1*a:0})}function ne(t){const e=`<tr>
    <th><button type="button" data-sort="date">Ngày ${b.sortKey==="date"?b.sortDir==="asc"?"↑":"↓":""}</button></th>
    <th>VP</th><th>Hạng mục</th><th>Mô tả</th>
    <th class="num"><button type="button" data-sort="usd">USD ${b.sortKey==="usd"?b.sortDir==="asc"?"↑":"↓":""}</button></th>
    <th class="num">Số gốc</th></tr>`,a=t.map(n=>{const o=[n.desc,n.notes].filter(Boolean).join(" · "),s=(n.amt<0?"−":"")+Bt(Math.abs(n.amt),2)+" "+(n.cur||"");return`<tr>
      <td>${i(n.date||n.mk)}</td>
      <td>${i(at(n.office))}</td>
      <td>${i(n.cat||"")}</td>
      <td class="desc" title="${i(o)}">${i(o)}</td>
      <td class="num ${T(n)<0?"neg":"pos"}">${m(T(n),2)}</td>
      <td class="num">${i(s)}</td>
    </tr>`}).join("");return{head:e,body:a,cols:6}}function ae(t){const e=`<tr><th>Tháng</th><th>Quốc gia</th><th>Chi tiết</th><th class="num"><button type="button" data-sort="usd">USD ${b.sortKey==="usd"?b.sortDir==="asc"?"↑":"↓":""}</button></th><th class="num">%</th></tr>`,a=t.reduce((o,s)=>o+Math.abs(T(s)),0)||1,n=t.map(o=>`<tr>
    <td>${i(o.mk||"—")}</td>
    <td>${i(o.country||o.label||"")}</td>
    <td class="desc">${i(o.detail||o.kind||"")}</td>
    <td class="num">${m(T(o),2)}</td>
    <td class="num">${(Math.abs(T(o))/a*100).toFixed(1)}%</td>
  </tr>`).join("");return{head:e,body:n,cols:5}}function se(t){const e='<tr><th>Dòng</th><th class="num">USD</th><th>Ghi chú</th></tr>',a=t.map(n=>`<tr><td>${i(n.label)}</td><td class="num ${T(n)<0?"neg":""}">${n.blank?"—":m(T(n),2)}</td><td class="desc">${i(n.detail||"")}</td></tr>`).join("");return{head:e,body:a,cols:3}}function oe(t){var o;const e=new Map;for(const s of t){const d=s.cat||s.country||s.label||"—",g=e.get(d)||{key:d,value:0};g.value+=Math.abs(T(s)),e.set(d,g)}const a=[...e.values()].sort((s,d)=>d.value-s.value).slice(0,8),n=((o=a[0])==null?void 0:o.value)||1;return a.length?a.map(s=>`<div class="hbar"><span>${i(s.key)}</span><i><b style="width:${Math.max(2,s.value/n*100)}%"></b></i><em>${m(s.value,2)}</em><small>${(s.value/(a.reduce((d,g)=>d+g.value,0)||1)*100).toFixed(0)}%</small></div>`).join(""):""}function Z(){if(!b)return;const t=b.mode==="bridge"?b.rows||[]:ee(te()),e=b.mode==="expenses"?ne(t):b.mode==="bridge"?se(t):ae(t),a=t.reduce((h,r)=>h+(b.mode==="expenses"?-Math.min(0,T(r)):T(r)),0),n=t.find(h=>h.label==="Operation profit"),o=b.mode==="bridge"?n!=null&&n.blank?null:T(n||{usd:0}):a,s=b.baseTotal?Math.abs(a)/Math.abs(b.baseTotal)*100:100;document.getElementById("drawer-bars").innerHTML=b.mode==="bridge"?"":oe(t),document.getElementById("drawer-stats").innerHTML=`
    <div><span>${i(b.totalLabel||"Tổng")}</span><b>${m(o,2)}</b></div>
    <div><span>Số dòng</span><b>${t.length.toLocaleString("en-US")}</b><small>${t.length}/${(b.rows||[]).length} trong lát cắt</small></div>
    <div><span>${i(b.pctLabel||"% của kỳ")}</span><b>${s.toFixed(1)}%</b><small>gốc ${m(b.baseTotal||0,0)}</small></div>`;const d=document.getElementById("drawer-table");d.innerHTML=t.length?`<thead>${e.head}</thead><tbody>${e.body}</tbody>`:'<tbody><tr><td class="empty">Không có dòng nào khớp bộ lọc.</td></tr></tbody>';const g=document.getElementById("drawer-csv");g&&(g.textContent=`Xuất CSV (${t.length} dòng)`),b.viewRows=t}function ce(t){if(b.mode==="expenses"){const n=["date","office","category","description","notes","usd","currency","native_amount"],o=t.map(s=>[s.date||s.mk,s.office,s.cat,s.desc,s.notes,T(s).toFixed(2),s.cur,s.amt].map(bt).join(","));return n.join(",")+`
`+o.join(`
`)}const e=["month","country","detail","usd"],a=t.map(n=>[n.mk,n.country||n.label,n.detail||n.kind||n.desc||"",n.blank?"":T(n).toFixed(2)].map(bt).join(","));return e.join(",")+`
`+a.join(`
`)}function G(t){b={sortKey:t.mode==="expenses"?"date":"usd",sortDir:"desc",sign:t.mode==="expenses"?-1:1,...t};const e=[...new Set((t.rows||[]).map(o=>o.office).filter(Boolean))],a=[...new Set((t.rows||[]).map(o=>o.cat).filter(Boolean))].sort(),n=t.mode==="expenses";U().innerHTML=`
    <header class="dhead">
      <div>
        <h2 id="drawer-title">${i(t.title)}</h2>
        <p>${i(t.subtitle||"")}</p>
      </div>
      <button type="button" id="drawer-close" aria-label="Đóng">×</button>
    </header>
    <div id="drawer-bars" class="dbars"></div>
    <div id="drawer-stats" class="dstats"></div>
    <div class="dfilters">
      <label>Văn phòng<select id="drawer-office" ${n?"":"disabled"}><option value="all">Tất cả</option>${e.map(o=>`<option value="${i(o)}" ${t.office===o?"selected":""}>${i(at(o))}</option>`).join("")}</select></label>
      <label>Hạng mục<select id="drawer-category" ${n?"":"disabled"}><option value="all">Tất cả</option>${a.map(o=>`<option value="${i(o)}" ${t.category===o?"selected":""}>${i(o)}</option>`).join("")}</select></label>
      <label>Từ (USD)<input id="drawer-min" inputmode="decimal" placeholder="min" value="${i(t.min||"")}"></label>
      <label class="grow">Tìm<input id="drawer-search" placeholder="mô tả, ghi chú, ngày…" value="${i(t.q||"")}"></label>
      <button type="button" id="drawer-reset">Xoá lọc</button>
    </div>
    <p class="dhint">Bấm cột Ngày / USD để sắp xếp · mô tả đầy đủ hiện khi rê chuột</p>
    <div class="dscroll"><table id="drawer-table"></table></div>
    <footer class="dfoot"><button type="button" id="drawer-csv" class="primary">Xuất CSV</button></footer>`,U().hidden=!1,document.getElementById("overlay").hidden=!1,Z(),document.getElementById("drawer-close").focus()}function ie(){U().addEventListener("click",t=>{const e=t.target.closest("[data-sort]");if(e&&b){const a=e.dataset.sort;b.sortDir=b.sortKey===a&&b.sortDir==="desc"?"asc":"desc",b.sortKey=a,Z();return}if(t.target.id==="drawer-close"&&W(),t.target.id==="drawer-reset"&&(document.getElementById("drawer-office").value="all",document.getElementById("drawer-category").value="all",document.getElementById("drawer-min").value="",document.getElementById("drawer-search").value="",Z()),t.target.id==="drawer-csv"&&b){const a="\uFEFF"+ce(b.viewRows||[]);Nt(b.filename||"wmt-drilldown.csv",a,"text/csv;charset=utf-8")}}),U().addEventListener("input",()=>Z()),document.getElementById("overlay").addEventListener("click",W),document.addEventListener("keydown",t=>{t.key==="Escape"&&Xt()&&W()})}const lt=["#1E3A6E","#F0A05A","#6B4C9A","#2F9E62","#C4475A","#E3B341","#8AA0B8"],le=[{id:"group",label:"Tổng Group"},{id:"mena",label:"WMT MENA"},{id:"pkng",label:"PK/NG/ET"},{id:"wg",label:"WeGolden"}],re=[{id:"all",label:"Tất cả",slug:"all"},{id:"Dubai",label:"Dubai",slug:"dubai"},{id:"WMT Alexandria",label:"Alexandria",slug:"alex"},{id:"WeGolden Egypt",label:"WG Egypt",slug:"wge"},{id:"WeGolden Iran",label:"WG Iran",slug:"wgi"}];let u=null,rt=[],c={product:"mena",office:"all",range:"all",tab:"overview",donut:"country",line:"margin"},tt=[];const O=()=>document.getElementById("screen");function et(){const t=location.pathname.split("/").filter(Boolean),e=(t.at(-1)||"").toLowerCase();return e==="index.html"?(t.at(-2)||"").toLowerCase():e}function de(t){return t==="all"||t==="ytd"||t==="3m"||t==="6m"||_(u).includes(t)}function kt(){const t=et(),e=location.hash.replace(/^#/,"").split("/").filter(Boolean),a=["overview","markets","funding"].includes(e[0])?e[0]:"overview",n=de(e[1])?e[1]:ut(u);let o=t==="wg"?"wg":"mena";return t!=="wg"&&["group","pkng","mena"].includes(e[2])&&(o=e[2]),{tab:a,range:n,product:o,office:"all"}}function ue(){return c.product==="wg"?"/wg/":et()==="wg"||et()==="wmt"?"/wmt/":"/"}function he(){const t=c.product!=="wg"&&c.product!=="mena"?"/"+c.product:"",e="#"+c.tab+"/"+c.range+t,a=ue();((location.pathname.endsWith("/")||location.pathname.endsWith(".html")?location.pathname.replace(/index\.html$/,""):location.pathname+"/")!==a||location.hash!==e)&&history.replaceState(null,"",a+e)}function y(){return Qt(u,c.range)}function st(){const t=D[c.product]||[];return c.office==="all"||!t.includes(c.office)?null:[c.office]}function z(){return st()||(D[c.product]||[]).slice()}function X(t=c.product,e=y(),a=st()){return j(u,t,e,t===c.product?a:null)}function ot(t){return t.provisional&&t.months.length===1&&t.openMonths.includes(t.months[0])}function F(t,e){return t.scope==="wg"&&e==="revenue"?"n/a":t.scope==="wg"&&(e==="payout"||e==="ads")||e==="cost"&&!(D[t.scope]||[]).length||ot(t)&&(e==="ads"||e==="cost"||e==="profit")?"—":m(t[e],0)}function Q(t,e){return F(t,e)==="—"||F(t,e)==="n/a"}function xt(t){return(H[t]||"WMT")+" · CEO Executive Cockpit"}function pe(){return[...u.expenseMonths.slice(-3).reverse().map(e=>({id:e,label:N(e)})),{id:"3m",label:"3T",title:"3 tháng gần nhất"},{id:"6m",label:"6T",title:"6 tháng gần nhất"},{id:"ytd",label:"YTD",title:"Từ đầu năm 2026"},{id:"all",label:"All",title:"Toàn bộ kỳ"}]}function L(){const t=document.activeElement&&O().contains(document.activeElement)?document.activeElement.id:"";c.tab==="overview"&&ke(),he(),document.title=xt(c.product);const e=u.rates.AED,a=u.expenses.length,n=u.expenseMonths.length?N(u.expenseMonths[0])+"–"+N(u.expenseMonths.at(-1)):"";O().className="screen"+(c.tab==="overview"?"":" flow"),O().innerHTML=`
    <header class="top">
      <div class="brand">
        <div class="logo" aria-hidden="true">W</div>
        <div>
          <h1>${i(xt(c.product))}</h1>
          <p>As of ${i(u.asof||"—")} · USD (AED ÷ ${i(e)}) · ${a.toLocaleString("en-US")} giao dịch ${i(n)}</p>
        </div>
      </div>
      <div class="top-actions">
        <nav class="tabs" aria-label="Bề mặt CEO">
          <button type="button" id="tab-overview" data-act="tab" data-tab="overview" aria-pressed="${c.tab==="overview"}">CEO Overview</button>
          <button type="button" id="tab-markets" data-act="tab" data-tab="markets" aria-pressed="${c.tab==="markets"}">Markets &amp; P&amp;L</button>
          <button type="button" id="tab-funding" data-act="tab" data-tab="funding" aria-pressed="${c.tab==="funding"}">HQ Funding</button>
        </nav>
        <details class="hub">
          <summary aria-label="Menu Hub">Hub</summary>
          <div>
            <button type="button" data-act="tab" data-tab="overview">CEO Overview</button>
            <button type="button" data-act="tab" data-tab="markets">Markets &amp; P&amp;L</button>
            <button type="button" data-act="tab" data-tab="funding">HQ Funding</button>
          </div>
        </details>
      </div>
    </header>
    ${fe()}
    <div class="body">
      <main class="main ${c.tab==="overview"?"":"scroll"}" id="main">${ge()}</main>
    </div>`,me(t),c.tab==="overview"&&Ot()}function me(t){if(!t)return;const e=document.getElementById(t);e&&!e.disabled&&e.focus({preventScroll:!0})}function fe(){const t=_(u),e=[...t].reverse().map(r=>`<option value="${r}" ${c.range===r?"selected":""}>${i($(r))}</option>`).join(""),a=["3m","6m","ytd","all"].map(r=>{const x={"3m":"3 tháng gần nhất","6m":"6 tháng gần nhất",ytd:"YTD 2026",all:"Tất cả (All)"}[r];return`<option value="${r}" ${c.range===r?"selected":""}>${x}</option>`}).join(""),n=t.indexOf(c.range),o=n>0,s=n>=0&&n<t.length-1,d=new Set(D[c.product]||[]),g=c.product==="pkng",h=g?'<option value="all" selected>Không có văn phòng</option>':re.filter(r=>r.id==="all"||d.has(r.id)).map(r=>`<option value="${i(r.id)}" ${c.office===r.id?"selected":""}>${i(r.id==="all"?"Tất cả văn phòng":r.label)}</option>`).join("");return`
    <section class="filterbar" id="filterbar" aria-label="Bộ lọc">
      <div class="fb-field fb-period">
        <label for="period">Tháng</label>
        <div class="stepper">
          <button type="button" id="period-prev" data-act="step" data-dir="-1" aria-label="Tháng trước" ${o?"":"disabled"}>‹</button>
          <select id="period" aria-label="Tháng / kỳ">
            <optgroup label="Kỳ gộp">${a}</optgroup>
            <optgroup label="Từng tháng">${e}</optgroup>
          </select>
          <button type="button" id="period-next" data-act="step" data-dir="1" aria-label="Tháng sau" ${s?"":"disabled"}>›</button>
        </div>
      </div>
      <div class="fb-chips" role="group" aria-label="Chọn nhanh kỳ">${pe().map(r=>`<button type="button" id="range-${r.id}" class="${/^\d{4}-/.test(r.id)?"mchip":""}" data-act="range" data-range="${r.id}" aria-pressed="${c.range===r.id}"${r.title?` title="${i(r.title)}"`:""}>${i(r.label)}</button>`).join("")}</div>
      <div class="fb-tail">
      <div class="fb-field fb-product">
        <label for="product">Sản phẩm</label>
        <select id="product" aria-label="Sản phẩm">${le.map(r=>`<option value="${r.id}" ${c.product===r.id?"selected":""}>${i(r.label)}</option>`).join("")}</select>
      </div>
      <div class="fb-field fb-office">
        <label for="office">Văn phòng</label>
        <select id="office" aria-label="Thị trường / văn phòng" ${g?"disabled":""}>${h}</select>
      </div>
      <button type="button" class="fb-clear" id="slicer-clear" data-act="clear" title="Clear all slicers: về tháng chốt gần nhất, sản phẩm mặc định">Đặt lại</button>
      </div>
    </section>`}function ge(){if(rt.length){const t=rt.map(e=>e.file).join(", ");return`<div class="banner">Chưa cập nhật — ${i(t)} lỗi · Not updated. Các số bên dưới bỏ qua file lỗi, không thay bằng số giả.</div>`+Mt()}return Mt()}function Mt(){return c.tab==="markets"?we():c.tab==="funding"?Te():ve()}function be(t){const e=ft(u,c.range);return e.length?j(u,t.scope,e,t.scope===c.product?st():null):null}function ve(){const t=X(),e=be(t),a=e?Lt(ft(u,c.range)):"",n=r=>!e||Q(t,r)||Q(e,r)?"":Rt(r,t[r],e[r],a),o=z(),s=t.scope==="wg"||(D[t.scope]||[]).length?nt(o):"không có văn phòng",d=Q(t,"profit")?"chưa chốt":"Margin "+(t.margin==null?"—":S(t.margin,1))+(t.provisional?" · chưa khóa":""),g=[["revenue","Revenue",F(t,"revenue"),H[t.scope],n("revenue")],["payout","Payout (% rev)",F(t,"payout"),t.payoutRatio==null||t.scope==="wg"?"—":S(t.payoutRatio,1)+" Revenue",n("payout")],["ads","Ads (% rev)",F(t,"ads"),t.adsRatio==null||t.scope==="wg"?t.scope==="wg"?"—":"chưa lên":S(t.adsRatio,1)+" Revenue",n("ads")],["cost","Actual cost",F(t,"cost"),s,n("cost")],["profit","Operation profit",F(t,"profit"),d,n("profit")]],h=st()?`<p class="foot">Doanh thu, payout và ads không tách theo văn phòng. Actual cost và profit đang dùng chi phí ${i(at(c.office))}.</p>`:"";return`<div class="ov">
    <section class="kpis">${g.map(([r,x,M,p,f])=>`<button type="button" class="kpi ${r==="revenue"||r==="profit"?"kpi-primary":"kpi-secondary"}" id="kpi-${r}" data-act="kpi" data-kpi="${r}">
      <span class="lbl">${i(x)}</span>
      <span class="row"><span class="val ${r==="profit"&&t.profit<0?"bad":""}">${i(M)}</span>${f}</span>
      <span class="sub">${i(p)}</span>
    </button>`).join("")}</section>
    <section class="charts">
      <article class="card">
        <header><h3>Waterfall P&amp;L · ${i(R(t.months))}</h3><span class="pill">${i(H[t.scope])}</span></header>
        <div class="plot" id="plot-fall"></div>
        ${h}
      </article>
      <article class="card">
        <header>
          <h3>Revenue vs Payout + Cost · 6 tháng</h3>
          <div class="toggles">
            <button type="button" id="line-margin" data-act="line" data-line="margin" aria-pressed="${c.line==="margin"}">Margin %</button>
            <button type="button" id="line-payout" data-act="line" data-line="payout" aria-pressed="${c.line==="payout"}">Payout %</button>
          </div>
        </header>
        <div class="plot" id="plot-combo"></div>
        <p class="foot">Cột đỏ = payout + ads + chi văn phòng. Đường là ${c.line==="margin"?"margin operation profit":"payout / revenue"}.</p>
      </article>
      <article class="card">
        <header>
          <h3>${c.donut==="country"?"Tỷ trọng revenue":"Tỷ trọng chi phí"}</h3>
          <div class="toggles">
            <button type="button" id="donut-country" data-act="donut" data-donut="country" aria-pressed="${c.donut==="country"}">Theo nước</button>
            <button type="button" id="donut-category" data-act="donut" data-donut="category" aria-pressed="${c.donut==="category"}">Theo hạng mục</button>
          </div>
        </header>
        <div class="donut"><div class="plot" id="plot-donut"></div><ul class="legend" id="legend-donut"></ul></div>
      </article>
    </section>
    <section class="bottom">
      <article class="card">
        ${ye()}
        ${$e()}
      </article>
      <article class="card alerts" id="alerts">
        <header><h3>${tt.length} cảnh báo CFO</h3><span class="pill">as of ${i(u.asof||"")}</span></header>
        ${tt.map((r,x)=>`<button type="button" class="alert" data-act="alert" data-i="${x}"><em>${x+1}</em><span><b>${i(r.title)}</b><small>${i(r.body)}</small></span></button>`).join("")||'<p class="foot">Không có cảnh báo cho kỳ này.</p>'}
      </article>
    </section>
  </div>`}function ye(){const t=["mena","pkng","wg","group"].map(e=>{const a=j(u,e,y()),n=ft(u,c.range),o=n.length?j(u,e,n):null,s=n.length?Lt(n):"",d=o&&!Q(a,"profit")&&!Q(o,"profit")?Rt("profit",a.profit,o.profit,s):"",g=Q(a,"profit")||a.margin==null?"—":S(a.margin,1);return`<tr data-act="pnl" data-scope="${e}" aria-pressed="${c.product===e}">
      <td><button type="button" class="linkish" data-act="pnl" data-scope="${e}">${i(H[e])}</button></td>
      <td class="num">${i(F(a,"revenue"))}</td>
      <td class="num">${i(F(a,"payout"))}</td>
      <td class="num">${i(F(a,"ads"))}</td>
      <td class="num">${i(F(a,"cost"))}</td>
      <td class="num ${a.profit<0?"bad":"good"}">${i(F(a,"profit"))}</td>
      <td class="num">${i(g)}</td>
      <td>${d}</td>
    </tr>`}).join("");return`<header><h3>P&amp;L theo thị trường · ${i(R(y()))}</h3><span class="pill">bấm dòng để mở</span></header>
    <div class="table-scroll"><table class="grid" id="pnl-table">
      <thead><tr><th>Market</th><th class="num">Revenue</th><th class="num">Payout</th><th class="num">Ads</th><th class="num">Actual Cost</th><th class="num">Profit</th><th class="num">Margin</th><th>MoM</th></tr></thead>
      <tbody>${t}</tbody>
    </table></div>`}function Dt(){if(/^\d{4}-\d{2}$/.test(c.range))return c.range;const e=y().at(-1);return u.expenseMonths.filter(n=>n<=e).at(-1)||e}function $e(){const t=Dt(),e=z(),n=u.expenseMonths.includes(t)?yt(u,e,t):null,o=D.group,s=yt(u,o,u.expenseMonths.at(-1));if(!n){const h=Ft(u,e).at(-1);return`<div id="hq-strip" class="strip">
      <div class="k"><span>Quỹ ứng HQ</span><small>${i($(t))} chưa chốt</small></div>
      <div><span>Tồn đầu kỳ</span><b>${h?m(h.fundClose,0):"—"}</b></div>
      <div><span>HQ chuyển vào</span><b>—</b></div>
      <div><span>Chi thực tế</span><b>—</b></div>
      <div class="warn"><span>Dư cấn sang</span><b>chưa chốt</b></div>
    </div>
    <p class="foot">Chưa có file chi phí ${i($(t))}. Tồn là dư quỹ tháng khóa gần nhất, không phải số đã chốt của tháng đang mở.${wt(s)}</p>`}const d=Math.round(n.openingFund)+Math.round(n.hqIn)-Math.round(n.cost)===Math.round(n.fundClose)?0:2,g=Math.abs(n.otherIn)>=.5?` Thu khác ${m(n.otherIn,2)} không cộng vào quỹ ứng.`:"";return`<div id="hq-strip" class="strip">
    <div class="k"><span>Quỹ ứng HQ</span><small>${i($(t))}</small></div>
    <div><span>Tồn đầu kỳ</span><b title="${n.openingFund.toFixed(2)}">${m(n.openingFund,d)}</b></div>
    <div><span>HQ chuyển vào</span><b title="${n.hqIn.toFixed(2)}">${m(n.hqIn,d)}</b></div>
    <div><span>Chi thực tế</span><b title="${n.cost.toFixed(2)}">${m(n.cost,d)}</b></div>
    <div class="${n.fundClose<0?"warn":""}"><span>Dư − cấn tháng sau</span><b title="${n.fundClose.toFixed(2)}">${m(n.fundClose,d)}</b></div>
  </div>
  <p class="foot">Dư = tồn đầu kỳ + HQ chuyển vào − chi thực tế. Chuyển nội bộ loại khỏi cả hai vế.${g} ${wt(s)} Văn phòng: ${i(nt(e))}.</p>`}function wt(t){return!t||c.product==="group"?"":` Quỹ hợp nhất Tổng Group cuối ${$(t.mk)}: ${m(t.fundClose,2)} (đã trừ chi WeGolden).`}function nt(t){return t.length?t.map(at).join(" + "):"không có"}function ke(){const t=[],e=/^\d{4}-\d{2}$/.test(c.range)&&u.expenseMonths.includes(c.range)?c.range:ut(u),a=z(),n=It(u,a,[e]),o=pt(u,a,[e]).filter(p=>!mt(p)&&p.usd<0),s=o.filter(p=>{const f=n.find(v=>v.category===p.cat);return f&&-p.usd>=5e3&&-p.usd/f.cost>=.5}).sort((p,f)=>p.usd-f.usd),d=s.find(p=>p.cat==="Other")||s[0];if(d){const p=n.find(v=>v.category===d.cat),f=(d.date||"").length>=10?d.date.slice(8,10)+"/"+d.date.slice(5,7):N(e);t.push({kind:"line",title:`Khoản ${d.cat} ${m(d.usd,2)} ngày ${f} — ${vt(d)}.`,body:`${Bt(Math.abs(d.amt),2)} ${d.cur} · ${Math.round(-d.usd/p.cost*100)}% chi "${d.cat}" ${$(e)} (${m(p.cost,0)}).`,category:d.cat,q:vt(d).slice(0,48),mk:e})}else if(n[0]){const p=n.reduce((f,v)=>f+v.cost,0)||1;t.push({kind:"cat",title:`${n[0].category} chiếm ${S(n[0].cost/p,1)} chi phí ${$(e)}.`,body:`${m(n[0].cost,0)} · ${n[0].n} giao dịch.`,category:n[0].category,mk:e})}const g=u.expenseMonths.at(-1),r=Object.keys(u.marketing.total||{}).sort().at(-1),x=u.revenue.reduce((p,f)=>f.mk>p?f.mk:p,""),M=[g,r].filter(Boolean).sort()[0];if(x&&M&&x>M){const p=_(u).find(f=>f>M);t.push({kind:"gap",title:`Ads ${$(p)} chưa lên & chi phí ${$(p)} chưa chốt.`,body:`marketing.json đến ${$(r)}; chi phí đến ${$(g)} — chưa sinh được Profit ${$(p)}.`,mk:p})}if(c.product!=="wg"){const f=Ut(u,e).map(w=>{const C=j(u,c.product,[w]);return{mk:w,ratio:C.adsRatio}}).filter(w=>w.ratio!=null),v=f.find(w=>w.mk===e);if(v&&f.length>=3){const w=f.reduce((k,I)=>I.ratio>k.ratio?I:k),C=f.reduce((k,I)=>I.ratio<k.ratio?I:k),B=f.filter(k=>k.mk<v.mk).at(-1);(v.mk===w.mk||v.mk===C.mk)&&t.push({kind:"ads",title:`Ads/Rev ${$(v.mk)} = ${S(v.ratio,1)} — ${v.mk===w.mk?"cao nhất":"thấp nhất"} 6 tháng.`,body:`${H[c.product]}${B?" · "+N(B.mk)+" "+S(B.ratio,1):""} · thấp nhất ${N(C.mk)} ${S(C.ratio,1)}.`,mk:v.mk})}}if(t.length<3){const p=o.filter(f=>Ht(f)==="clarify");p.length&&t.push({kind:"clarify",title:`${p.length} dòng cần làm rõ trong ${$(e)}.`,body:"UNRECONCILED, IDENTIFY hoặc loại Review. Không tự đánh dấu đã khớp.",mk:e})}tt=t.slice(0,3)}function xe(){const t=/^\d{4}-\d{2}$/.test(c.range)?c.range:y().at(-1);return _(u).filter(a=>a<=t).slice(-6).map(a=>{const n=X(c.product,[a]),o=ot(n)||n.openMonths.includes(a);return{mk:a,revenue:n.revenue,deductions:n.payout+n.ads+n.cost,margin:n.margin,payoutRatio:n.payoutRatio,ratioKnown:!o&&n.revenue>0}})}function Me(){if(c.donut==="category"){const e=It(u,z(),y());return Et(e,"category","cost","Chi phí")}const t=c.product==="wg"?[]:ht(u,c.product,y());return Et(t,"country","revenue","Revenue")}function Et(t,e,a,n){const o=t.slice(0,6),s=t.slice(6),d=o.map((h,r)=>({key:h[e],label:h[e],value:h[a],color:lt[r%lt.length]}));s.length&&d.push({key:"__other",label:"Khác ("+s.length+")",value:s.reduce((h,r)=>h+r[a],0),color:lt[6]});const g=d.reduce((h,r)=>h+r.value,0);return{slices:d,total:g,caption:n,center:g?m(g,0).replace("$","$"):"—"}}function Ot(){const t=X(),e=document.getElementById("plot-fall");if(e){const s=ot(t)?$t(t).filter(d=>d.key==="revenue"||d.key==="payout"):$t(t);Vt(e,s)}const a=document.getElementById("plot-combo");a&&Yt(a,xe(),c.line);const n=document.getElementById("plot-donut"),o=document.getElementById("legend-donut");if(n&&o){const s=Me(),d=s.total?Math.abs(s.total)>=1e3?"$"+(s.total/1e3).toFixed(1)+"K":m(s.total,0):"—";_t(n,s.slices,{value:d,caption:s.caption}),o.innerHTML=s.slices.length?zt(s.slices,s.total):'<li class="foot">Chưa có số cho lát này.</li>'}}function we(){const t=X(),e=t.byMonth.map(s=>`<tr>
    <td>${i($(s.mk))}</td>
    <td class="num">${s.revenue?m(s.revenue,0):t.scope==="wg"?"n/a":m(0,0)}</td>
    <td class="num">${t.scope==="wg"?"—":m(s.payout,0)}</td>
    <td class="num">${!s.adsKnown||t.scope==="wg"?"—":m(s.ads,0)}</td>
    <td class="num">${s.costKnown?m(s.cost,0):"—"}</td>
    <td class="num ${s.profit<0?"bad":"good"}">${s.costKnown&&s.adsKnown?m(s.profit,0):"—"}</td>
    <td class="num">${s.costKnown&&s.adsKnown&&s.margin!=null?S(s.margin,1):"—"}</td>
  </tr>`).join(""),n=Ee().map(s=>`<tr>
    <td>${i(s.country)}</td>
    <td class="num">${m(s.revenue,0)}</td>
    <td class="num">${m(s.payout,0)}</td>
    <td class="num">${m(s.ads,0)}</td>
    <td class="num">${s.revenue?S(s.payout/s.revenue,1):"—"}</td>
  </tr>`).join("");return`${t.provisional?`<div class="banner">Kỳ này gồm tháng chưa chốt (${i(t.openMonths.map($).join(", "))}). Profit những tháng đó không khóa.</div>`:""}<div class="page">
    <article class="card">
      <header><h3>Monthly P&amp;L · ${i(H[t.scope])} · ${i(R(y()))}</h3></header>
      <p class="foot">Operation profit = Revenue − Payouts − Office costs − Ads. Lebanon nằm trong MENA.</p>
      <div class="table-scroll"><table class="grid"><thead><tr><th>Month</th><th class="num">Revenue</th><th class="num">Payout</th><th class="num">Ads</th><th class="num">Actual Cost</th><th class="num">Profit</th><th class="num">Margin</th></tr></thead><tbody>${e}</tbody></table></div>
    </article>
    <div class="split">
      <article class="card">
        <header><h3>Theo quốc gia</h3></header>
        <div class="table-scroll"><table class="grid"><thead><tr><th>Country</th><th class="num">Revenue</th><th class="num">Payout</th><th class="num">Ads</th><th class="num">% out</th></tr></thead><tbody>${n||"<tr><td>Chưa có doanh thu.</td></tr>"}</tbody></table></div>
      </article>
      <article class="card">
        <header><h3>Payout split</h3></header>
        <p>Trader <b>${m(t.payoutTrader,0)}</b></p>
        <p>Partner (IP) <b>${m(t.payoutPartner,0)}</b></p>
        <p class="foot">% out = payout ÷ revenue. Ads là paid ads HQ trả, không đi qua sổ văn phòng.</p>
      </article>
    </div>
  </div>`}function Ee(){if(c.product==="wg")return[];const t=ht(u,c.product,y()),e=new Map(Pt(u,c.product,y()).map(o=>[o.country,o])),a=new Map(St(u,c.product,y()).map(o=>[o.country,o.ads]));return[...new Set([...t.map(o=>o.country),...e.keys(),...a.keys()])].map(o=>{var s,d;return{country:o,revenue:((s=t.find(g=>g.country===o))==null?void 0:s.revenue)||0,payout:((d=e.get(o))==null?void 0:d.payout)||0,ads:a.get(o)||0}}).sort((o,s)=>s.revenue-o.revenue||s.payout-o.payout)}function Te(){const t=c.product==="pkng"?D.mena:z(),e=Ft(u,t),a=Dt(),n=e.find(h=>h.mk===a),o=e.map(h=>`<tr aria-pressed="${h.mk===a}">
    <td>${i($(h.mk))}</td>
    <td class="num">${m(h.openingFund,2)}</td>
    <td class="num">${m(h.hqIn,2)}</td>
    <td class="num">${m(h.otherIn,2)}</td>
    <td class="num">${m(h.cost,2)}</td>
    <td class="num ${h.fundClose<0?"bad":""}">${m(h.fundClose,2)}</td>
    <td class="num">${m(h.cashClose,2)}</td>
  </tr>`).join(""),s=pt(u,t,[a].filter(h=>u.expenseMonths.includes(h))),d=new Map;for(const h of s){if(mt(h)||h.usd>=0)continue;const r=Gt(h),x=d.get(r)||{channel:r,cost:0,n:0};x.cost+=-h.usd,x.n+=1,d.set(r,x)}const g=[...d.values()].sort((h,r)=>r.cost-h.cost).map(h=>`<tr><td>${i(h.channel)}</td><td class="num">${h.n}</td><td class="num">${m(h.cost,2)}</td></tr>`).join("");return`<div class="page">
    <article class="card">
      <header><h3>HQ Funding roll-forward · ${i(H[c.product])}</h3></header>
      <p class="foot">Quỹ ứng đóng = tồn + tiền type “HQ Funding” − chi thực tế. Tiền mặt đóng = tồn tiền mặt + mọi money in − chi thực tế. Cả hai bỏ chuyển nội bộ. Thu khác (hoàn, income) chỉ nằm ở cột tiền mặt.</p>
      ${n?`<p>Tháng ${i($(a))}: tồn ${m(n.openingFund,2)} + HQ ${m(n.hqIn,2)} − chi ${m(n.cost,2)} = <b>${m(n.fundClose,2)}</b>. Tiền mặt ${m(n.cashClose,2)}.</p>`:"<p>Tháng đang chọn chưa có file chi phí.</p>"}
      <div class="table-scroll"><table class="grid"><thead><tr><th>Tháng</th><th class="num">Tồn quỹ</th><th class="num">HQ vào</th><th class="num">Thu khác</th><th class="num">Chi thực tế</th><th class="num">Dư quỹ</th><th class="num">Tiền mặt</th></tr></thead><tbody>${o}</tbody></table></div>
      <p class="foot">Đối soát statement, proof và trạng thái kiểm toán không nằm ở cockpit.
        <a id="funding-link" href="/hq-accounting/">Báo cáo Thu Chi cho Kế toán HQ — Statement &amp; Proof</a>.</p>
    </article>
    <article class="card">
      <header><h3>Chi ${i($(a))} theo kênh ghi nhận</h3></header>
      <p class="foot">Kênh chỉ gán khi notes hoặc văn phòng nói rõ. Dòng không tag để ở “Chưa gán kênh”, không suy thành FAB.</p>
      <div class="table-scroll"><table class="grid"><thead><tr><th>Kênh</th><th class="num">Dòng chi</th><th class="num">USD</th></tr></thead><tbody>${g||"<tr><td>Không có chi.</td></tr>"}</tbody></table></div>
    </article>
  </div>`}function jt(t,e){const a=D[t]||[];return pt(u,a,e).filter(n=>!mt(n)&&n.amt<0)}function q(t,e,a={}){const n=jt(t,e),o=j(u,t,e);G({title:a.title||"Actual Cost · "+R(e),subtitle:(H[t]||"")+" · "+nt(D[t]||[])+" · tiền ra trừ chuyển nội bộ",mode:"expenses",rows:n,baseTotal:a.baseTotal||o.cost,totalLabel:"Tổng chi (subtotal)",pctLabel:"% của chi phí kỳ",filename:`wmt-cost-${t}-${e[0]||"range"}.csv`,category:a.category||"",q:a.q||"",office:a.office||""})}function K(t,e,a={}){const n=j(u,t,e),o=ht(u,t,e).map(s=>({mk:e.length===1?$(e[0]):R(e),country:s.country,detail:s.deals.toLocaleString("en-US")+" deals",usd:s.revenue}));G({title:a.title||"Revenue · "+R(e),subtitle:(H[t]||"")+" · closed-won theo ngày tạo deal",mode:"revenue",rows:o,baseTotal:n.revenue,totalLabel:"Revenue",pctLabel:"% revenue",filename:`wmt-revenue-${t}.csv`,q:a.q||""})}function Tt(t,e){const a=j(u,t,e),n=Pt(u,t,e).map(o=>({mk:R(e),country:o.country,detail:"Trader "+m(o.trader,0)+" · IP "+m(o.partner,0),usd:o.payout}));G({title:"Payout · "+R(e),subtitle:H[t]+" · trader + partner (IP)",mode:"payout",rows:n,baseTotal:a.payout,totalLabel:"Payout",pctLabel:"% payout",filename:`wmt-payout-${t}.csv`})}function dt(t,e){const a=j(u,t,e),n=St(u,t,e).map(o=>({mk:R(e),country:o.country,detail:"paid ads",usd:o.ads}));G({title:"Ads · "+R(e),subtitle:"Facebook USD + Google quy USD, HQ trả. Không nằm trong chi văn phòng.",mode:"ads",rows:n,baseTotal:a.ads,totalLabel:"Ads",pctLabel:"% ads",filename:`wmt-ads-${t}.csv`})}function Ct(){const t=X(),e=ot(t),a=[{label:"Revenue",usd:t.revenue,detail:t.scope==="wg"?"WeGolden chưa có doanh thu":""},{label:"− Payouts",usd:-t.payout},{label:"− Ads",usd:-t.ads,blank:e,detail:e?"chưa lên":"HQ-paid"},{label:"− Actual cost",usd:-t.cost,blank:e,detail:e?"chưa chốt":"trừ chuyển nội bộ"},{label:"Operation profit",usd:t.profit,blank:e,detail:"Revenue − Payouts − Ads − Actual cost"}];G({title:"Operation profit · "+R(t.months),subtitle:H[t.scope]+(t.provisional?" · gồm tháng chưa khóa":""),mode:"bridge",rows:a,baseTotal:t.revenue,totalLabel:"Profit",pctLabel:"margin",filename:"wmt-profit-bridge.csv"})}function Ce(t){if(t){if(t.kind==="gap"){K(c.product==="wg"?"mena":c.product,[t.mk],{title:"Chưa chốt "+$(t.mk)});return}if(t.kind==="ads"){dt(c.product,[t.mk]);return}if(t.kind==="clarify"){const e=jt(c.product,[t.mk]).filter(a=>Ht(a)==="clarify");G({title:"Cần làm rõ · "+$(t.mk),subtitle:"Dòng Review, UNRECONCILED hoặc IDENTIFY. Proof không được bịa.",mode:"expenses",rows:e,baseTotal:e.reduce((a,n)=>a-n.usd,0),totalLabel:"Tổng cần làm rõ",pctLabel:"% của lát",filename:"wmt-clarify.csv"});return}q(c.product,[t.mk],{category:t.category||"",q:t.q||"",title:"Chi tiết · "+$(t.mk)})}}function Ae(t){if(!t||t==="__other"){c.donut==="country"?K(c.product,y()):q(c.product,y());return}c.donut==="country"?K(c.product,y(),{q:t,title:t}):q(c.product,y(),{category:t,title:t})}function At(t){var n,o;const e=t.target.closest("[data-act]");if(!e||!O().contains(e))return;const a=e.dataset.act;if(a==="tab")c.tab=e.dataset.tab,(o=(n=document.querySelector(".hub"))==null?void 0:n.removeAttribute)==null||o.call(n,"open"),W(),L();else if(a==="step"){const s=_(u),d=s[s.indexOf(c.range)+Number(e.dataset.dir)];d&&(c.range=d,L())}else if(a==="range")c.range=e.dataset.range,L();else if(a==="clear"){const s=et();c.product=s==="wg"?"wg":"mena",c.office="all",c.range=ut(u),c.donut="country",c.line="margin",W(),L()}else if(a==="line")c.line=e.dataset.line,L();else if(a==="donut")c.donut=e.dataset.donut,L();else if(a==="kpi"){const s=e.dataset.kpi;s==="revenue"?K(c.product,y()):s==="payout"?Tt(c.product,y()):s==="ads"?dt(c.product,y()):s==="cost"?q(c.product,y()):Ct()}else if(a==="pick"){const s=e.dataset.pick;s==="revenue"?K(c.product,y()):s==="payout"?Tt(c.product,y()):s==="ads"?dt(c.product,y()):s==="cost"?q(c.product,y()):Ct()}else if(a==="bar"){const s=e.dataset.mk;e.dataset.side==="revenue"?K(c.product,[s],{title:"Revenue · "+$(s)}):q(c.product,[s],{title:"Payout + cost · "+$(s)})}else if(a==="slice")Ae(e.dataset.key);else if(a==="pnl"){const s=e.dataset.scope;(D[s]||[]).length?q(s,y(),{title:H[s]+" · chi phí"}):K(s,y(),{title:H[s]+" · revenue"})}else a==="alert"&&Ce(tt[Number(e.dataset.i)])}async function Be(){ie(),O().addEventListener("click",At),O().addEventListener("change",a=>{const n=a.target.id;n==="period"?(c.range=a.target.value,L()):n==="product"?(c.product=a.target.value,c.office="all",W(),L()):n==="office"&&(c.office=a.target.value,L())}),O().addEventListener("keydown",a=>{var o,s;if(a.key!=="Enter"&&a.key!==" ")return;const n=(s=(o=a.target).closest)==null?void 0:s.call(o,"[data-act]");!n||n.tagName==="BUTTON"||n.tagName==="A"||n.tagName==="SELECT"||(a.preventDefault(),At(a))}),document.addEventListener("click",a=>{const n=document.querySelector(".hub[open]");n&&!n.contains(a.target)&&n.removeAttribute("open")}),document.addEventListener("keydown",a=>{var o;const n=document.querySelector(".hub[open]");a.key==="Escape"&&n&&(n.removeAttribute("open"),(o=n.querySelector("summary"))==null||o.focus())}),window.addEventListener("popstate",()=>{c={...c,...kt()},L()});let t,e=window.innerWidth+"x"+window.innerHeight;window.addEventListener("resize",()=>{clearTimeout(t),t=setTimeout(()=>{const a=window.innerWidth+"x"+window.innerHeight;a!==e&&(e=a,c.tab==="overview"&&u&&Ot())},150)});try{const a=await Wt();u=a.model,rt=a.errors}catch(a){O().innerHTML=`<div class="boot error"><b>Chưa cập nhật — ${i(a.file||"manifest.json")} lỗi</b><div>Not updated</div><p>${i(a.message||a)}</p></div>`;return}c={...c,...kt()},L()}O().innerHTML='<div class="boot">Đang tải sổ cái…</div>';Be();
