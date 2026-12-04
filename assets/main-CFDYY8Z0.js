import{p as H,e as i,q as qt,s as N,f as m,t as At,b as at,d as Kt,g as gt,l as Nt,u as _,a as ut,m as $,n as D,v as j,w as ht,x as L,y as Wt,z as Bt,A as Pt,B as I,D as Ht,E as It,j as pt,i as mt,F as bt,G as Qt,H as St,k as Ut,I as Rt,J as Ft,r as vt}from"./format-DoUcEupK.js";function E(t,e,a){const n=Object.entries(e).filter(([,o])=>o!=null).map(([o,s])=>`${o}="${i(s)}"`).join(" ");return a==null?`<${t} ${n}/>`:`<${t} ${n}>${a}</${t}>`}function Gt(t,e){const a=Math.max(280,t.clientWidth||360),n=Math.max(150,t.clientHeight||210),o={l:36,r:8,t:16,b:42},s=[];let d=0;for(const l of e)if(l.kind==="total")s.push({...l,y0:Math.min(0,l.value),y1:Math.max(0,l.value)});else{const A=d;d+=l.value,s.push({...l,y0:A,y1:d})}const g=s.flatMap(l=>[l.y0,l.y1,0]),r=Math.max(...g,1),u=Math.min(...g,0),w=a-o.l-o.r,x=n-o.t-o.b,p=l=>o.t+(r-l)/(r-u)*x,f=w/Math.max(s.length,1),v=Math.min(46,f*.62),M=p(0),C=4;let B="";for(let l=0;l<=C;l+=1){const A=u+(r-u)*(l/C),P=p(A);B+=E("line",{x1:o.l,x2:a-o.r,y1:P,y2:P,class:"grid"})}let k="",S="";s.forEach((l,A)=>{const P=o.l+f*A+(f-v)/2,J=p(Math.max(l.y0,l.y1)),ct=Math.max(1.5,Math.abs(p(l.y0)-p(l.y1)));k+=E("rect",{x:P,y:J,width:v,height:ct,rx:3,fill:l.color,class:"bar","data-act":"pick","data-pick":l.pick,tabindex:"0",role:"button"});const it=Math.min(J,M)-4,V=f<78,Y=V&&{Revenue:"Rev","−Payout":"Pay","−Ads":"Ads","−Actual Cost":"Cost",Profit:"Profit"}[l.label]||l.label;if(k+=E("text",{x:P+v/2,y:it,"text-anchor":"middle",class:"vlab"},i(qt(l.display))),k+=E("text",{x:P+v/2,y:n-(V?14:22),"text-anchor":"middle",class:"hlab"},i(Y)),V||(k+=E("text",{x:P+v/2,y:n-8,"text-anchor":"middle",class:"slab"},i(l.sub||""))),A<s.length-1&&l.kind!=="total"){const jt=o.l+f*(A+1)+(f-v)/2,ft=p(l.y1);S+=E("line",{x1:P+v,x2:jt,y1:ft,y2:ft,class:"link"})}}),t.innerHTML=`<svg viewBox="0 0 ${a} ${n}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Waterfall P and L">${B}<line x1="${o.l}" x2="${a-o.r}" y1="${M}" y2="${M}" class="axis"/>${S}${k}</svg>`}function Vt(t,e,a){const n=Math.max(300,t.clientWidth||420),o=Math.max(150,t.clientHeight||210),s={l:36,r:32,t:18,b:28},d=n-s.l-s.r,g=o-s.t-s.b,r=Math.max(1,...e.map(l=>Math.max(l.revenue,l.deductions))),u=e.map(l=>a==="payout"?l.payoutRatio:l.margin).filter(l=>l!=null&&Number.isFinite(l)),w=Math.max(.6,...u,.1),x=l=>s.t+(1-l/r)*g,p=l=>s.t+(1-Math.max(0,l)/w)*g,f=d/Math.max(e.length,1),v=Math.min(14,f*.28);let M="";for(let l=0;l<=3;l+=1){const A=s.t+g*(l/3);M+=E("line",{x1:s.l,x2:n-s.r,y1:A,y2:A,class:"grid"})}let C="";const B=[];e.forEach((l,A)=>{const P=s.l+f*A+f/2,J=g*(l.revenue/r),ct=g*(l.deductions/r),it=P-v-1,V=P+1;C+=E("rect",{x:it,y:x(l.revenue),width:v,height:Math.max(0,J),rx:2,fill:"#1E3A6E",class:"bar","data-act":"bar","data-mk":l.mk,"data-side":"revenue",tabindex:"0",role:"button"}),C+=E("rect",{x:V,y:x(l.deductions),width:v,height:Math.max(0,ct),rx:2,fill:"#E15B5B",class:"bar","data-act":"bar","data-mk":l.mk,"data-side":"deductions",tabindex:"0",role:"button"});const Y=a==="payout"?l.payoutRatio:l.margin;Y!=null&&l.ratioKnown&&B.push({x:P,y:p(Y),label:H(Y,1)}),C+=E("text",{x:P,y:o-8,"text-anchor":"middle",class:"hlab"},i(N(l.mk)))});let k="";if(B.length){k+=E("polyline",{points:B.map(l=>l.x+","+l.y).join(" "),class:"trend"});for(const l of B){k+=E("circle",{cx:l.x,cy:l.y,r:3.2,class:"dot"});const A=l.y<s.t+18?l.y+12:l.y-8;k+=E("text",{x:l.x,y:A,"text-anchor":"middle",class:"plab halo"},i(l.label)),k+=E("text",{x:l.x,y:A,"text-anchor":"middle",class:"plab"},i(l.label))}}const S=E("text",{x:n-4,y:s.t+8,"text-anchor":"end",class:"slab"},"60%".replace("60",String(Math.round(w*100))));t.innerHTML=`<svg viewBox="0 0 ${n} ${o}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Revenue versus payout and cost">${M}${C}${k}${S}</svg>`}function Yt(t,e,a){const n=Math.max(120,Math.min(t.clientWidth||180,t.clientHeight||180)),o=n*.36,s=n/2,d=Math.max(14,n*.11),g=e.reduce((x,p)=>x+p.value,0)||1;let r=-Math.PI/2;const u=e.map(x=>{const p=x.value/g*Math.PI*2,f=r;r+=p;const v=p>Math.PI?1:0,M=s+o*Math.cos(f),C=s+o*Math.sin(f),B=s+o*Math.cos(f+p),k=s+o*Math.sin(f+p),S=`M ${M} ${C} A ${o} ${o} 0 ${v} 1 ${B} ${k}`;return{...x,d:S}}),w=u.map(x=>E("path",{d:x.d,stroke:x.color,"stroke-width":d,fill:"none","stroke-linecap":"butt",class:"slice","data-act":"slice","data-key":x.key,tabindex:"0",role:"button"})).join("");return t.innerHTML=`<svg viewBox="0 0 ${n} ${n}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${i(a.caption)}">
    <circle cx="${s}" cy="${s}" r="${o}" fill="none" stroke="#EEF2F7" stroke-width="${d}"/>
    ${w}
    <text x="${s}" y="${s-2}" text-anchor="middle" class="donut-val">${i(a.value)}</text>
    <text x="${s}" y="${s+14}" text-anchor="middle" class="donut-cap">${i(a.caption)}</text>
  </svg>`,u}function _t(t,e){return t.map(a=>{const n=e?Math.round(a.value/e*100):0;return`<li><button type="button" data-act="slice" data-key="${i(a.key)}"><i style="background:${a.color}"></i><span>${i(a.label)}</span><b>${n}%</b></button></li>`}).join("")}function yt(t){const e=t.revenue,a=n=>e?H(n/e,1)+" rev":"";return[{key:"revenue",pick:"revenue",label:"Revenue",value:t.revenue,display:t.revenue,color:"#1E3A6E",kind:"up",sub:""},{key:"payout",pick:"payout",label:"−Payout",value:-t.payout,display:-t.payout,color:"#E15B5B",kind:"down",sub:a(t.payout)},{key:"ads",pick:"ads",label:"−Ads",value:-t.ads,display:-t.ads,color:"#F0A05A",kind:"down",sub:a(t.ads)},{key:"cost",pick:"cost",label:"−Actual Cost",value:-t.cost,display:-t.cost,color:"#7A3048",kind:"down",sub:a(t.cost)},{key:"profit",pick:"profit",label:"Profit",value:t.profit,display:t.profit,color:t.profit>=0?"#2F9E62":"#C43232",kind:"total",sub:t.margin==null?"":"margin "+H(t.margin,1)}]}let b=null;function U(){return document.getElementById("drawer")}function zt(){const t=U();return!!t&&!t.hidden}function W(){const t=U(),e=document.getElementById("overlay");t&&(t.hidden=!0),e&&(e.hidden=!0),b=null}function Xt(){var t,e,a,n;return{office:((t=document.getElementById("drawer-office"))==null?void 0:t.value)||"all",category:((e=document.getElementById("drawer-category"))==null?void 0:e.value)||"all",min:((a=document.getElementById("drawer-min"))==null?void 0:a.value)||"",q:(((n=document.getElementById("drawer-search"))==null?void 0:n.value)||"").trim().toLowerCase()}}function Jt(t){return[t.date,t.mk,t.office,t.cat,t.kind,t.country,t.desc,t.notes,t.label].filter(Boolean).join(" ").toLowerCase()}function T(t){return Number.isFinite(t.usd)?t.usd:0}function Zt(){const t=Xt(),e=t.min===""?null:Number(t.min);return(b.rows||[]).filter(a=>!(t.office!=="all"&&a.office!==t.office||t.category!=="all"&&a.cat!==t.category||e!=null&&Number.isFinite(e)&&Math.abs(T(a))<e||t.q&&!Jt(a).includes(t.q)))}function te(t){const e=b.sortKey,a=b.sortDir==="asc"?1:-1;return t.slice().sort((n,o)=>{const s=e==="usd"?T(n):String(n.date||n.mk||n.country||""),d=e==="usd"?T(o):String(o.date||o.mk||o.country||"");return s<d?-1*a:s>d?1*a:0})}function ee(t){const e=`<tr>
    <th><button type="button" data-sort="date">Ngày ${b.sortKey==="date"?b.sortDir==="asc"?"↑":"↓":""}</button></th>
    <th>VP</th><th>Hạng mục</th><th>Mô tả</th>
    <th class="num"><button type="button" data-sort="usd">USD ${b.sortKey==="usd"?b.sortDir==="asc"?"↑":"↓":""}</button></th>
    <th class="num">Số gốc</th></tr>`,a=t.map(n=>{const o=[n.desc,n.notes].filter(Boolean).join(" · "),s=(n.amt<0?"−":"")+At(Math.abs(n.amt),2)+" "+(n.cur||"");return`<tr>
      <td>${i(n.date||n.mk)}</td>
      <td>${i(at(n.office))}</td>
      <td>${i(n.cat||"")}</td>
      <td class="desc" title="${i(o)}">${i(o)}</td>
      <td class="num ${T(n)<0?"neg":"pos"}">${m(T(n),2)}</td>
      <td class="num">${i(s)}</td>
    </tr>`}).join("");return{head:e,body:a,cols:6}}function ne(t){const e=`<tr><th>Tháng</th><th>Quốc gia</th><th>Chi tiết</th><th class="num"><button type="button" data-sort="usd">USD ${b.sortKey==="usd"?b.sortDir==="asc"?"↑":"↓":""}</button></th><th class="num">%</th></tr>`,a=t.reduce((o,s)=>o+Math.abs(T(s)),0)||1,n=t.map(o=>`<tr>
    <td>${i(o.mk||"—")}</td>
    <td>${i(o.country||o.label||"")}</td>
    <td class="desc">${i(o.detail||o.kind||"")}</td>
    <td class="num">${m(T(o),2)}</td>
    <td class="num">${(Math.abs(T(o))/a*100).toFixed(1)}%</td>
  </tr>`).join("");return{head:e,body:n,cols:5}}function ae(t){const e='<tr><th>Dòng</th><th class="num">USD</th><th>Ghi chú</th></tr>',a=t.map(n=>`<tr><td>${i(n.label)}</td><td class="num ${T(n)<0?"neg":""}">${n.blank?"—":m(T(n),2)}</td><td class="desc">${i(n.detail||"")}</td></tr>`).join("");return{head:e,body:a,cols:3}}function se(t){var o;const e=new Map;for(const s of t){const d=s.cat||s.country||s.label||"—",g=e.get(d)||{key:d,value:0};g.value+=Math.abs(T(s)),e.set(d,g)}const a=[...e.values()].sort((s,d)=>d.value-s.value).slice(0,8),n=((o=a[0])==null?void 0:o.value)||1;return a.length?a.map(s=>`<div class="hbar"><span>${i(s.key)}</span><i><b style="width:${Math.max(2,s.value/n*100)}%"></b></i><em>${m(s.value,2)}</em><small>${(s.value/(a.reduce((d,g)=>d+g.value,0)||1)*100).toFixed(0)}%</small></div>`).join(""):""}function Z(){if(!b)return;const t=b.mode==="bridge"?b.rows||[]:te(Zt()),e=b.mode==="expenses"?ee(t):b.mode==="bridge"?ae(t):ne(t),a=t.reduce((r,u)=>r+(b.mode==="expenses"?-Math.min(0,T(u)):T(u)),0),n=t.find(r=>r.label==="Operation profit"),o=b.mode==="bridge"?n!=null&&n.blank?null:T(n||{usd:0}):a,s=b.baseTotal?Math.abs(a)/Math.abs(b.baseTotal)*100:100;document.getElementById("drawer-bars").innerHTML=b.mode==="bridge"?"":se(t),document.getElementById("drawer-stats").innerHTML=`
    <div><span>${i(b.totalLabel||"Tổng")}</span><b>${m(o,2)}</b></div>
    <div><span>Số dòng</span><b>${t.length.toLocaleString("en-US")}</b><small>${t.length}/${(b.rows||[]).length} trong lát cắt</small></div>
    <div><span>${i(b.pctLabel||"% của kỳ")}</span><b>${s.toFixed(1)}%</b><small>gốc ${m(b.baseTotal||0,0)}</small></div>`;const d=document.getElementById("drawer-table");d.innerHTML=t.length?`<thead>${e.head}</thead><tbody>${e.body}</tbody>`:'<tbody><tr><td class="empty">Không có dòng nào khớp bộ lọc.</td></tr></tbody>';const g=document.getElementById("drawer-csv");g&&(g.textContent=`Xuất CSV (${t.length} dòng)`),b.viewRows=t}function oe(t){if(b.mode==="expenses"){const n=["date","office","category","description","notes","usd","currency","native_amount"],o=t.map(s=>[s.date||s.mk,s.office,s.cat,s.desc,s.notes,T(s).toFixed(2),s.cur,s.amt].map(gt).join(","));return n.join(",")+`
`+o.join(`
`)}const e=["month","country","detail","usd"],a=t.map(n=>[n.mk,n.country||n.label,n.detail||n.kind||n.desc||"",n.blank?"":T(n).toFixed(2)].map(gt).join(","));return e.join(",")+`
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
    <footer class="dfoot"><button type="button" id="drawer-csv" class="primary">Xuất CSV</button></footer>`,U().hidden=!1,document.getElementById("overlay").hidden=!1,Z(),document.getElementById("drawer-close").focus()}function ce(){U().addEventListener("click",t=>{const e=t.target.closest("[data-sort]");if(e&&b){const a=e.dataset.sort;b.sortDir=b.sortKey===a&&b.sortDir==="desc"?"asc":"desc",b.sortKey=a,Z();return}if(t.target.id==="drawer-close"&&W(),t.target.id==="drawer-reset"&&(document.getElementById("drawer-office").value="all",document.getElementById("drawer-category").value="all",document.getElementById("drawer-min").value="",document.getElementById("drawer-search").value="",Z()),t.target.id==="drawer-csv"&&b){const a="\uFEFF"+oe(b.viewRows||[]);Kt(b.filename||"wmt-drilldown.csv",a,"text/csv;charset=utf-8")}}),U().addEventListener("input",()=>Z()),document.getElementById("overlay").addEventListener("click",W),document.addEventListener("keydown",t=>{t.key==="Escape"&&zt()&&W()})}const lt=["#1E3A6E","#F0A05A","#6B4C9A","#2F9E62","#C4475A","#E3B341","#8AA0B8"],ie=[{id:"group",label:"Tổng Group"},{id:"mena",label:"WMT MENA"},{id:"pkng",label:"PK/NG/ET"},{id:"wg",label:"WeGolden"}],le=[{id:"all",label:"Tất cả",slug:"all"},{id:"Dubai",label:"Dubai",slug:"dubai"},{id:"WMT Alexandria",label:"Alexandria",slug:"alex"},{id:"WeGolden Egypt",label:"WG Egypt",slug:"wge"},{id:"WeGolden Iran",label:"WG Iran",slug:"wgi"}];let h=null,dt=[],c={product:"mena",office:"all",range:"all",tab:"overview",donut:"country",line:"margin"},tt=[];const O=()=>document.getElementById("screen");function et(){const t=location.pathname.split("/").filter(Boolean),e=(t.at(-1)||"").toLowerCase();return e==="index.html"?(t.at(-2)||"").toLowerCase():e}function de(t){return t==="all"||t==="ytd"||t==="3m"||t==="6m"||_(h).includes(t)}function $t(){const t=et(),e=location.hash.replace(/^#/,"").split("/").filter(Boolean),a=["overview","markets","funding"].includes(e[0])?e[0]:"overview",n=de(e[1])?e[1]:ut(h);let o=t==="wg"?"wg":"mena";return t!=="wg"&&["group","pkng","mena"].includes(e[2])&&(o=e[2]),{tab:a,range:n,product:o,office:"all"}}function re(){return c.product==="wg"?"/wg/":et()==="wg"||et()==="wmt"?"/wmt/":"/"}function ue(){const t=c.product!=="wg"&&c.product!=="mena"?"/"+c.product:"",e="#"+c.tab+"/"+c.range+t,a=re();((location.pathname.endsWith("/")||location.pathname.endsWith(".html")?location.pathname.replace(/index\.html$/,""):location.pathname+"/")!==a||location.hash!==e)&&history.replaceState(null,"",a+e)}function y(){return Wt(h,c.range)}function st(){const t=D[c.product]||[];return c.office==="all"||!t.includes(c.office)?null:[c.office]}function z(){return st()||(D[c.product]||[]).slice()}function X(t=c.product,e=y(),a=st()){return j(h,t,e,t===c.product?a:null)}function ot(t){return t.provisional&&t.months.length===1&&t.openMonths.includes(t.months[0])}function R(t,e){return t.scope==="wg"&&e==="revenue"?"n/a":t.scope==="wg"&&(e==="payout"||e==="ads")||e==="cost"&&!(D[t.scope]||[]).length||ot(t)&&(e==="ads"||e==="cost"||e==="profit")?"—":m(t[e],0)}function Q(t,e){return R(t,e)==="—"||R(t,e)==="n/a"}function kt(t){return(I[t]||"WMT")+" · CEO Executive Cockpit"}function he(){return[...h.expenseMonths.slice(-3).reverse().map(e=>({id:e,label:N(e)})),{id:"3m",label:"3T",title:"3 tháng gần nhất"},{id:"6m",label:"6T",title:"6 tháng gần nhất"},{id:"ytd",label:"YTD",title:"Từ đầu năm 2026"},{id:"all",label:"All",title:"Toàn bộ kỳ"}]}function F(){const t=document.activeElement&&O().contains(document.activeElement)?document.activeElement.id:"";c.tab==="overview"&&$e(),ue(),document.title=kt(c.product);const e=h.rates.AED,a=h.expenses.length,n=h.expenseMonths.length?N(h.expenseMonths[0])+"–"+N(h.expenseMonths.at(-1)):"";O().className="screen"+(c.tab==="overview"?"":" flow"),O().innerHTML=`
    <header class="top">
      <div class="brand">
        <div class="logo" aria-hidden="true">W</div>
        <div>
          <h1>${i(kt(c.product))}</h1>
          <p>As of ${i(h.asof||"—")} · USD (AED ÷ ${i(e)}) · ${a.toLocaleString("en-US")} giao dịch ${i(n)}</p>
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
    ${me()}
    <div class="body">
      <main class="main ${c.tab==="overview"?"":"scroll"}" id="main">${fe()}</main>
    </div>`,pe(t),c.tab==="overview"&&Dt()}function pe(t){if(!t)return;const e=document.getElementById(t);e&&!e.disabled&&e.focus({preventScroll:!0})}function me(){const t=_(h),e=[...t].reverse().map(u=>`<option value="${u}" ${c.range===u?"selected":""}>${i($(u))}</option>`).join(""),a=["3m","6m","ytd","all"].map(u=>{const w={"3m":"3 tháng gần nhất","6m":"6 tháng gần nhất",ytd:"YTD 2026",all:"Tất cả (All)"}[u];return`<option value="${u}" ${c.range===u?"selected":""}>${w}</option>`}).join(""),n=t.indexOf(c.range),o=n>0,s=n>=0&&n<t.length-1,d=new Set(D[c.product]||[]),g=c.product==="pkng",r=g?'<option value="all" selected>Không có văn phòng</option>':le.filter(u=>u.id==="all"||d.has(u.id)).map(u=>`<option value="${i(u.id)}" ${c.office===u.id?"selected":""}>${i(u.id==="all"?"Tất cả văn phòng":u.label)}</option>`).join("");return`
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
      <div class="fb-chips" role="group" aria-label="Chọn nhanh kỳ">${he().map(u=>`<button type="button" id="range-${u.id}" class="${/^\d{4}-/.test(u.id)?"mchip":""}" data-act="range" data-range="${u.id}" aria-pressed="${c.range===u.id}"${u.title?` title="${i(u.title)}"`:""}>${i(u.label)}</button>`).join("")}</div>
      <div class="fb-tail">
      <div class="fb-field fb-product">
        <label for="product">Sản phẩm</label>
        <select id="product" aria-label="Sản phẩm">${ie.map(u=>`<option value="${u.id}" ${c.product===u.id?"selected":""}>${i(u.label)}</option>`).join("")}</select>
      </div>
      <div class="fb-field fb-office">
        <label for="office">Văn phòng</label>
        <select id="office" aria-label="Thị trường / văn phòng" ${g?"disabled":""}>${r}</select>
      </div>
      <button type="button" class="fb-clear" id="slicer-clear" data-act="clear" title="Clear all slicers: về tháng chốt gần nhất, sản phẩm mặc định">Đặt lại</button>
      </div>
    </section>`}function fe(){if(dt.length){const t=dt.map(e=>e.file).join(", ");return`<div class="banner">Chưa cập nhật — ${i(t)} lỗi · Not updated. Các số bên dưới bỏ qua file lỗi, không thay bằng số giả.</div>`+xt()}return xt()}function xt(){return c.tab==="markets"?Me():c.tab==="funding"?Ee():be()}function ge(t){const e=Rt(h,c.range);return e.length?j(h,t.scope,e,t.scope===c.product?st():null):null}function be(){const t=X(),e=ge(t),a=r=>!e||Q(t,r)||Q(e,r)?"":Ft(r,t[r],e[r]),n=z(),o=t.scope==="wg"||(D[t.scope]||[]).length?nt(n):"không có văn phòng",s=Q(t,"profit")?"chưa chốt":"Margin "+(t.margin==null?"—":H(t.margin,1))+(t.provisional?" · chưa khóa":""),d=[["revenue","Revenue",R(t,"revenue"),I[t.scope],a("revenue")],["payout","Payout (% Rev)",R(t,"payout"),t.payoutRatio==null||t.scope==="wg"?"—":H(t.payoutRatio,1)+" Revenue",a("payout")],["ads","Ads (% Rev)",R(t,"ads"),t.adsRatio==null||t.scope==="wg"?t.scope==="wg"?"—":"chưa lên":H(t.adsRatio,1)+" Revenue",a("ads")],["cost","Actual Cost",R(t,"cost"),o,a("cost")],["profit","Operation Profit",R(t,"profit"),s,a("profit")]],g=st()?`<p class="foot">Doanh thu, payout và ads không tách theo văn phòng. Actual cost và profit đang dùng chi phí ${i(at(c.office))}.</p>`:"";return`<div class="ov">
    <section class="kpis">${d.map(([r,u,w,x,p])=>`<button type="button" class="kpi" id="kpi-${r}" data-act="kpi" data-kpi="${r}">
      <span class="lbl">${i(u)}</span>
      <span class="row"><span class="val ${r==="profit"&&t.profit<0?"bad":""}">${i(w)}</span>${p}</span>
      <span class="sub">${i(x)}</span>
    </button>`).join("")}</section>
    <section class="charts">
      <article class="card">
        <header><h3>Waterfall P&amp;L · ${i(L(t.months))}</h3><span class="pill">${i(I[t.scope])}</span></header>
        <div class="plot" id="plot-fall"></div>
        ${g}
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
        ${ve()}
        ${ye()}
      </article>
      <article class="card alerts" id="alerts">
        <header><h3>${tt.length} cảnh báo CFO</h3><span class="pill">as of ${i(h.asof||"")}</span></header>
        ${tt.map((r,u)=>`<button type="button" class="alert" data-act="alert" data-i="${u}"><em>${u+1}</em><span><b>${i(r.title)}</b><small>${i(r.body)}</small></span></button>`).join("")||'<p class="foot">Không có cảnh báo cho kỳ này.</p>'}
      </article>
    </section>
  </div>`}function ve(){const t=["mena","pkng","wg","group"].map(e=>{const a=j(h,e,y()),n=Rt(h,c.range),o=n.length?j(h,e,n):null,s=o&&!Q(a,"profit")&&!Q(o,"profit")?Ft("profit",a.profit,o.profit):"",d=Q(a,"profit")||a.margin==null?"—":H(a.margin,1);return`<tr data-act="pnl" data-scope="${e}" aria-pressed="${c.product===e}">
      <td><button type="button" class="linkish" data-act="pnl" data-scope="${e}">${i(I[e])}</button></td>
      <td class="num">${i(R(a,"revenue"))}</td>
      <td class="num">${i(R(a,"payout"))}</td>
      <td class="num">${i(R(a,"ads"))}</td>
      <td class="num">${i(R(a,"cost"))}</td>
      <td class="num ${a.profit<0?"bad":"good"}">${i(R(a,"profit"))}</td>
      <td class="num">${i(d)}</td>
      <td>${s}</td>
    </tr>`}).join("");return`<header><h3>P&amp;L theo thị trường · ${i(L(y()))}</h3><span class="pill">bấm dòng để mở</span></header>
    <div class="table-scroll"><table class="grid" id="pnl-table">
      <thead><tr><th>Market</th><th class="num">Revenue</th><th class="num">Payout</th><th class="num">Ads</th><th class="num">Actual Cost</th><th class="num">Profit</th><th class="num">Margin</th><th>MoM</th></tr></thead>
      <tbody>${t}</tbody>
    </table></div>`}function Lt(){if(/^\d{4}-\d{2}$/.test(c.range))return c.range;const e=y().at(-1);return h.expenseMonths.filter(n=>n<=e).at(-1)||e}function ye(){const t=Lt(),e=z(),n=h.expenseMonths.includes(t)?vt(h,e,t):null,o=D.group,s=vt(h,o,h.expenseMonths.at(-1));if(!n){const r=St(h,e).at(-1);return`<div id="hq-strip" class="strip">
      <div class="k"><span>Quỹ ứng HQ</span><small>${i($(t))} chưa chốt</small></div>
      <div><span>Tồn đầu kỳ</span><b>${r?m(r.fundClose,0):"—"}</b></div>
      <div><span>HQ chuyển vào</span><b>—</b></div>
      <div><span>Chi thực tế</span><b>—</b></div>
      <div class="warn"><span>Dư cấn sang</span><b>chưa chốt</b></div>
    </div>
    <p class="foot">Chưa có file chi phí ${i($(t))}. Tồn là dư quỹ tháng khóa gần nhất, không phải số đã chốt của tháng đang mở.${Mt(s)}</p>`}const d=Math.round(n.openingFund)+Math.round(n.hqIn)-Math.round(n.cost)===Math.round(n.fundClose)?0:2,g=Math.abs(n.otherIn)>=.5?` Thu khác ${m(n.otherIn,2)} không cộng vào quỹ ứng.`:"";return`<div id="hq-strip" class="strip">
    <div class="k"><span>Quỹ ứng HQ</span><small>${i($(t))}</small></div>
    <div><span>Tồn đầu kỳ</span><b title="${n.openingFund.toFixed(2)}">${m(n.openingFund,d)}</b></div>
    <div><span>HQ chuyển vào</span><b title="${n.hqIn.toFixed(2)}">${m(n.hqIn,d)}</b></div>
    <div><span>Chi thực tế</span><b title="${n.cost.toFixed(2)}">${m(n.cost,d)}</b></div>
    <div class="${n.fundClose<0?"warn":""}"><span>Dư − cấn tháng sau</span><b title="${n.fundClose.toFixed(2)}">${m(n.fundClose,d)}</b></div>
  </div>
  <p class="foot">Dư = tồn đầu kỳ + HQ chuyển vào − chi thực tế. Chuyển nội bộ loại khỏi cả hai vế.${g} ${Mt(s)} Văn phòng: ${i(nt(e))}.</p>`}function Mt(t){return!t||c.product==="group"?"":` Quỹ hợp nhất Tổng Group cuối ${$(t.mk)}: ${m(t.fundClose,2)} (đã trừ chi WeGolden).`}function nt(t){return t.length?t.map(at).join(" + "):"không có"}function $e(){const t=[],e=/^\d{4}-\d{2}$/.test(c.range)&&h.expenseMonths.includes(c.range)?c.range:ut(h),a=z(),n=It(h,a,[e]),o=pt(h,a,[e]).filter(p=>!mt(p)&&p.usd<0),s=o.filter(p=>{const f=n.find(v=>v.category===p.cat);return f&&-p.usd>=5e3&&-p.usd/f.cost>=.5}).sort((p,f)=>p.usd-f.usd),d=s.find(p=>p.cat==="Other")||s[0];if(d){const p=n.find(v=>v.category===d.cat),f=(d.date||"").length>=10?d.date.slice(8,10)+"/"+d.date.slice(5,7):N(e);t.push({kind:"line",title:`Khoản ${d.cat} ${m(d.usd,2)} ngày ${f} — ${bt(d)}.`,body:`${At(Math.abs(d.amt),2)} ${d.cur} · ${Math.round(-d.usd/p.cost*100)}% chi "${d.cat}" ${$(e)} (${m(p.cost,0)}).`,category:d.cat,q:bt(d).slice(0,48),mk:e})}else if(n[0]){const p=n.reduce((f,v)=>f+v.cost,0)||1;t.push({kind:"cat",title:`${n[0].category} chiếm ${H(n[0].cost/p,1)} chi phí ${$(e)}.`,body:`${m(n[0].cost,0)} · ${n[0].n} giao dịch.`,category:n[0].category,mk:e})}const g=h.expenseMonths.at(-1),u=Object.keys(h.marketing.total||{}).sort().at(-1),w=h.revenue.reduce((p,f)=>f.mk>p?f.mk:p,""),x=[g,u].filter(Boolean).sort()[0];if(w&&x&&w>x){const p=_(h).find(f=>f>x);t.push({kind:"gap",title:`Ads ${$(p)} chưa lên & chi phí ${$(p)} chưa chốt.`,body:`marketing.json đến ${$(u)}; chi phí đến ${$(g)} — chưa sinh được Profit ${$(p)}.`,mk:p})}if(c.product!=="wg"){const f=Qt(h,e).map(M=>{const C=j(h,c.product,[M]);return{mk:M,ratio:C.adsRatio}}).filter(M=>M.ratio!=null),v=f.find(M=>M.mk===e);if(v&&f.length>=3){const M=f.reduce((k,S)=>S.ratio>k.ratio?S:k),C=f.reduce((k,S)=>S.ratio<k.ratio?S:k),B=f.filter(k=>k.mk<v.mk).at(-1);(v.mk===M.mk||v.mk===C.mk)&&t.push({kind:"ads",title:`Ads/Rev ${$(v.mk)} = ${H(v.ratio,1)} — ${v.mk===M.mk?"cao nhất":"thấp nhất"} 6 tháng.`,body:`${I[c.product]}${B?" · "+N(B.mk)+" "+H(B.ratio,1):""} · thấp nhất ${N(C.mk)} ${H(C.ratio,1)}.`,mk:v.mk})}}if(t.length<3){const p=o.filter(f=>Ht(f)==="clarify");p.length&&t.push({kind:"clarify",title:`${p.length} dòng cần làm rõ trong ${$(e)}.`,body:"UNRECONCILED, IDENTIFY hoặc loại Review. Không tự đánh dấu đã khớp.",mk:e})}tt=t.slice(0,3)}function ke(){const t=/^\d{4}-\d{2}$/.test(c.range)?c.range:y().at(-1);return _(h).filter(a=>a<=t).slice(-6).map(a=>{const n=X(c.product,[a]),o=ot(n)||n.openMonths.includes(a);return{mk:a,revenue:n.revenue,deductions:n.payout+n.ads+n.cost,margin:n.margin,payoutRatio:n.payoutRatio,ratioKnown:!o&&n.revenue>0}})}function xe(){if(c.donut==="category"){const e=It(h,z(),y());return wt(e,"category","cost","Chi phí")}const t=c.product==="wg"?[]:ht(h,c.product,y());return wt(t,"country","revenue","Revenue")}function wt(t,e,a,n){const o=t.slice(0,6),s=t.slice(6),d=o.map((r,u)=>({key:r[e],label:r[e],value:r[a],color:lt[u%lt.length]}));s.length&&d.push({key:"__other",label:"Khác ("+s.length+")",value:s.reduce((r,u)=>r+u[a],0),color:lt[6]});const g=d.reduce((r,u)=>r+u.value,0);return{slices:d,total:g,caption:n,center:g?m(g,0).replace("$","$"):"—"}}function Dt(){const t=X(),e=document.getElementById("plot-fall");if(e){const s=ot(t)?yt(t).filter(d=>d.key==="revenue"||d.key==="payout"):yt(t);Gt(e,s)}const a=document.getElementById("plot-combo");a&&Vt(a,ke(),c.line);const n=document.getElementById("plot-donut"),o=document.getElementById("legend-donut");if(n&&o){const s=xe(),d=s.total?Math.abs(s.total)>=1e3?"$"+(s.total/1e3).toFixed(1)+"K":m(s.total,0):"—";Yt(n,s.slices,{value:d,caption:s.caption}),o.innerHTML=s.slices.length?_t(s.slices,s.total):'<li class="foot">Chưa có số cho lát này.</li>'}}function Me(){const t=X(),e=t.byMonth.map(s=>`<tr>
    <td>${i($(s.mk))}</td>
    <td class="num">${s.revenue?m(s.revenue,0):t.scope==="wg"?"n/a":m(0,0)}</td>
    <td class="num">${t.scope==="wg"?"—":m(s.payout,0)}</td>
    <td class="num">${!s.adsKnown||t.scope==="wg"?"—":m(s.ads,0)}</td>
    <td class="num">${s.costKnown?m(s.cost,0):"—"}</td>
    <td class="num ${s.profit<0?"bad":"good"}">${s.costKnown&&s.adsKnown?m(s.profit,0):"—"}</td>
    <td class="num">${s.costKnown&&s.adsKnown&&s.margin!=null?H(s.margin,1):"—"}</td>
  </tr>`).join(""),n=we().map(s=>`<tr>
    <td>${i(s.country)}</td>
    <td class="num">${m(s.revenue,0)}</td>
    <td class="num">${m(s.payout,0)}</td>
    <td class="num">${m(s.ads,0)}</td>
    <td class="num">${s.revenue?H(s.payout/s.revenue,1):"—"}</td>
  </tr>`).join("");return`${t.provisional?`<div class="banner">Kỳ này gồm tháng chưa chốt (${i(t.openMonths.map($).join(", "))}). Profit những tháng đó không khóa.</div>`:""}<div class="page">
    <article class="card">
      <header><h3>Monthly P&amp;L · ${i(I[t.scope])} · ${i(L(y()))}</h3></header>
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
  </div>`}function we(){if(c.product==="wg")return[];const t=ht(h,c.product,y()),e=new Map(Bt(h,c.product,y()).map(o=>[o.country,o])),a=new Map(Pt(h,c.product,y()).map(o=>[o.country,o.ads]));return[...new Set([...t.map(o=>o.country),...e.keys(),...a.keys()])].map(o=>{var s,d;return{country:o,revenue:((s=t.find(g=>g.country===o))==null?void 0:s.revenue)||0,payout:((d=e.get(o))==null?void 0:d.payout)||0,ads:a.get(o)||0}}).sort((o,s)=>s.revenue-o.revenue||s.payout-o.payout)}function Ee(){const t=c.product==="pkng"?D.mena:z(),e=St(h,t),a=Lt(),n=e.find(r=>r.mk===a),o=e.map(r=>`<tr aria-pressed="${r.mk===a}">
    <td>${i($(r.mk))}</td>
    <td class="num">${m(r.openingFund,2)}</td>
    <td class="num">${m(r.hqIn,2)}</td>
    <td class="num">${m(r.otherIn,2)}</td>
    <td class="num">${m(r.cost,2)}</td>
    <td class="num ${r.fundClose<0?"bad":""}">${m(r.fundClose,2)}</td>
    <td class="num">${m(r.cashClose,2)}</td>
  </tr>`).join(""),s=pt(h,t,[a].filter(r=>h.expenseMonths.includes(r))),d=new Map;for(const r of s){if(mt(r)||r.usd>=0)continue;const u=Ut(r),w=d.get(u)||{channel:u,cost:0,n:0};w.cost+=-r.usd,w.n+=1,d.set(u,w)}const g=[...d.values()].sort((r,u)=>u.cost-r.cost).map(r=>`<tr><td>${i(r.channel)}</td><td class="num">${r.n}</td><td class="num">${m(r.cost,2)}</td></tr>`).join("");return`<div class="page">
    <article class="card">
      <header><h3>HQ Funding roll-forward · ${i(I[c.product])}</h3></header>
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
  </div>`}function Ot(t,e){const a=D[t]||[];return pt(h,a,e).filter(n=>!mt(n)&&n.amt<0)}function q(t,e,a={}){const n=Ot(t,e),o=j(h,t,e);G({title:a.title||"Actual Cost · "+L(e),subtitle:(I[t]||"")+" · "+nt(D[t]||[])+" · tiền ra trừ chuyển nội bộ",mode:"expenses",rows:n,baseTotal:a.baseTotal||o.cost,totalLabel:"Tổng chi (subtotal)",pctLabel:"% của chi phí kỳ",filename:`wmt-cost-${t}-${e[0]||"range"}.csv`,category:a.category||"",q:a.q||"",office:a.office||""})}function K(t,e,a={}){const n=j(h,t,e),o=ht(h,t,e).map(s=>({mk:e.length===1?$(e[0]):L(e),country:s.country,detail:s.deals.toLocaleString("en-US")+" deals",usd:s.revenue}));G({title:a.title||"Revenue · "+L(e),subtitle:(I[t]||"")+" · closed-won theo ngày tạo deal",mode:"revenue",rows:o,baseTotal:n.revenue,totalLabel:"Revenue",pctLabel:"% revenue",filename:`wmt-revenue-${t}.csv`,q:a.q||""})}function Et(t,e){const a=j(h,t,e),n=Bt(h,t,e).map(o=>({mk:L(e),country:o.country,detail:"Trader "+m(o.trader,0)+" · IP "+m(o.partner,0),usd:o.payout}));G({title:"Payout · "+L(e),subtitle:I[t]+" · trader + partner (IP)",mode:"payout",rows:n,baseTotal:a.payout,totalLabel:"Payout",pctLabel:"% payout",filename:`wmt-payout-${t}.csv`})}function rt(t,e){const a=j(h,t,e),n=Pt(h,t,e).map(o=>({mk:L(e),country:o.country,detail:"paid ads",usd:o.ads}));G({title:"Ads · "+L(e),subtitle:"Facebook USD + Google quy USD, HQ trả. Không nằm trong chi văn phòng.",mode:"ads",rows:n,baseTotal:a.ads,totalLabel:"Ads",pctLabel:"% ads",filename:`wmt-ads-${t}.csv`})}function Tt(){const t=X(),e=ot(t),a=[{label:"Revenue",usd:t.revenue,detail:t.scope==="wg"?"WeGolden chưa có doanh thu":""},{label:"− Payouts",usd:-t.payout},{label:"− Ads",usd:-t.ads,blank:e,detail:e?"chưa lên":"HQ-paid"},{label:"− Actual cost",usd:-t.cost,blank:e,detail:e?"chưa chốt":"trừ chuyển nội bộ"},{label:"Operation profit",usd:t.profit,blank:e,detail:"Revenue − Payouts − Ads − Actual cost"}];G({title:"Operation profit · "+L(t.months),subtitle:I[t.scope]+(t.provisional?" · gồm tháng chưa khóa":""),mode:"bridge",rows:a,baseTotal:t.revenue,totalLabel:"Profit",pctLabel:"margin",filename:"wmt-profit-bridge.csv"})}function Te(t){if(t){if(t.kind==="gap"){K(c.product==="wg"?"mena":c.product,[t.mk],{title:"Chưa chốt "+$(t.mk)});return}if(t.kind==="ads"){rt(c.product,[t.mk]);return}if(t.kind==="clarify"){const e=Ot(c.product,[t.mk]).filter(a=>Ht(a)==="clarify");G({title:"Cần làm rõ · "+$(t.mk),subtitle:"Dòng Review, UNRECONCILED hoặc IDENTIFY. Proof không được bịa.",mode:"expenses",rows:e,baseTotal:e.reduce((a,n)=>a-n.usd,0),totalLabel:"Tổng cần làm rõ",pctLabel:"% của lát",filename:"wmt-clarify.csv"});return}q(c.product,[t.mk],{category:t.category||"",q:t.q||"",title:"Chi tiết · "+$(t.mk)})}}function Ce(t){if(!t||t==="__other"){c.donut==="country"?K(c.product,y()):q(c.product,y());return}c.donut==="country"?K(c.product,y(),{q:t,title:t}):q(c.product,y(),{category:t,title:t})}function Ct(t){var n,o;const e=t.target.closest("[data-act]");if(!e||!O().contains(e))return;const a=e.dataset.act;if(a==="tab")c.tab=e.dataset.tab,(o=(n=document.querySelector(".hub"))==null?void 0:n.removeAttribute)==null||o.call(n,"open"),W(),F();else if(a==="step"){const s=_(h),d=s[s.indexOf(c.range)+Number(e.dataset.dir)];d&&(c.range=d,F())}else if(a==="range")c.range=e.dataset.range,F();else if(a==="clear"){const s=et();c.product=s==="wg"?"wg":"mena",c.office="all",c.range=ut(h),c.donut="country",c.line="margin",W(),F()}else if(a==="line")c.line=e.dataset.line,F();else if(a==="donut")c.donut=e.dataset.donut,F();else if(a==="kpi"){const s=e.dataset.kpi;s==="revenue"?K(c.product,y()):s==="payout"?Et(c.product,y()):s==="ads"?rt(c.product,y()):s==="cost"?q(c.product,y()):Tt()}else if(a==="pick"){const s=e.dataset.pick;s==="revenue"?K(c.product,y()):s==="payout"?Et(c.product,y()):s==="ads"?rt(c.product,y()):s==="cost"?q(c.product,y()):Tt()}else if(a==="bar"){const s=e.dataset.mk;e.dataset.side==="revenue"?K(c.product,[s],{title:"Revenue · "+$(s)}):q(c.product,[s],{title:"Payout + cost · "+$(s)})}else if(a==="slice")Ce(e.dataset.key);else if(a==="pnl"){const s=e.dataset.scope;(D[s]||[]).length?q(s,y(),{title:I[s]+" · chi phí"}):K(s,y(),{title:I[s]+" · revenue"})}else a==="alert"&&Te(tt[Number(e.dataset.i)])}async function Ae(){ce(),O().addEventListener("click",Ct),O().addEventListener("change",a=>{const n=a.target.id;n==="period"?(c.range=a.target.value,F()):n==="product"?(c.product=a.target.value,c.office="all",W(),F()):n==="office"&&(c.office=a.target.value,F())}),O().addEventListener("keydown",a=>{var o,s;if(a.key!=="Enter"&&a.key!==" ")return;const n=(s=(o=a.target).closest)==null?void 0:s.call(o,"[data-act]");!n||n.tagName==="BUTTON"||n.tagName==="A"||n.tagName==="SELECT"||(a.preventDefault(),Ct(a))}),document.addEventListener("click",a=>{const n=document.querySelector(".hub[open]");n&&!n.contains(a.target)&&n.removeAttribute("open")}),document.addEventListener("keydown",a=>{var o;const n=document.querySelector(".hub[open]");a.key==="Escape"&&n&&(n.removeAttribute("open"),(o=n.querySelector("summary"))==null||o.focus())}),window.addEventListener("popstate",()=>{c={...c,...$t()},F()});let t,e=window.innerWidth+"x"+window.innerHeight;window.addEventListener("resize",()=>{clearTimeout(t),t=setTimeout(()=>{const a=window.innerWidth+"x"+window.innerHeight;a!==e&&(e=a,c.tab==="overview"&&h&&Dt())},150)});try{const a=await Nt();h=a.model,dt=a.errors}catch(a){O().innerHTML=`<div class="boot error"><b>Chưa cập nhật — ${i(a.file||"manifest.json")} lỗi</b><div>Not updated</div><p>${i(a.message||a)}</p></div>`;return}c={...c,...$t()},F()}O().innerHTML='<div class="boot">Đang tải sổ cái…</div>';Ae();
