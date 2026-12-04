import{p as H,e as i,q as Kt,s as N,f as m,t as Bt,b as nt,d as Nt,g as gt,l as Wt,a as ut,m as y,n as L,u as j,v as ht,w as D,x as Qt,y as Ht,z as Rt,A as R,B as It,D as Ft,j as pt,i as mt,E as bt,F as at,G as Ut,H as St,k as Gt,I as Dt,J as Lt,r as vt}from"./format-Nvf3LtVm.js";function w(t,e,a){const n=Object.entries(e).filter(([,o])=>o!=null).map(([o,s])=>`${o}="${i(s)}"`).join(" ");return a==null?`<${t} ${n}/>`:`<${t} ${n}>${a}</${t}>`}function Yt(t,e){const a=Math.max(280,t.clientWidth||360),n=Math.max(150,t.clientHeight||210),o={l:36,r:8,t:16,b:42},s=[];let r=0;for(const l of e)if(l.kind==="total")s.push({...l,y0:Math.min(0,l.value),y1:Math.max(0,l.value)});else{const A=r;r+=l.value,s.push({...l,y0:A,y1:r})}const u=s.flatMap(l=>[l.y0,l.y1,0]),d=Math.max(...u,1),b=Math.min(...u,0),T=a-o.l-o.r,x=n-o.t-o.b,p=l=>o.t+(d-l)/(d-b)*x,f=T/Math.max(s.length,1),v=Math.min(46,f*.62),M=p(0),E=4;let P="";for(let l=0;l<=E;l+=1){const A=b+(d-b)*(l/E),B=p(A);P+=w("line",{x1:o.l,x2:a-o.r,y1:B,y2:B,class:"grid"})}let k="",I="";s.forEach((l,A)=>{const B=o.l+f*A+(f-v)/2,X=p(Math.max(l.y0,l.y1)),ct=Math.max(1.5,Math.abs(p(l.y0)-p(l.y1)));k+=w("rect",{x:B,y:X,width:v,height:ct,rx:3,fill:l.color,class:"bar","data-act":"pick","data-pick":l.pick,tabindex:"0",role:"button"});const it=Math.min(X,M)-4,Y=f<78,_=Y&&{Revenue:"Rev","−Payout":"Pay","−Ads":"Ads","−Actual Cost":"Cost",Profit:"Profit"}[l.label]||l.label;if(k+=w("text",{x:B+v/2,y:it,"text-anchor":"middle",class:"vlab"},i(Kt(l.display))),k+=w("text",{x:B+v/2,y:n-(Y?14:22),"text-anchor":"middle",class:"hlab"},i(_)),Y||(k+=w("text",{x:B+v/2,y:n-8,"text-anchor":"middle",class:"slab"},i(l.sub||""))),A<s.length-1&&l.kind!=="total"){const qt=o.l+f*(A+1)+(f-v)/2,ft=p(l.y1);I+=w("line",{x1:B+v,x2:qt,y1:ft,y2:ft,class:"link"})}}),t.innerHTML=`<svg viewBox="0 0 ${a} ${n}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Waterfall P and L">${P}<line x1="${o.l}" x2="${a-o.r}" y1="${M}" y2="${M}" class="axis"/>${I}${k}</svg>`}function _t(t,e,a){const n=Math.max(300,t.clientWidth||420),o=Math.max(150,t.clientHeight||210),s={l:36,r:32,t:18,b:28},r=n-s.l-s.r,u=o-s.t-s.b,d=Math.max(1,...e.map(l=>Math.max(l.revenue,l.deductions))),b=e.map(l=>a==="payout"?l.payoutRatio:l.margin).filter(l=>l!=null&&Number.isFinite(l)),T=Math.max(.6,...b,.1),x=l=>s.t+(1-l/d)*u,p=l=>s.t+(1-Math.max(0,l)/T)*u,f=r/Math.max(e.length,1),v=Math.min(14,f*.28);let M="";for(let l=0;l<=3;l+=1){const A=s.t+u*(l/3);M+=w("line",{x1:s.l,x2:n-s.r,y1:A,y2:A,class:"grid"})}let E="";const P=[];e.forEach((l,A)=>{const B=s.l+f*A+f/2,X=u*(l.revenue/d),ct=u*(l.deductions/d),it=B-v-1,Y=B+1;E+=w("rect",{x:it,y:x(l.revenue),width:v,height:Math.max(0,X),rx:2,fill:"#1E3A6E",class:"bar","data-act":"bar","data-mk":l.mk,"data-side":"revenue",tabindex:"0",role:"button"}),E+=w("rect",{x:Y,y:x(l.deductions),width:v,height:Math.max(0,ct),rx:2,fill:"#E15B5B",class:"bar","data-act":"bar","data-mk":l.mk,"data-side":"deductions",tabindex:"0",role:"button"});const _=a==="payout"?l.payoutRatio:l.margin;_!=null&&l.ratioKnown&&P.push({x:B,y:p(_),label:H(_,1)}),E+=w("text",{x:B,y:o-8,"text-anchor":"middle",class:"hlab"},i(N(l.mk)))});let k="";if(P.length){k+=w("polyline",{points:P.map(l=>l.x+","+l.y).join(" "),class:"trend"});for(const l of P){k+=w("circle",{cx:l.x,cy:l.y,r:3.2,class:"dot"});const A=l.y<s.t+18?l.y+12:l.y-8;k+=w("text",{x:l.x,y:A,"text-anchor":"middle",class:"plab halo"},i(l.label)),k+=w("text",{x:l.x,y:A,"text-anchor":"middle",class:"plab"},i(l.label))}}const I=w("text",{x:n-4,y:s.t+8,"text-anchor":"end",class:"slab"},"60%".replace("60",String(Math.round(T*100))));t.innerHTML=`<svg viewBox="0 0 ${n} ${o}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Revenue versus payout and cost">${M}${E}${k}${I}</svg>`}function Vt(t,e,a){const n=Math.max(120,Math.min(t.clientWidth||180,t.clientHeight||180)),o=n*.36,s=n/2,r=Math.max(14,n*.11),u=e.reduce((x,p)=>x+p.value,0)||1;let d=-Math.PI/2;const b=e.map(x=>{const p=x.value/u*Math.PI*2,f=d;d+=p;const v=p>Math.PI?1:0,M=s+o*Math.cos(f),E=s+o*Math.sin(f),P=s+o*Math.cos(f+p),k=s+o*Math.sin(f+p),I=`M ${M} ${E} A ${o} ${o} 0 ${v} 1 ${P} ${k}`;return{...x,d:I}}),T=b.map(x=>w("path",{d:x.d,stroke:x.color,"stroke-width":r,fill:"none","stroke-linecap":"butt",class:"slice","data-act":"slice","data-key":x.key,tabindex:"0",role:"button"})).join("");return t.innerHTML=`<svg viewBox="0 0 ${n} ${n}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${i(a.caption)}">
    <circle cx="${s}" cy="${s}" r="${o}" fill="none" stroke="#EEF2F7" stroke-width="${r}"/>
    ${T}
    <text x="${s}" y="${s-2}" text-anchor="middle" class="donut-val">${i(a.value)}</text>
    <text x="${s}" y="${s+14}" text-anchor="middle" class="donut-cap">${i(a.caption)}</text>
  </svg>`,b}function zt(t,e){return t.map(a=>{const n=e?Math.round(a.value/e*100):0;return`<li><button type="button" data-act="slice" data-key="${i(a.key)}"><i style="background:${a.color}"></i><span>${i(a.label)}</span><b>${n}%</b></button></li>`}).join("")}function yt(t){const e=t.revenue,a=n=>e?H(n/e,1)+" rev":"";return[{key:"revenue",pick:"revenue",label:"Revenue",value:t.revenue,display:t.revenue,color:"#1E3A6E",kind:"up",sub:""},{key:"payout",pick:"payout",label:"−Payout",value:-t.payout,display:-t.payout,color:"#E15B5B",kind:"down",sub:a(t.payout)},{key:"ads",pick:"ads",label:"−Ads",value:-t.ads,display:-t.ads,color:"#F0A05A",kind:"down",sub:a(t.ads)},{key:"cost",pick:"cost",label:"−Actual Cost",value:-t.cost,display:-t.cost,color:"#7A3048",kind:"down",sub:a(t.cost)},{key:"profit",pick:"profit",label:"Profit",value:t.profit,display:t.profit,color:t.profit>=0?"#2F9E62":"#C43232",kind:"total",sub:t.margin==null?"":"margin "+H(t.margin,1)}]}let g=null;function U(){return document.getElementById("drawer")}function Xt(){const t=U();return!!t&&!t.hidden}function W(){const t=U(),e=document.getElementById("overlay");t&&(t.hidden=!0),e&&(e.hidden=!0),g=null}function Jt(){var t,e,a,n;return{office:((t=document.getElementById("drawer-office"))==null?void 0:t.value)||"all",category:((e=document.getElementById("drawer-category"))==null?void 0:e.value)||"all",min:((a=document.getElementById("drawer-min"))==null?void 0:a.value)||"",q:(((n=document.getElementById("drawer-search"))==null?void 0:n.value)||"").trim().toLowerCase()}}function Zt(t){return[t.date,t.mk,t.office,t.cat,t.kind,t.country,t.desc,t.notes,t.label].filter(Boolean).join(" ").toLowerCase()}function C(t){return Number.isFinite(t.usd)?t.usd:0}function te(){const t=Jt(),e=t.min===""?null:Number(t.min);return(g.rows||[]).filter(a=>!(t.office!=="all"&&a.office!==t.office||t.category!=="all"&&a.cat!==t.category||e!=null&&Number.isFinite(e)&&Math.abs(C(a))<e||t.q&&!Zt(a).includes(t.q)))}function ee(t){const e=g.sortKey,a=g.sortDir==="asc"?1:-1;return t.slice().sort((n,o)=>{const s=e==="usd"?C(n):String(n.date||n.mk||n.country||""),r=e==="usd"?C(o):String(o.date||o.mk||o.country||"");return s<r?-1*a:s>r?1*a:0})}function ne(t){const e=`<tr>
    <th><button type="button" data-sort="date">Ngày ${g.sortKey==="date"?g.sortDir==="asc"?"↑":"↓":""}</button></th>
    <th>VP</th><th>Hạng mục</th><th>Mô tả</th>
    <th class="num"><button type="button" data-sort="usd">USD ${g.sortKey==="usd"?g.sortDir==="asc"?"↑":"↓":""}</button></th>
    <th class="num">Số gốc</th></tr>`,a=t.map(n=>{const o=[n.desc,n.notes].filter(Boolean).join(" · "),s=(n.amt<0?"−":"")+Bt(Math.abs(n.amt),2)+" "+(n.cur||"");return`<tr>
      <td>${i(n.date||n.mk)}</td>
      <td>${i(nt(n.office))}</td>
      <td>${i(n.cat||"")}</td>
      <td class="desc" title="${i(o)}">${i(o)}</td>
      <td class="num ${C(n)<0?"neg":"pos"}">${m(C(n),2)}</td>
      <td class="num">${i(s)}</td>
    </tr>`}).join("");return{head:e,body:a,cols:6}}function ae(t){const e=`<tr><th>Tháng</th><th>Quốc gia</th><th>Chi tiết</th><th class="num"><button type="button" data-sort="usd">USD ${g.sortKey==="usd"?g.sortDir==="asc"?"↑":"↓":""}</button></th><th class="num">%</th></tr>`,a=t.reduce((o,s)=>o+Math.abs(C(s)),0)||1,n=t.map(o=>`<tr>
    <td>${i(o.mk||"—")}</td>
    <td>${i(o.country||o.label||"")}</td>
    <td class="desc">${i(o.detail||o.kind||"")}</td>
    <td class="num">${m(C(o),2)}</td>
    <td class="num">${(Math.abs(C(o))/a*100).toFixed(1)}%</td>
  </tr>`).join("");return{head:e,body:n,cols:5}}function se(t){const e='<tr><th>Dòng</th><th class="num">USD</th><th>Ghi chú</th></tr>',a=t.map(n=>`<tr><td>${i(n.label)}</td><td class="num ${C(n)<0?"neg":""}">${n.blank?"—":m(C(n),2)}</td><td class="desc">${i(n.detail||"")}</td></tr>`).join("");return{head:e,body:a,cols:3}}function oe(t){var o;const e=new Map;for(const s of t){const r=s.cat||s.country||s.label||"—",u=e.get(r)||{key:r,value:0};u.value+=Math.abs(C(s)),e.set(r,u)}const a=[...e.values()].sort((s,r)=>r.value-s.value).slice(0,8),n=((o=a[0])==null?void 0:o.value)||1;return a.length?a.map(s=>`<div class="hbar"><span>${i(s.key)}</span><i><b style="width:${Math.max(2,s.value/n*100)}%"></b></i><em>${m(s.value,2)}</em><small>${(s.value/(a.reduce((r,u)=>r+u.value,0)||1)*100).toFixed(0)}%</small></div>`).join(""):""}function J(){if(!g)return;const t=g.mode==="bridge"?g.rows||[]:ee(te()),e=g.mode==="expenses"?ne(t):g.mode==="bridge"?se(t):ae(t),a=t.reduce((d,b)=>d+(g.mode==="expenses"?-Math.min(0,C(b)):C(b)),0),n=t.find(d=>d.label==="Operation profit"),o=g.mode==="bridge"?n!=null&&n.blank?null:C(n||{usd:0}):a,s=g.baseTotal?Math.abs(a)/Math.abs(g.baseTotal)*100:100;document.getElementById("drawer-bars").innerHTML=g.mode==="bridge"?"":oe(t),document.getElementById("drawer-stats").innerHTML=`
    <div><span>${i(g.totalLabel||"Tổng")}</span><b>${m(o,2)}</b></div>
    <div><span>Số dòng</span><b>${t.length.toLocaleString("en-US")}</b><small>${t.length}/${(g.rows||[]).length} trong lát cắt</small></div>
    <div><span>${i(g.pctLabel||"% của kỳ")}</span><b>${s.toFixed(1)}%</b><small>gốc ${m(g.baseTotal||0,0)}</small></div>`;const r=document.getElementById("drawer-table");r.innerHTML=t.length?`<thead>${e.head}</thead><tbody>${e.body}</tbody>`:'<tbody><tr><td class="empty">Không có dòng nào khớp bộ lọc.</td></tr></tbody>';const u=document.getElementById("drawer-csv");u&&(u.textContent=`Xuất CSV (${t.length} dòng)`),g.viewRows=t}function ce(t){if(g.mode==="expenses"){const n=["date","office","category","description","notes","usd","currency","native_amount"],o=t.map(s=>[s.date||s.mk,s.office,s.cat,s.desc,s.notes,C(s).toFixed(2),s.cur,s.amt].map(gt).join(","));return n.join(",")+`
`+o.join(`
`)}const e=["month","country","detail","usd"],a=t.map(n=>[n.mk,n.country||n.label,n.detail||n.kind||n.desc||"",n.blank?"":C(n).toFixed(2)].map(gt).join(","));return e.join(",")+`
`+a.join(`
`)}function G(t){g={sortKey:t.mode==="expenses"?"date":"usd",sortDir:"desc",sign:t.mode==="expenses"?-1:1,...t};const e=[...new Set((t.rows||[]).map(o=>o.office).filter(Boolean))],a=[...new Set((t.rows||[]).map(o=>o.cat).filter(Boolean))].sort(),n=t.mode==="expenses";U().innerHTML=`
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
      <label>Văn phòng<select id="drawer-office" ${n?"":"disabled"}><option value="all">Tất cả</option>${e.map(o=>`<option value="${i(o)}" ${t.office===o?"selected":""}>${i(nt(o))}</option>`).join("")}</select></label>
      <label>Hạng mục<select id="drawer-category" ${n?"":"disabled"}><option value="all">Tất cả</option>${a.map(o=>`<option value="${i(o)}" ${t.category===o?"selected":""}>${i(o)}</option>`).join("")}</select></label>
      <label>Từ (USD)<input id="drawer-min" inputmode="decimal" placeholder="min" value="${i(t.min||"")}"></label>
      <label class="grow">Tìm<input id="drawer-search" placeholder="mô tả, ghi chú, ngày…" value="${i(t.q||"")}"></label>
      <button type="button" id="drawer-reset">Xoá lọc</button>
    </div>
    <p class="dhint">Bấm cột Ngày / USD để sắp xếp · mô tả đầy đủ hiện khi rê chuột</p>
    <div class="dscroll"><table id="drawer-table"></table></div>
    <footer class="dfoot"><button type="button" id="drawer-csv" class="primary">Xuất CSV</button></footer>`,U().hidden=!1,document.getElementById("overlay").hidden=!1,J(),document.getElementById("drawer-close").focus()}function ie(){U().addEventListener("click",t=>{const e=t.target.closest("[data-sort]");if(e&&g){const a=e.dataset.sort;g.sortDir=g.sortKey===a&&g.sortDir==="desc"?"asc":"desc",g.sortKey=a,J();return}if(t.target.id==="drawer-close"&&W(),t.target.id==="drawer-reset"&&(document.getElementById("drawer-office").value="all",document.getElementById("drawer-category").value="all",document.getElementById("drawer-min").value="",document.getElementById("drawer-search").value="",J()),t.target.id==="drawer-csv"&&g){const a="\uFEFF"+ce(g.viewRows||[]);Nt(g.filename||"wmt-drilldown.csv",a,"text/csv;charset=utf-8")}}),U().addEventListener("input",()=>J()),document.getElementById("overlay").addEventListener("click",W),document.addEventListener("keydown",t=>{t.key==="Escape"&&Xt()&&W()})}const lt=["#1E3A6E","#F0A05A","#6B4C9A","#2F9E62","#C4475A","#E3B341","#8AA0B8"],$t=[{id:"group",label:"Tổng Group"},{id:"mena",label:"WMT MENA"},{id:"pkng",label:"PK/NG/ET"},{id:"wg",label:"WeGolden"}],kt=[{id:"all",label:"Tất cả",slug:"all"},{id:"Dubai",label:"Dubai",slug:"dubai"},{id:"WMT Alexandria",label:"Alexandria",slug:"alex"},{id:"WeGolden Egypt",label:"WG Egypt",slug:"wge"},{id:"WeGolden Iran",label:"WG Iran",slug:"wgi"}];let h=null,dt=[],c={product:"mena",office:"all",range:"all",tab:"overview",donut:"country",line:"margin"},Z=[];const O=()=>document.getElementById("screen");function tt(){const t=location.pathname.split("/").filter(Boolean),e=(t.at(-1)||"").toLowerCase();return e==="index.html"?(t.at(-2)||"").toLowerCase():e}function le(t){return t==="all"||t==="ytd"||t==="3m"||t==="6m"||at(h).includes(t)}function xt(){const t=tt(),e=location.hash.replace(/^#/,"").split("/").filter(Boolean),a=["overview","markets","funding"].includes(e[0])?e[0]:"overview",n=le(e[1])?e[1]:ut(h);let o=t==="wg"?"wg":"mena";return t!=="wg"&&["group","pkng","mena"].includes(e[2])&&(o=e[2]),{tab:a,range:n,product:o,office:"all"}}function de(){return c.product==="wg"?"/wg/":tt()==="wg"||tt()==="wmt"?"/wmt/":"/"}function re(){const t=c.product!=="wg"&&c.product!=="mena"?"/"+c.product:"",e="#"+c.tab+"/"+c.range+t,a=de();((location.pathname.endsWith("/")||location.pathname.endsWith(".html")?location.pathname.replace(/index\.html$/,""):location.pathname+"/")!==a||location.hash!==e)&&history.replaceState(null,"",a+e)}function $(){return Qt(h,c.range)}function st(){const t=L[c.product]||[];return c.office==="all"||!t.includes(c.office)?null:[c.office]}function V(){return st()||(L[c.product]||[]).slice()}function z(t=c.product,e=$(),a=st()){return j(h,t,e,t===c.product?a:null)}function ot(t){return t.provisional&&t.months.length===1&&t.openMonths.includes(t.months[0])}function F(t,e){return t.scope==="wg"&&e==="revenue"?"n/a":t.scope==="wg"&&(e==="payout"||e==="ads")||e==="cost"&&!(L[t.scope]||[]).length||ot(t)&&(e==="ads"||e==="cost"||e==="profit")?"—":m(t[e],0)}function Q(t,e){return F(t,e)==="—"||F(t,e)==="n/a"}function Mt(t){return(R[t]||"WMT")+" · CEO Executive Cockpit"}function ue(){return[...h.expenseMonths.slice(-3).reverse().map(e=>({id:e,label:N(e)})),{id:"3m",label:"3T"},{id:"6m",label:"6T"},{id:"ytd",label:"YTD"},{id:"all",label:"All"}]}function S(){c.tab==="overview"&&ve(),re(),document.title=Mt(c.product);const t=h.rates.AED,e=h.expenses.length,a=h.expenseMonths.length?N(h.expenseMonths[0])+"–"+N(h.expenseMonths.at(-1)):"";O().innerHTML=`
    <header class="top">
      <div class="brand">
        <div class="logo" aria-hidden="true">W</div>
        <div>
          <h1>${i(Mt(c.product))}</h1>
          <p>As of ${i(h.asof||"—")} · USD (AED ÷ ${i(t)}) · ${e.toLocaleString("en-US")} giao dịch ${i(a)}</p>
        </div>
      </div>
      <div class="top-actions">
        <nav class="tabs" aria-label="Bề mặt CEO">
          <button type="button" id="tab-overview" data-act="tab" data-tab="overview" aria-pressed="${c.tab==="overview"}">CEO Overview</button>
          <button type="button" id="tab-markets" data-act="tab" data-tab="markets" aria-pressed="${c.tab==="markets"}">Markets &amp; P&amp;L</button>
          <button type="button" id="tab-funding" data-act="tab" data-tab="funding" aria-pressed="${c.tab==="funding"}">HQ Funding</button>
        </nav>
        <div class="top-tools">
          <button type="button" class="clear" id="slicer-clear" data-act="clear">Clear all slicers</button>
          <details class="hub">
            <summary>Hub</summary>
            <div>
              <button type="button" data-act="tab" data-tab="overview">CEO Overview</button>
              <button type="button" data-act="tab" data-tab="markets">Markets &amp; P&amp;L</button>
              <button type="button" data-act="tab" data-tab="funding">HQ Funding</button>
            </div>
          </details>
        </div>
      </div>
    </header>
    <div class="body">
      <aside class="rail" id="rail">${he()}</aside>
      <main class="main ${c.tab==="overview"?"":"scroll"}" id="main">${pe()}</main>
    </div>`,c.tab==="overview"&&ke()}function he(){const t=[...at(h)].reverse().map(u=>`<option value="${u}" ${c.range===u?"selected":""}>${i(y(u))}</option>`).join(""),e=["3m","6m","ytd","all"].map(u=>{const d={"3m":"3 tháng","6m":"6 tháng",ytd:"YTD 2026",all:"All"}[u];return`<option value="${u}" ${c.range===u?"selected":""}>${d}</option>`}).join(""),a=new Set(L[c.product]||[]),n=c.product==="pkng"?'<p class="note">PK/NG/ET không có văn phòng. Chi phí văn phòng = 0. Revenue, payout và ads theo quốc gia.</p>':kt.filter(u=>u.id==="all"||a.has(u.id)).map(u=>{const d=u.id==="all"&&c.office==="all"||c.office===u.id;return`<button type="button" id="office-${u.slug}" data-act="office" data-office="${i(u.id)}" aria-pressed="${d}">${i(u.label)}</button>`}).join(""),o=c.range==="3m"?"3T":c.range==="6m"?"6T":c.range==="ytd"?"YTD":c.range==="all"?"All":y(c.range),s=($t.find(u=>u.id===c.product)||{}).label||c.product,r=c.office==="all"?"Tất cả":(kt.find(u=>u.id===c.office)||{}).label||c.office;return`
    <details class="fold">
      <summary>
        <span class="fold-title">Bộ lọc</span>
        <span class="sum-pills">
          <b>${i(o)}</b>
          <b>${i(s)}</b>
          <b>${i(r)}</b>
        </span>
      </summary>
      <div class="rail-body">
        <h2>Tháng / kỳ</h2>
        <select id="period" aria-label="Kỳ">
          <optgroup label="Kỳ">${e}</optgroup>
          <optgroup label="Tháng">${t}</optgroup>
        </select>
        <div class="chips">${ue().map(u=>`<button type="button" data-act="range" data-range="${u.id}" aria-pressed="${c.range===u.id}">${i(u.label)}</button>`).join("")}</div>
        <h2>Sản phẩm</h2>
        <div class="stack">${$t.map(u=>`<button type="button" id="product-${u.id}" data-act="product" data-product="${u.id}" aria-pressed="${c.product===u.id}">${i(u.label)}</button>`).join("")}</div>
        <h2>Thị trường / văn phòng</h2>
        <div class="chips">${n}</div>
        <button type="button" class="rail-clear" data-act="clear">× Clear all slicers</button>
        <p class="note">Slicer chỉ lọc cockpit. Sổ kế toán HQ nằm ở cổng riêng, không trộn vào view này.</p>
      </div>
    </details>`}function pe(){if(dt.length){const t=dt.map(e=>e.file).join(", ");return`<div class="banner">Chưa cập nhật — ${i(t)} lỗi · Not updated. Các số bên dưới bỏ qua file lỗi, không thay bằng số giả.</div>`+wt()}return wt()}function wt(){return c.tab==="markets"?xe():c.tab==="funding"?we():fe()}function me(t){const e=Dt(h,c.range);return e.length?j(h,t.scope,e,t.scope===c.product?st():null):null}function fe(){const t=z(),e=me(t),a=d=>!e||Q(t,d)||Q(e,d)?"":Lt(d,t[d],e[d]),n=V(),o=t.scope==="wg"||(L[t.scope]||[]).length?et(n):"không có văn phòng",s=Q(t,"profit")?"chưa chốt":"Margin "+(t.margin==null?"—":H(t.margin,1))+(t.provisional?" · chưa khóa":""),r=[["revenue","Revenue",F(t,"revenue"),R[t.scope],a("revenue")],["payout","Payout (% Rev)",F(t,"payout"),t.payoutRatio==null||t.scope==="wg"?"—":H(t.payoutRatio,1)+" Revenue",a("payout")],["ads","Ads (% Rev)",F(t,"ads"),t.adsRatio==null||t.scope==="wg"?t.scope==="wg"?"—":"chưa lên":H(t.adsRatio,1)+" Revenue",a("ads")],["cost","Actual Cost",F(t,"cost"),o,a("cost")],["profit","Operation Profit",F(t,"profit"),s,a("profit")]],u=st()?`<p class="foot">Doanh thu, payout và ads không tách theo văn phòng. Actual cost và profit đang dùng chi phí ${i(nt(c.office))}.</p>`:"";return`<div class="ov">
    <section class="kpis">${r.map(([d,b,T,x,p])=>`<button type="button" class="kpi" id="kpi-${d}" data-act="kpi" data-kpi="${d}">
      <span class="lbl">${i(b)}</span>
      <span class="row"><span class="val ${d==="profit"&&t.profit<0?"bad":""}">${i(T)}</span>${p}</span>
      <span class="sub">${i(x)}</span>
    </button>`).join("")}</section>
    <section class="charts">
      <article class="card">
        <header><h3>Waterfall P&amp;L · ${i(D(t.months))}</h3><span class="pill">${i(R[t.scope])}</span></header>
        <div class="plot" id="plot-fall"></div>
        ${u}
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
        ${ge()}
        ${be()}
      </article>
      <article class="card alerts" id="alerts">
        <header><h3>${Z.length} cảnh báo CFO</h3><span class="pill">as of ${i(h.asof||"")}</span></header>
        ${Z.map((d,b)=>`<button type="button" class="alert" data-act="alert" data-i="${b}"><em>${b+1}</em><span><b>${i(d.title)}</b><small>${i(d.body)}</small></span></button>`).join("")||'<p class="foot">Không có cảnh báo cho kỳ này.</p>'}
      </article>
    </section>
  </div>`}function ge(){const t=["mena","pkng","wg","group"].map(e=>{const a=j(h,e,$()),n=Dt(h,c.range),o=n.length?j(h,e,n):null,s=o&&!Q(a,"profit")&&!Q(o,"profit")?Lt("profit",a.profit,o.profit):"",r=Q(a,"profit")||a.margin==null?"—":H(a.margin,1);return`<tr data-act="pnl" data-scope="${e}" aria-pressed="${c.product===e}">
      <td><button type="button" class="linkish" data-act="pnl" data-scope="${e}">${i(R[e])}</button></td>
      <td class="num">${i(F(a,"revenue"))}</td>
      <td class="num">${i(F(a,"payout"))}</td>
      <td class="num">${i(F(a,"ads"))}</td>
      <td class="num">${i(F(a,"cost"))}</td>
      <td class="num ${a.profit<0?"bad":"good"}">${i(F(a,"profit"))}</td>
      <td class="num">${i(r)}</td>
      <td>${s}</td>
    </tr>`}).join("");return`<header><h3>P&amp;L theo thị trường · ${i(D($()))}</h3><span class="pill">bấm dòng để mở</span></header>
    <div class="table-scroll"><table class="grid" id="pnl-table">
      <thead><tr><th>Market</th><th class="num">Revenue</th><th class="num">Payout</th><th class="num">Ads</th><th class="num">Actual Cost</th><th class="num">Profit</th><th class="num">Margin</th><th>MoM</th></tr></thead>
      <tbody>${t}</tbody>
    </table></div>`}function jt(){if(/^\d{4}-\d{2}$/.test(c.range))return c.range;const e=$().at(-1);return h.expenseMonths.filter(n=>n<=e).at(-1)||e}function be(){const t=jt(),e=V(),n=h.expenseMonths.includes(t)?vt(h,e,t):null,o=L.group,s=vt(h,o,h.expenseMonths.at(-1));if(!n){const d=St(h,e).at(-1);return`<div id="hq-strip" class="strip">
      <div class="k"><span>Quỹ ứng HQ</span><small>${i(y(t))} chưa chốt</small></div>
      <div><span>Tồn đầu kỳ</span><b>${d?m(d.fundClose,0):"—"}</b></div>
      <div><span>HQ chuyển vào</span><b>—</b></div>
      <div><span>Chi thực tế</span><b>—</b></div>
      <div class="warn"><span>Dư cấn sang</span><b>chưa chốt</b></div>
    </div>
    <p class="foot">Chưa có file chi phí ${i(y(t))}. Tồn là dư quỹ tháng khóa gần nhất, không phải số đã chốt của tháng đang mở.${Ct(s)}</p>`}const r=Math.round(n.openingFund)+Math.round(n.hqIn)-Math.round(n.cost)===Math.round(n.fundClose)?0:2,u=Math.abs(n.otherIn)>=.5?` Thu khác ${m(n.otherIn,2)} không cộng vào quỹ ứng.`:"";return`<div id="hq-strip" class="strip">
    <div class="k"><span>Quỹ ứng HQ</span><small>${i(y(t))}</small></div>
    <div><span>Tồn đầu kỳ</span><b title="${n.openingFund.toFixed(2)}">${m(n.openingFund,r)}</b></div>
    <div><span>HQ chuyển vào</span><b title="${n.hqIn.toFixed(2)}">${m(n.hqIn,r)}</b></div>
    <div><span>Chi thực tế</span><b title="${n.cost.toFixed(2)}">${m(n.cost,r)}</b></div>
    <div class="${n.fundClose<0?"warn":""}"><span>Dư − cấn tháng sau</span><b title="${n.fundClose.toFixed(2)}">${m(n.fundClose,r)}</b></div>
  </div>
  <p class="foot">Dư = tồn đầu kỳ + HQ chuyển vào − chi thực tế. Chuyển nội bộ loại khỏi cả hai vế.${u} ${Ct(s)} Văn phòng: ${i(et(e))}.</p>`}function Ct(t){return!t||c.product==="group"?"":` Quỹ hợp nhất Tổng Group cuối ${y(t.mk)}: ${m(t.fundClose,2)} (đã trừ chi WeGolden).`}function et(t){return t.length?t.map(nt).join(" + "):"không có"}function ve(){const t=[],e=/^\d{4}-\d{2}$/.test(c.range)&&h.expenseMonths.includes(c.range)?c.range:ut(h),a=V(),n=Ft(h,a,[e]),o=pt(h,a,[e]).filter(p=>!mt(p)&&p.usd<0),s=o.filter(p=>{const f=n.find(v=>v.category===p.cat);return f&&-p.usd>=5e3&&-p.usd/f.cost>=.5}).sort((p,f)=>p.usd-f.usd),r=s.find(p=>p.cat==="Other")||s[0];if(r){const p=n.find(v=>v.category===r.cat),f=(r.date||"").length>=10?r.date.slice(8,10)+"/"+r.date.slice(5,7):N(e);t.push({kind:"line",title:`Khoản ${r.cat} ${m(r.usd,2)} ngày ${f} — ${bt(r)}.`,body:`${Bt(Math.abs(r.amt),2)} ${r.cur} · ${Math.round(-r.usd/p.cost*100)}% chi "${r.cat}" ${y(e)} (${m(p.cost,0)}).`,category:r.cat,q:bt(r).slice(0,48),mk:e})}else if(n[0]){const p=n.reduce((f,v)=>f+v.cost,0)||1;t.push({kind:"cat",title:`${n[0].category} chiếm ${H(n[0].cost/p,1)} chi phí ${y(e)}.`,body:`${m(n[0].cost,0)} · ${n[0].n} giao dịch.`,category:n[0].category,mk:e})}const u=h.expenseMonths.at(-1),b=Object.keys(h.marketing.total||{}).sort().at(-1),T=h.revenue.reduce((p,f)=>f.mk>p?f.mk:p,""),x=[u,b].filter(Boolean).sort()[0];if(T&&x&&T>x){const p=at(h).find(f=>f>x);t.push({kind:"gap",title:`Ads ${y(p)} chưa lên & chi phí ${y(p)} chưa chốt.`,body:`marketing.json đến ${y(b)}; chi phí đến ${y(u)} — chưa sinh được Profit ${y(p)}.`,mk:p})}if(c.product!=="wg"){const f=Ut(h,e).map(M=>{const E=j(h,c.product,[M]);return{mk:M,ratio:E.adsRatio}}).filter(M=>M.ratio!=null),v=f.find(M=>M.mk===e);if(v&&f.length>=3){const M=f.reduce((k,I)=>I.ratio>k.ratio?I:k),E=f.reduce((k,I)=>I.ratio<k.ratio?I:k),P=f.filter(k=>k.mk<v.mk).at(-1);(v.mk===M.mk||v.mk===E.mk)&&t.push({kind:"ads",title:`Ads/Rev ${y(v.mk)} = ${H(v.ratio,1)} — ${v.mk===M.mk?"cao nhất":"thấp nhất"} 6 tháng.`,body:`${R[c.product]}${P?" · "+N(P.mk)+" "+H(P.ratio,1):""} · thấp nhất ${N(E.mk)} ${H(E.ratio,1)}.`,mk:v.mk})}}if(t.length<3){const p=o.filter(f=>It(f)==="clarify");p.length&&t.push({kind:"clarify",title:`${p.length} dòng cần làm rõ trong ${y(e)}.`,body:"UNRECONCILED, IDENTIFY hoặc loại Review. Không tự đánh dấu đã khớp.",mk:e})}Z=t.slice(0,3)}function ye(){const t=/^\d{4}-\d{2}$/.test(c.range)?c.range:$().at(-1);return at(h).filter(a=>a<=t).slice(-6).map(a=>{const n=z(c.product,[a]),o=ot(n)||n.openMonths.includes(a);return{mk:a,revenue:n.revenue,deductions:n.payout+n.ads+n.cost,margin:n.margin,payoutRatio:n.payoutRatio,ratioKnown:!o&&n.revenue>0}})}function $e(){if(c.donut==="category"){const e=Ft(h,V(),$());return Tt(e,"category","cost","Chi phí")}const t=c.product==="wg"?[]:ht(h,c.product,$());return Tt(t,"country","revenue","Revenue")}function Tt(t,e,a,n){const o=t.slice(0,6),s=t.slice(6),r=o.map((d,b)=>({key:d[e],label:d[e],value:d[a],color:lt[b%lt.length]}));s.length&&r.push({key:"__other",label:"Khác ("+s.length+")",value:s.reduce((d,b)=>d+b[a],0),color:lt[6]});const u=r.reduce((d,b)=>d+b.value,0);return{slices:r,total:u,caption:n,center:u?m(u,0).replace("$","$"):"—"}}function ke(){const t=z(),e=document.getElementById("plot-fall");if(e){const s=ot(t)?yt(t).filter(r=>r.key==="revenue"||r.key==="payout"):yt(t);Yt(e,s)}const a=document.getElementById("plot-combo");a&&_t(a,ye(),c.line);const n=document.getElementById("plot-donut"),o=document.getElementById("legend-donut");if(n&&o){const s=$e(),r=s.total?Math.abs(s.total)>=1e3?"$"+(s.total/1e3).toFixed(1)+"K":m(s.total,0):"—";Vt(n,s.slices,{value:r,caption:s.caption}),o.innerHTML=s.slices.length?zt(s.slices,s.total):'<li class="foot">Chưa có số cho lát này.</li>'}}function xe(){const t=z(),e=t.byMonth.map(s=>`<tr>
    <td>${i(y(s.mk))}</td>
    <td class="num">${s.revenue?m(s.revenue,0):t.scope==="wg"?"n/a":m(0,0)}</td>
    <td class="num">${t.scope==="wg"?"—":m(s.payout,0)}</td>
    <td class="num">${!s.adsKnown||t.scope==="wg"?"—":m(s.ads,0)}</td>
    <td class="num">${s.costKnown?m(s.cost,0):"—"}</td>
    <td class="num ${s.profit<0?"bad":"good"}">${s.costKnown&&s.adsKnown?m(s.profit,0):"—"}</td>
    <td class="num">${s.costKnown&&s.adsKnown&&s.margin!=null?H(s.margin,1):"—"}</td>
  </tr>`).join(""),n=Me().map(s=>`<tr>
    <td>${i(s.country)}</td>
    <td class="num">${m(s.revenue,0)}</td>
    <td class="num">${m(s.payout,0)}</td>
    <td class="num">${m(s.ads,0)}</td>
    <td class="num">${s.revenue?H(s.payout/s.revenue,1):"—"}</td>
  </tr>`).join("");return`${t.provisional?`<div class="banner">Kỳ này gồm tháng chưa chốt (${i(t.openMonths.map(y).join(", "))}). Profit những tháng đó không khóa.</div>`:""}<div class="page">
    <article class="card">
      <header><h3>Monthly P&amp;L · ${i(R[t.scope])} · ${i(D($()))}</h3></header>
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
  </div>`}function Me(){if(c.product==="wg")return[];const t=ht(h,c.product,$()),e=new Map(Ht(h,c.product,$()).map(o=>[o.country,o])),a=new Map(Rt(h,c.product,$()).map(o=>[o.country,o.ads]));return[...new Set([...t.map(o=>o.country),...e.keys(),...a.keys()])].map(o=>{var s,r;return{country:o,revenue:((s=t.find(u=>u.country===o))==null?void 0:s.revenue)||0,payout:((r=e.get(o))==null?void 0:r.payout)||0,ads:a.get(o)||0}}).sort((o,s)=>s.revenue-o.revenue||s.payout-o.payout)}function we(){const t=c.product==="pkng"?L.mena:V(),e=St(h,t),a=jt(),n=e.find(d=>d.mk===a),o=e.map(d=>`<tr aria-pressed="${d.mk===a}">
    <td>${i(y(d.mk))}</td>
    <td class="num">${m(d.openingFund,2)}</td>
    <td class="num">${m(d.hqIn,2)}</td>
    <td class="num">${m(d.otherIn,2)}</td>
    <td class="num">${m(d.cost,2)}</td>
    <td class="num ${d.fundClose<0?"bad":""}">${m(d.fundClose,2)}</td>
    <td class="num">${m(d.cashClose,2)}</td>
  </tr>`).join(""),s=pt(h,t,[a].filter(d=>h.expenseMonths.includes(d))),r=new Map;for(const d of s){if(mt(d)||d.usd>=0)continue;const b=Gt(d),T=r.get(b)||{channel:b,cost:0,n:0};T.cost+=-d.usd,T.n+=1,r.set(b,T)}const u=[...r.values()].sort((d,b)=>b.cost-d.cost).map(d=>`<tr><td>${i(d.channel)}</td><td class="num">${d.n}</td><td class="num">${m(d.cost,2)}</td></tr>`).join("");return`<div class="page">
    <article class="card">
      <header><h3>HQ Funding roll-forward · ${i(R[c.product])}</h3></header>
      <p class="foot">Quỹ ứng đóng = tồn + tiền type “HQ Funding” − chi thực tế. Tiền mặt đóng = tồn tiền mặt + mọi money in − chi thực tế. Cả hai bỏ chuyển nội bộ. Thu khác (hoàn, income) chỉ nằm ở cột tiền mặt.</p>
      ${n?`<p>Tháng ${i(y(a))}: tồn ${m(n.openingFund,2)} + HQ ${m(n.hqIn,2)} − chi ${m(n.cost,2)} = <b>${m(n.fundClose,2)}</b>. Tiền mặt ${m(n.cashClose,2)}.</p>`:"<p>Tháng đang chọn chưa có file chi phí.</p>"}
      <div class="table-scroll"><table class="grid"><thead><tr><th>Tháng</th><th class="num">Tồn quỹ</th><th class="num">HQ vào</th><th class="num">Thu khác</th><th class="num">Chi thực tế</th><th class="num">Dư quỹ</th><th class="num">Tiền mặt</th></tr></thead><tbody>${o}</tbody></table></div>
      <p class="foot">Đối soát statement, proof và trạng thái kiểm toán không nằm ở cockpit.
        <a id="funding-link" href="/hq-accounting/">Báo cáo Thu Chi cho Kế toán HQ — Statement &amp; Proof</a>.</p>
    </article>
    <article class="card">
      <header><h3>Chi ${i(y(a))} theo kênh ghi nhận</h3></header>
      <p class="foot">Kênh chỉ gán khi notes hoặc văn phòng nói rõ. Dòng không tag để ở “Chưa gán kênh”, không suy thành FAB.</p>
      <div class="table-scroll"><table class="grid"><thead><tr><th>Kênh</th><th class="num">Dòng chi</th><th class="num">USD</th></tr></thead><tbody>${u||"<tr><td>Không có chi.</td></tr>"}</tbody></table></div>
    </article>
  </div>`}function Ot(t,e){const a=L[t]||[];return pt(h,a,e).filter(n=>!mt(n)&&n.amt<0)}function q(t,e,a={}){const n=Ot(t,e),o=j(h,t,e);G({title:a.title||"Actual Cost · "+D(e),subtitle:(R[t]||"")+" · "+et(L[t]||[])+" · tiền ra trừ chuyển nội bộ",mode:"expenses",rows:n,baseTotal:a.baseTotal||o.cost,totalLabel:"Tổng chi (subtotal)",pctLabel:"% của chi phí kỳ",filename:`wmt-cost-${t}-${e[0]||"range"}.csv`,category:a.category||"",q:a.q||"",office:a.office||""})}function K(t,e,a={}){const n=j(h,t,e),o=ht(h,t,e).map(s=>({mk:e.length===1?y(e[0]):D(e),country:s.country,detail:s.deals.toLocaleString("en-US")+" deals",usd:s.revenue}));G({title:a.title||"Revenue · "+D(e),subtitle:(R[t]||"")+" · closed-won theo ngày tạo deal",mode:"revenue",rows:o,baseTotal:n.revenue,totalLabel:"Revenue",pctLabel:"% revenue",filename:`wmt-revenue-${t}.csv`,q:a.q||""})}function Et(t,e){const a=j(h,t,e),n=Ht(h,t,e).map(o=>({mk:D(e),country:o.country,detail:"Trader "+m(o.trader,0)+" · IP "+m(o.partner,0),usd:o.payout}));G({title:"Payout · "+D(e),subtitle:R[t]+" · trader + partner (IP)",mode:"payout",rows:n,baseTotal:a.payout,totalLabel:"Payout",pctLabel:"% payout",filename:`wmt-payout-${t}.csv`})}function rt(t,e){const a=j(h,t,e),n=Rt(h,t,e).map(o=>({mk:D(e),country:o.country,detail:"paid ads",usd:o.ads}));G({title:"Ads · "+D(e),subtitle:"Facebook USD + Google quy USD, HQ trả. Không nằm trong chi văn phòng.",mode:"ads",rows:n,baseTotal:a.ads,totalLabel:"Ads",pctLabel:"% ads",filename:`wmt-ads-${t}.csv`})}function At(){const t=z(),e=ot(t),a=[{label:"Revenue",usd:t.revenue,detail:t.scope==="wg"?"WeGolden chưa có doanh thu":""},{label:"− Payouts",usd:-t.payout},{label:"− Ads",usd:-t.ads,blank:e,detail:e?"chưa lên":"HQ-paid"},{label:"− Actual cost",usd:-t.cost,blank:e,detail:e?"chưa chốt":"trừ chuyển nội bộ"},{label:"Operation profit",usd:t.profit,blank:e,detail:"Revenue − Payouts − Ads − Actual cost"}];G({title:"Operation profit · "+D(t.months),subtitle:R[t.scope]+(t.provisional?" · gồm tháng chưa khóa":""),mode:"bridge",rows:a,baseTotal:t.revenue,totalLabel:"Profit",pctLabel:"margin",filename:"wmt-profit-bridge.csv"})}function Ce(t){if(t){if(t.kind==="gap"){K(c.product==="wg"?"mena":c.product,[t.mk],{title:"Chưa chốt "+y(t.mk)});return}if(t.kind==="ads"){rt(c.product,[t.mk]);return}if(t.kind==="clarify"){const e=Ot(c.product,[t.mk]).filter(a=>It(a)==="clarify");G({title:"Cần làm rõ · "+y(t.mk),subtitle:"Dòng Review, UNRECONCILED hoặc IDENTIFY. Proof không được bịa.",mode:"expenses",rows:e,baseTotal:e.reduce((a,n)=>a-n.usd,0),totalLabel:"Tổng cần làm rõ",pctLabel:"% của lát",filename:"wmt-clarify.csv"});return}q(c.product,[t.mk],{category:t.category||"",q:t.q||"",title:"Chi tiết · "+y(t.mk)})}}function Te(t){if(!t||t==="__other"){c.donut==="country"?K(c.product,$()):q(c.product,$());return}c.donut==="country"?K(c.product,$(),{q:t,title:t}):q(c.product,$(),{category:t,title:t})}function Pt(t){var n,o;const e=t.target.closest("[data-act]");if(!e||!O().contains(e))return;const a=e.dataset.act;if(a==="tab")c.tab=e.dataset.tab,(o=(n=document.querySelector(".hub"))==null?void 0:n.removeAttribute)==null||o.call(n,"open"),W(),S();else if(a==="product")c.product=e.dataset.product,c.office="all",W(),S();else if(a==="office")c.office=e.dataset.office,S();else if(a==="range")c.range=e.dataset.range,S();else if(a==="clear"){const s=tt();c.product=s==="wg"?"wg":"mena",c.office="all",c.range=ut(h),c.donut="country",c.line="margin",W(),S()}else if(a==="line")c.line=e.dataset.line,S();else if(a==="donut")c.donut=e.dataset.donut,S();else if(a==="kpi"){const s=e.dataset.kpi;s==="revenue"?K(c.product,$()):s==="payout"?Et(c.product,$()):s==="ads"?rt(c.product,$()):s==="cost"?q(c.product,$()):At()}else if(a==="pick"){const s=e.dataset.pick;s==="revenue"?K(c.product,$()):s==="payout"?Et(c.product,$()):s==="ads"?rt(c.product,$()):s==="cost"?q(c.product,$()):At()}else if(a==="bar"){const s=e.dataset.mk;e.dataset.side==="revenue"?K(c.product,[s],{title:"Revenue · "+y(s)}):q(c.product,[s],{title:"Payout + cost · "+y(s)})}else if(a==="slice")Te(e.dataset.key);else if(a==="pnl"){const s=e.dataset.scope;(L[s]||[]).length?q(s,$(),{title:R[s]+" · chi phí"}):K(s,$(),{title:R[s]+" · revenue"})}else a==="alert"&&Ce(Z[Number(e.dataset.i)])}async function Ee(){ie(),O().addEventListener("click",Pt),O().addEventListener("change",e=>{e.target.id==="period"&&(c.range=e.target.value,S())}),O().addEventListener("keydown",e=>{var n,o;if(e.key!=="Enter"&&e.key!==" ")return;const a=(o=(n=e.target).closest)==null?void 0:o.call(n,"[data-act]");!a||a.tagName==="BUTTON"||a.tagName==="A"||a.tagName==="SELECT"||(e.preventDefault(),Pt(e))}),window.addEventListener("popstate",()=>{c={...c,...xt()},S()});let t;window.addEventListener("resize",()=>{clearTimeout(t),t=setTimeout(()=>{c.tab==="overview"&&S()},150)});try{const e=await Wt();h=e.model,dt=e.errors}catch(e){O().innerHTML=`<div class="boot error"><b>Chưa cập nhật — ${i(e.file||"manifest.json")} lỗi</b><div>Not updated</div><p>${i(e.message||e)}</p></div>`;return}c={...c,...xt()},S()}O().innerHTML='<div class="boot">Đang tải sổ cái…</div>';Ee();
