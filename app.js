"use strict";
const $=s=>document.querySelector(s);
const icons={
 dashboard:'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/>',
 folder:'<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',
 bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8M10 20a2 2 0 0 0 4 0"/>',
 activity:'<path d="M3 12h4l3-7 4 14 3-7h4"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 download:'<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
 warning:'<path d="m12 3 10 17H2zM12 9v4m0 3h.01"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 chart:'<path d="M4 4v16h16M8 15v-4m4 4V7m4 8v-6m4 6v-8"/>',
 search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/>',
 x:'<path d="m6 6 12 12M18 6 6 18"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 filter:'<path d="M3 5h18L14 13v5l-4 2v-7z"/>',
 refresh:'<path d="M20 7v5h-5M4 17v-5h5M20 12a8 8 0 0 0-14-5M4 12a8 8 0 0 0 14 5"/>',
 spark:'<path d="m12 2 2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2ZM19 17v4m-2-2h4"/>',
 database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/>',
 sliders:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="white"/><circle cx="16" cy="12" r="2" fill="white"/><circle cx="10" cy="18" r="2" fill="white"/>',
 shield:'<path d="m12 3 8 3v6c0 4-3.5 7-8 9-4.5-2-8-5-8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
 link:'<path d="M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2"/>',
 location:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
};
function icon(n){return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+(icons[n]||icons.info)+'</svg>'}
const stages=["Survey & notification","Documentation","Legal clearance","Compensation","Land possession"];
const districtCoords={"Coimbatore":[31,48],"Chennai":[76,13],"Salem":[51,35],"Tiruchirappalli":[60,53],"Madurai":[50,72],"Tirunelveli":[43,88],"Erode":[40,41],"Thanjavur":[76,61],"Vellore":[60,19],"Dindigul":[42,62],"Tiruvannamalai":[70,33],"Namakkal":[55,44]};
const districts=Object.keys(districtCoords).sort();
const riskOrder=["Critical","High","Medium","Low"];
const colors={Critical:"#c93755",High:"#db662c",Medium:"#d9a028",Low:"#229b7e"};
const factors=[
 {key:"approvals",label:"Pending approvals",min:0,max:10,unit:"",weight:22,action:"Resolve pending approvals",owner:"District administration",note:"Review outstanding approvals and assign a responsible officer."},
 {key:"disputes",label:"Open legal disputes",min:0,max:8,unit:"",weight:24,action:"Review legal disputes",owner:"Legal officer",note:"Coordinate case review and verify ownership records."},
 {key:"compensation",label:"Compensation completed",min:0,max:100,unit:"%",weight:18,inverse:true,action:"Review compensation backlog",owner:"Finance & acquisition team",note:"Audit pending compensation cases and resolve verification issues."},
 {key:"documents",label:"Documentation complete",min:0,max:100,unit:"%",weight:16,inverse:true,action:"Verify missing documents",owner:"Land records officer",note:"Identify missing records and request verification from the relevant office."},
 {key:"overdue",label:"Days behind schedule",min:0,max:90,unit:" days",weight:10,action:"Review stage timeline",owner:"Project manager",note:"Review schedule gaps and coordinate a recovery plan."}
];
const seedRows=[
 ["LP-001","Northern freight corridor","Chennai",2,8,8,15,30,90],
 ["LP-002","Western bypass expansion","Coimbatore",2,9,7,25,35,80],
 ["LP-003","Industrial access road","Salem",3,6,6,30,45,50],
 ["LP-004","Regional rail upgrade","Tiruchirappalli",3,6,5,40,55,55],
 ["LP-005","Airport approach road","Madurai",1,5,4,50,35,40],
 ["LP-006","Irrigation modernization","Tirunelveli",0,3,2,68,73,22],
 ["LP-007","Rural road connectivity","Erode",4,1,0,95,98,5],
 ["LP-008","Water supply extension","Thanjavur",1,4,3,65,62,18],
 ["LP-009","Industrial park linkage","Vellore",3,7,5,20,55,60],
 ["LP-010","District link road","Dindigul",0,1,1,85,90,9],
 ["LP-011","Logistics hub access","Tiruvannamalai",1,3,3,55,60,24],
 ["LP-012","State road widening","Namakkal",4,2,1,90,92,5],
];
function fresh(){return seedRows.map(([id,name,district,stage,approvals,disputes,compensation,documents,overdue])=>({id,name,district,stage:stages[stage],approvals,disputes,compensation,documents,overdue}))}
function loadState(key,fallback){try{const val=localStorage.getItem(key);return val?JSON.parse(val):fallback}catch(e){return fallback}}
let projects=loadState("landpulse-projects-v1",fresh());if(!Array.isArray(projects)||!projects.length)projects=fresh();
let acknowledged=loadState("landpulse-ack-v1",{});if(!acknowledged||typeof acknowledged!=="object")acknowledged={};
function persist(){try{localStorage.setItem("landpulse-projects-v1",JSON.stringify(projects));localStorage.setItem("landpulse-ack-v1",JSON.stringify(acknowledged))}catch(e){}}
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const clamp=(n,min,max)=>Math.min(max,Math.max(min,Number(n)||0));
function fraction(p,f){const val=clamp(p[f.key],f.min,f.max)/f.max;return f.inverse?1-val:val}
function contributions(p){return factors.map(f=>({...f,points:fraction(p,f)*f.weight})).sort((a,b)=>b.points-a.points)}
function score(p){return Math.round(clamp(10+contributions(p).reduce((s,f)=>s+f.points,0),0,100))}
function risk(n){return n>=80?"Critical":n>=60?"High":n>=35?"Medium":"Low"}
function riskClass(n){return "risk-"+risk(n).toLowerCase()}
function badge(n){return '<span class="badge '+riskClass(n)+'"><i></i>'+risk(n)+'</span>'}
function scoresSorted(ps=projects){return [...ps].sort((a,b)=>score(b)-score(a)||a.name.localeCompare(b.name))}
function alerts(){return scoresSorted(projects.filter(p=>score(p)>=60))}
function isAck(p){return acknowledged[p.id]===score(p)}
function openAlerts(){return alerts().filter(p=>!isAck(p))}
function average(ps){return ps.length?Math.round(ps.reduce((s,p)=>s+score(p),0)/ps.length):0}
const viewInfo={overview:"Overview",projects:"Project portfolio",map:"District risk map",alerts:"Alerts & actions",simulator:"Risk simulator",about:"About the project"};
const navGroups=[["MONITOR",[["overview","dashboard","Dashboard"],["projects","folder","Projects"],["map","map","Risk map"],["alerts","bell","Alerts & actions"]]],["ANALYSE",[["simulator","sliders","Risk simulator"],["about","info","About this project"]]]];
let active="overview",filters={q:"",district:"all",risk:"all",stage:"all",sort:"risk"},mapDistrict=null,alertTab="open",simDraft=null,simOrigin=null,simCalculated=false,focusedBeforeDrawer=null,toastTimer;
function navigation(){const n=openAlerts().length;$("#nav").innerHTML=navGroups.map(([g,links])=>'<div class="nav-label">'+g+'</div>'+links.map(([id,ico,label])=>'<a href="#'+id+'" class="nav-link '+(active===id?"active":"")+'" '+(active===id?'aria-current="page"':'')+'>'+icon(ico)+'<span>'+label+'</span>'+(id==="alerts"&&n?'<span class="nav-count">'+n+'</span>':'')+'</a>').join("")).join("");$("#notificationDot").hidden=!n;$("#crumb").textContent=viewInfo[active];}
function go(view,options={}){if(!viewInfo[view])view="overview";if(options.filters)filters={q:"",district:"all",risk:"all",stage:"all",sort:"risk",...options.filters};if(options.alertTab)alertTab=options.alertTab;if(options.newDraft){simDraft=defaultDraft();simOrigin=null;simCalculated=false}if(options.project){simDraft={...options.project};simOrigin={...options.project};simCalculated=false}active=view;if(location.hash!="#"+view)history.pushState({},"","#"+view);render();window.scrollTo(0,0);closeMenu()}
function syncLocation(){const v=location.hash.slice(1);active=viewInfo[v]?v:"overview";render();window.scrollTo(0,0);closeMenu()}
function header(eyebrow,title,desc,actions=""){return '<div class="page-head"><div><div class="eyebrow">'+eyebrow+'</div><h1>'+title+'</h1><p>'+desc+'</p></div>'+(actions?'<div class="page-actions">'+actions+'</div>':'')+'</div>'}
function button(label,ico,action,kind="secondary",extra=""){return '<button type="button" class="btn '+kind+'" data-action="'+action+'" '+extra+'>'+ (ico?icon(ico):"") +esc(label)+'</button>'}
function cardHead(title,desc="",right=""){return '<div class="card-head"><div><h2>'+title+'</h2>'+(desc?'<p>'+desc+'</p>':'')+'</div>'+right+'</div>'}
function notice(text){return '<div class="notice">'+icon("info")+'<div>'+text+'</div></div>'}
function counts(){return Object.fromEntries(riskOrder.map(r=>[r,projects.filter(p=>risk(score(p))===r).length]))}
function kpi(title,value,desc,ico,style,action,extra=""){return '<button class="card kpi" data-action="'+action+'" '+extra+'><span class="kpi-top"><span class="kpi-title">'+title+'</span><span class="kpi-icon '+style+'">'+icon(ico)+'</span></span><strong class="kpi-number">'+value+'</strong><span class="kpi-foot">'+desc+'</span></button>'}
function portfolioCards(){const c=counts();return '<div class="kpi-grid">'+kpi("Projects monitored",projects.length,"Sample acquisition projects","folder","","projects")+kpi("Critical & high risk",c.Critical+c.High,c.Critical+" critical · "+c.High+" high priority","warning","red","priority")+kpi("Average risk score",average(projects)+"/100","Across the demo portfolio","activity","amber","projects")+kpi("Open alerts",openAlerts().length,alerts().length+" total risk alerts","bell","green","openalerts")+'</div>'}
function overview(){
 const c=counts();let offset=0;const segments=riskOrder.map(r=>{const start=offset;offset+=c[r]/Math.max(1,projects.length)*100;return colors[r]+" "+start+"% "+offset+"%"}).join(",");
 const perStage=stages.map(s=>{const ps=projects.filter(p=>p.stage===s);return {stage:s,n:ps.length,avg:average(ps)}})
 return header("Risk monitoring workspace","Acquisition overview","Monitor delay risks, identify bottlenecks and prioritise preventive interventions.",button("Export report","download","export")+button("New assessment","plus","new","primary"))+portfolioCards()+
 '<div class="grid-two"><section class="card card-pad chart-card">'+cardHead("Risk by acquisition stage","Average risk score of projects currently in each stage")+'<div class="bar-chart">'+perStage.map(x=>'<div class="bar-row"><button class="bar-label" data-action="stage" data-value="'+esc(x.stage)+'" title="View projects in '+esc(x.stage)+'">'+esc(x.stage)+'</button><div class="bar-track" aria-label="'+x.avg+' out of 100"><div class="bar-fill" style="width:'+x.avg+'%;background:'+(x.n?colors[risk(x.avg)]:"#c8d3e2")+'"></div></div><strong class="bar-value">'+(x.n?x.avg:"—")+'</strong></div>').join("")+'</div><div class="chart-foot">Select a stage to explore its projects. Scores range from 0 to 100.</div></section>'+
 '<section class="card card-pad chart-card">'+cardHead("Risk distribution","Current portfolio by risk category")+'<div class="donut-layout"><div class="donut" role="img" aria-label="'+riskOrder.map(r=>r+": "+c[r]).join(", ")+'" style="background:conic-gradient('+segments+')"><div class="donut-center"><strong>'+projects.length+'</strong><span>projects</span></div></div><div class="legend">'+riskOrder.map(r=>'<button class="legend-row" data-action="riskfilter" data-value="'+r+'"><span class="swatch risk-'+r.toLowerCase()+'"></span><span>'+r+'</span><b>'+c[r]+'</b></button>').join("")+'</div></div><div class="chart-foot">Select a risk category to view matching projects.</div></section></div>'+
 '<section class="card table-card">'+cardHead("Priority watchlist","Projects ranked by estimated delay risk",button("View all projects",null,"projects","text"))+table(scoresSorted().slice(0,5))+'<div class="table-foot"><span>Top '+Math.min(projects.length,5)+' projects by risk</span><button class="link-small" data-action="openalerts">Review pending alerts</button></div></section>'+
 '<div class="notice" style="margin:18px 0 0">'+icon("info")+'<div><strong>Prototype demonstration.</strong> All project records are synthetic, and risk estimates use a transparent weighted scoring rule. The proposed ML models and live government integrations are not connected.</div></div>';
}
function options(values,all,selected){return (all?'<option value="all" '+(selected==="all"?"selected":"")+'>'+all+'</option>':"")+values.map(v=>'<option value="'+esc(v)+'" '+(v===selected?"selected":"")+'>'+esc(v)+'</option>').join("")}
function table(ps){
 if(!ps.length)return '<div class="empty">'+icon("search")+'<strong>No matching projects</strong>Try changing or clearing the filters.</div>';
 return '<div class="table-wrap"><table class="table"><thead><tr><th>Project</th><th>District</th><th>Current stage</th><th>Risk score</th><th>Risk level</th><th>Details</th></tr></thead><tbody>'+ps.map(p=>{const n=score(p);return '<tr><td><button class="project-link" data-action="detail" data-id="'+esc(p.id)+'">'+esc(p.name)+'</button><span class="project-id">'+esc(p.id)+'</span></td><td>'+esc(p.district)+'</td><td>'+esc(p.stage)+'</td><td><span class="risk-value '+riskClass(n)+'">'+n+'<span class="mini-track"><i style="width:'+n+'%"></i></span></span></td><td>'+badge(n)+'</td><td><button class="btn soft small" data-action="detail" data-id="'+esc(p.id)+'" aria-label="Inspect '+esc(p.name)+'">Inspect</button></td></tr>'}).join("")+'</tbody></table></div>';
}
function filtered(){let ps=projects.filter(p=>(filters.district==="all"||p.district===filters.district)&&(filters.risk==="all"||filters.risk==="priority"&&score(p)>=60||risk(score(p))===filters.risk)&&(filters.stage==="all"||p.stage===filters.stage)&&[p.name,p.id,p.district,p.stage].join(" ").toLowerCase().includes(filters.q.trim().toLowerCase()));return filters.sort==="name"?[...ps].sort((a,b)=>a.name.localeCompare(b.name)):filters.sort==="low"?[...ps].sort((a,b)=>score(a)-score(b)):scoresSorted(ps)}
function projectTable(){const ps=filtered();return table(ps)+'<div class="table-foot"><span>'+ps.length+' of '+projects.length+' projects</span><button class="link-small" data-action="exportfiltered">Export filtered results</button></div>'}
function projectPage(){return header("Project monitoring","Project portfolio","Explore acquisition projects and investigate their risk drivers.",button("Export CSV","download","exportfiltered")+button("New assessment","plus","new","primary"))+
 '<div class="search-area"><div class="search-field">'+icon("search")+'<input id="search" class="input" aria-label="Search projects" placeholder="Search project, ID, district..." value="'+esc(filters.q)+'"></div><select id="districtFilter" aria-label="Filter by district" class="select">'+options(districts,"All districts",filters.district)+'</select><select id="riskFilter" class="select" aria-label="Filter by risk level"><option value="all">All risk levels</option><option value="priority" '+(filters.risk==="priority"?"selected":"")+'>High & critical</option>'+options(riskOrder,null,filters.risk)+'</select><select id="stageFilter" class="select" aria-label="Filter by stage">'+options(stages,"All stages",filters.stage)+'</select><select id="sortFilter" class="select" aria-label="Sort projects"><option value="risk" '+(filters.sort==="risk"?"selected":"")+'>Highest risk first</option><option value="low" '+(filters.sort==="low"?"selected":"")+'>Lowest risk first</option><option value="name" '+(filters.sort==="name"?"selected":"")+'>Name A–Z</option></select>'+button("Clear","refresh","clearfilters","secondary")+'</div><section id="projectResults" class="card table-card">'+projectTable()+'</section>';
}
function alertPage(){
 let all=alerts();let ps=alertTab==="open"?all.filter(p=>!isAck(p)):alertTab==="ack"?all.filter(isAck):all;
 return header("Action centre","Alerts & recommendations","Review high-risk projects and acknowledge alerts when an intervention is assigned.",button("View projects","folder","projects"))+
 '<div class="kpi-grid alert-kpis">'+kpi("Pending alerts",openAlerts().length,"Awaiting acknowledgement","bell","red","alertTab",'data-value="open"')+kpi("Acknowledged",all.filter(isAck).length,"Reviewed by demo administrator","check","green","alertTab",'data-value="ack"')+kpi("Critical risks",all.filter(p=>score(p)>=80).length,"Highest priority","warning","amber","priority")+'</div><div class="pill-tabs" aria-label="Alert filters">'+[["open","Pending"],["ack","Acknowledged"],["all","All alerts"]].map(([k,v])=>'<button data-action="alertTab" data-value="'+k+'" class="'+(alertTab===k?"active":"")+'">'+v+'</button>').join("")+'</div>'+
 '<div class="alert-list">'+(ps.length?ps.map(p=>{const n=score(p),f=contributions(p)[0];return '<article class="alert-row"><span class="alert-icon '+riskClass(n)+'">'+icon("warning")+'</span><div class="alert-desc"><h3>'+esc(p.name)+' '+badge(n)+'</h3><p>'+esc(p.district)+' · '+esc(p.stage)+' · Risk score <strong>'+n+'/100</strong></p><p><strong>Recommended:</strong> '+esc(f.action)+'. '+esc(f.note)+'</p></div><div class="alert-actions">'+button("Inspect",null,"detail","secondary small",'data-id="'+esc(p.id)+'"')+(isAck(p)?'<span class="ack">'+icon("check")+' Reviewed</span>':button("Acknowledge","check","ack","primary small",'data-id="'+esc(p.id)+'"'))+'</div></article>'}).join(""):'<div class="card empty">'+icon("check")+'<strong>No alerts here</strong>'+(alertTab==="open"?"All current risk alerts are acknowledged.":"No alerts match this view.")+'</div>')+'</div>'+
 '<div class="notice" style="margin-top:18px">'+icon("info")+'<div>Alerts appear when a demo risk score reaches 60 or above. Acknowledgement records review status only; it does not reduce the risk score.</div></div>';
}
function contribHTML(p){return '<div class="contribution">'+contributions(p).map(f=>'<div class="contrib-row"><div><span>'+f.label+(f.inverse?" (incomplete)":"")+'</span><span>+'+f.points.toFixed(1)+' pts</span></div><div class="contrib-bar"><i style="width:'+f.points/f.weight*100+'%"></i></div></div>').join("")+'</div><p class="subtext">Baseline: 10 points. Bars show the share of each factor’s maximum contribution. Rounded total forms the demo risk score.</p>'}
function actionsHTML(p){let fs=contributions(p).filter(f=>f.points>0).slice(0,3);return '<div class="action-list">'+(fs.length?fs.map(f=>'<div class="action-item">'+icon("check")+'<div><strong>'+f.action+'</strong><p>'+f.note+'</p><p>Suggested owner: '+f.owner+'</p></div></div>').join(""):'<p class="subtext">No specific risk drivers identified in this assessment.</p>')+'</div>'}
const stageWeights=[[.45,.05,.0,.4,.1],[.2,.15,.0,.55,.1],[.2,.6,.0,.1,.1],[.1,.15,.55,.05,.15],[.15,.2,.25,.2,.2]];
function stageRisks(p){return stages.map((s,i)=>({s,n:Math.round(10+90*factors.reduce((sum,f,j)=>sum+fraction(p,f)*stageWeights[i][j],0))}))}
function stageHTML(p){return '<div class="stage-list">'+stageRisks(p).map(({s,n})=>'<div class="stage-item '+riskClass(n)+'"><span>'+s+(p.stage===s?' <b style="color:#345fdb">· Current</b>':"")+'</span><strong>'+n+'/100</strong><div class="bar-track"><div class="bar-fill" style="width:'+n+'%"></div></div></div>').join("")+'</div><p class="subtext" style="margin-top:10px">Illustrative stage-specific scores use separate factor weightings; they are not trained ML predictions.</p>'}
function scoreHTML(p){let n=score(p);return '<div class="result-score '+riskClass(n)+'"><div class="score-caption">Estimated delay risk</div><strong>'+n+'<span style="font-size:22px;letter-spacing:0">/100</span></strong>'+badge(n)+'<p>Illustrative risk score · not a calibrated probability</p></div>'}
function defaultDraft(){return {id:null,name:"",district:"Coimbatore",stage:stages[1],approvals:5,disputes:3,compensation:50,documents:65,overdue:30}}
function slider(f,p){return '<div class="slider-field"><div class="slider-title"><label for="field-'+f.key+'">'+f.label+'</label><output id="value-'+f.key+'" for="field-'+f.key+'">'+p[f.key]+f.unit+'</output></div><input type="range" id="field-'+f.key+'" name="'+f.key+'" min="'+f.min+'" max="'+f.max+'" value="'+p[f.key]+'" '+"step=1"+'><div class="slider-labels"><span>'+f.min+f.unit+'</span><span>'+f.max+f.unit+'</span></div></div>'}
function simResults(){const p=simDraft,n=score(p),d=simOrigin?n-score(simOrigin):null;return '<div class="card card-pad">'+cardHead("Risk assessment","Calculated from the current inputs",'<span class="badge risk-low">Rule-based demo</span>')+scoreHTML(p)+(d!==null?'<div class="notice">'+icon("activity")+'<div><strong>Compared with saved assessment:</strong> '+score(simOrigin)+' → '+n+' points ('+(d>0?"+":"")+d+').</div></div>':"")+'<h3 class="subhead">Why this score?</h3><p class="subtext">Explainability preview — factor contributions</p>'+contribHTML(p)+'<div class="divider"></div><h3 class="subhead">Recommended actions</h3>'+actionsHTML(p)+'<div class="divider"></div><h3 class="subhead">Stage-level risk</h3>'+stageHTML(p)+'</div>'}
function simPage(){
 if(!simDraft){simDraft=defaultDraft();simOrigin=null}const p=simDraft;
 return header("Predictive analysis","Risk simulator","Change project conditions to see how estimated risk and recommendations respond.",button("Reset inputs","refresh","resetdraft"))+notice("<strong>How it works:</strong> This interactive prototype calculates a risk score from five weighted factors. The final project would train and validate an ML model on authorised historical data.")+
 '<div class="form-grid"><section class="card card-pad">'+cardHead(simOrigin?"What-if assessment":"New project assessment",simOrigin?"Modify the selected sample project; changes remain local until saved.":"Enter sample project information and adjust risk factors.")+'<form id="simForm"><div class="fields"><div class="field wide"><label for="projectName">Project name</label><input class="input" id="projectName" maxlength="90" required placeholder="e.g. District road expansion" value="'+esc(p.name)+'"></div><div class="field"><label for="projectDistrict">District</label><select class="select" id="projectDistrict">'+options(districts,null,p.district)+'</select></div><div class="field"><label for="projectStage">Current stage</label><select class="select" id="projectStage">'+options(stages,null,p.stage)+'</select></div></div><div class="divider"></div><h3 class="subhead">Risk inputs</h3><p class="subtext">Adjust each slider to compare scenarios in real time.</p>'+factors.map(f=>slider(f,p)).join("")+'<div class="divider"></div><div class="page-actions"><button class="btn primary" type="submit">'+icon("check")+(simOrigin?"Save updated assessment":"Save project")+'</button>'+button("View portfolio","folder","projects")+'</div></form></section><section id="simResults">'+simResults()+'</section></div>';
}
function groups(){return districts.map(d=>{const ps=projects.filter(p=>p.district===d);return {d,ps,max:ps.length?Math.max(...ps.map(score)):0}}).filter(g=>g.ps.length).sort((a,b)=>b.max-a.max)}
function mapDetail(g){return '<div class="district-detail"><h3>'+esc(g.d)+'</h3><p class="subtext">'+g.ps.length+' sample project'+(g.ps.length===1?"":"s")+' · highest risk '+g.max+'/100</p>'+scoresSorted(g.ps).map(p=>'<button data-action="detail" data-id="'+esc(p.id)+'">'+esc(p.name)+' '+badge(score(p))+'</button>').join("")+'</div>'}
function mapPage(){
 let gs=groups();if(!gs.find(x=>x.d===mapDistrict))mapDistrict=gs[0]?.d??null;let g=gs.find(x=>x.d===mapDistrict);
 return header("Spatial monitoring","District risk map","Explore geographic risk patterns across an illustrative Tamil Nadu project portfolio.",button("View project list","folder","projects"))+
 '<div class="map-grid"><section class="card card-pad">'+cardHead("District risk hotspots","Select a district marker to inspect projects.",'<span class="badge risk-low">Schematic</span>')+'<div class="map-canvas"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-label="Schematic regional plot"><path d="M25 12 45 7 69 7 83 12 82 25 76 38 79 53 84 61 74 67 65 71 61 86 47 97 34 92 30 80 29 65 19 50 24 39 21 27Z" fill="#d8e8e2" stroke="#99b6b1" stroke-width=".35"/><path d="M24 38 76 38M29 65 79 53M47 97 60 72 45 7M19 50 84 61M25 12 76 38" stroke="#c0d2ca" stroke-width=".3" fill="none" stroke-dasharray="1 1"/><text x="6" y="9" font-size="2.4" fill="#5e768f">N</text><path d="M7 16V10m-2 3 2-3 2 3" fill="none" stroke="#688199" stroke-width=".6"/></svg>'+gs.map(x=>{let [a,b]=districtCoords[x.d];return '<button class="map-marker '+riskClass(x.max)+(mapDistrict===x.d?" selected":"")+'" style="left:'+a+'%;top:'+b+'%" data-action="districtMap" data-value="'+esc(x.d)+'" title="'+esc(x.d)+': '+x.max+'/100" aria-label="'+esc(x.d)+', risk '+x.max+' out of 100">'+x.max+'</button>'}).join("")+'</div><div class="map-caption">Illustrative district positions, not an authoritative boundary or cadastral GIS map. Marker numbers show each district’s maximum project risk.</div><div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:14px">'+riskOrder.map(r=>'<span style="display:flex;gap:6px;align-items:center;font-size:13px"><span class="swatch risk-'+r.toLowerCase()+'"></span>'+r+'</span>').join("")+'</div></section><section class="card card-pad">'+cardHead("District ranking","Highest estimated risk first")+'<div class="district-list">'+gs.map(x=>'<button class="district-row '+(mapDistrict===x.d?"selected":"")+'" data-action="districtMap" data-value="'+esc(x.d)+'"><span><strong>'+esc(x.d)+'</strong><small>'+x.ps.length+' project'+(x.ps.length===1?"":"s")+'</small></span>'+badge(x.max)+'</button>').join("")+'</div>'+(g?mapDetail(g):"")+'</section></div>';
}
function aboutPage(){return header("SIH26017 · Team Byte Force","A smarter approach to land acquisition","Early detection of potential project delays through transparent, decision-support technology.")+
 notice("<strong>First review prototype:</strong> LandPulse demonstrates the planned user experience, using synthetic records and rule-based scores. It is not an official government service.")+
 '<div class="about-grid">'+[["target","Predict","Estimate delay risk at each acquisition stage using project data and, in the proposed implementation, machine learning."],["spark","Explain","Identify the factors contributing to risk. The planned ML implementation would integrate SHAP or LIME."],["bell","Act","Prioritise high-risk projects, trigger alerts and recommend appropriate administrative follow-up."],["link","Integrate","The planned platform would connect with authorised land records, court, finance and GIS data through secure APIs."]].map(([i,h,p])=>'<div class="card card-pad about-item"><span class="kpi-icon">'+icon(i)+'</span><h3>'+h+'</h3><p>'+p+'</p></div>').join("")+'</div><div class="card card-pad" style="margin-bottom:18px">'+cardHead("Proposed system workflow","From source data to preventive decision-making")+'<div class="steps">'+[["database","Data sources"],["filter","Data ingestion & ETL"],["activity","ML risk engine"],["spark","Explainability & recommendations"],["dashboard","Dashboards, GIS & alerts"]].map(([i,v])=>'<div class="step">'+icon(i)+v+'</div>').join("")+'</div><div class="divider"></div><h3 class="subhead">Demo risk categories</h3><div class="tech-list"><span>Low: 0–34</span><span>Medium: 35–59</span><span>High: 60–79</span><span>Critical: 80–100</span></div><div class="divider"></div><h3 class="subhead">Planned technologies</h3><div class="tech-list">'+["Python","PostgreSQL / PostGIS","XGBoost","LightGBM","Random Forest","SHAP","FastAPI","React","GIS","Docker"].map(x=>'<span>'+x+'</span>').join("")+'</div></div><div class="card card-pad">'+cardHead("Demo controls","Changes and alert acknowledgements persist in this browser only.")+'<p class="subtext" style="margin-bottom:14px">Reset the portfolio to the 12 original synthetic records and clear alert acknowledgements for a fresh demonstration.</p>'+button("Reset demo data","refresh","resetdemo","secondary")+'</div>';
}
function render(){navigation();const pages={overview,projects:projectPage,map:mapPage,alerts:alertPage,simulator:simPage,about:aboutPage};$("#content").innerHTML=pages[active]();if(active==="projects")bindFilters();if(active==="simulator")bindSim();}
function bindFilters(){
 $("#search").addEventListener("input",e=>{filters.q=e.target.value;$("#projectResults").innerHTML=projectTable()});
 [["districtFilter","district"],["riskFilter","risk"],["stageFilter","stage"],["sortFilter","sort"]].forEach(([id,key])=>$("#"+id).addEventListener("change",e=>{filters[key]=e.target.value;$("#projectResults").innerHTML=projectTable()}))
}
function bindSim(){
 const form=$("#simForm");form.addEventListener("input",e=>{if(e.target.type==="range"){let key=e.target.name;simDraft[key]=Number(e.target.value);$("#value-"+key).value=simDraft[key]+factors.find(f=>f.key===key).unit;$("#simResults").innerHTML=simResults()}else if(e.target.id==="projectName")simDraft.name=e.target.value;});
 $("#projectDistrict").addEventListener("change",e=>{simDraft.district=e.target.value});$("#projectStage").addEventListener("change",e=>{simDraft.stage=e.target.value;$("#simResults").innerHTML=simResults()});
 form.addEventListener("submit",e=>{e.preventDefault();const name=simDraft.name.trim();if(!name){$("#projectName").focus();notify("Enter a project name.");return}
 if(simOrigin){projects=projects.map(p=>p.id===simOrigin.id?{...simDraft,name,id:p.id}:p);delete acknowledged[simOrigin.id]}else{let idx=Math.max(0,...projects.map(p=>Number(p.id.split("-")[1])||0))+1;projects.push({...simDraft,id:"LP-"+String(idx).padStart(3,"0"),name})}
 persist();simDraft=null;simOrigin=null;go("projects",{filters:{q:name}});notify("Assessment saved to the demo portfolio.");
 })
}
function openDetail(id){let p=projects.find(x=>x.id===id);if(!p)return;focusedBeforeDrawer=document.activeElement;$("#drawer").innerHTML='<div class="drawer-top"><div><div class="eyebrow">'+esc(p.id)+' · PROJECT INSIGHT</div><h2>'+esc(p.name)+'</h2><p>'+esc(p.district)+' · '+esc(p.stage)+'</p></div><button class="icon-button" id="closeDrawer" data-action="close" aria-label="Close project details">'+icon("x")+'</button></div><div class="drawer-body">'+scoreHTML(p)+'<div class="drawer-values"><div class="value-card"><span>Current stage</span><strong>'+esc(p.stage)+'</strong></div><div class="value-card"><span>Schedule slippage</span><strong>'+p.overdue+' days</strong></div><div class="value-card"><span>Pending approvals</span><strong>'+p.approvals+'</strong></div><div class="value-card"><span>Open legal disputes</span><strong>'+p.disputes+'</strong></div><div class="value-card"><span>Compensation completed</span><strong>'+p.compensation+'%</strong></div><div class="value-card"><span>Documentation complete</span><strong>'+p.documents+'%</strong></div></div><div class="divider"></div><h3 class="subhead">Risk factor explanation</h3><p class="subtext">Transparent contribution breakdown (not actual SHAP output)</p>'+contribHTML(p)+'<div class="divider"></div><h3 class="subhead">Suggested interventions</h3>'+actionsHTML(p)+'<div class="divider"></div><h3 class="subhead">Stage-specific risk</h3>'+stageHTML(p)+'<div class="divider"></div>'+button("Simulate an intervention","sliders","simulate","primary",'data-id="'+esc(id)+'"')+'</div>';$("#overlay").hidden=false;$("#drawer").hidden=false;document.body.style.overflow="hidden";$("#closeDrawer").focus()}
function closeDrawer(){if($("#drawer").hidden)return;$("#drawer").hidden=true;$("#overlay").hidden=true;document.body.style.overflow="";if(focusedBeforeDrawer?.isConnected)focusedBeforeDrawer.focus();focusedBeforeDrawer=null}
function notify(s){$("#toast").textContent=s;$("#toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("#toast").classList.remove("show"),3200)}
function csvCell(v){let s=String(v);if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}
function exportCSV(ps){let rows=[["Project ID","Project name","District","Stage","Demo risk score","Risk category","Pending approvals","Open disputes","Compensation completed (%)","Documentation complete (%)","Days behind schedule"],...ps.map(p=>[p.id,p.name,p.district,p.stage,score(p),risk(score(p)),p.approvals,p.disputes,p.compensation,p.documents,p.overdue])];const b=new Blob([rows.map(row=>row.map(csvCell).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"});const u=URL.createObjectURL(b);let a=document.createElement("a");a.href=u;a.download="landpulse-demo-risk-report.csv";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);notify("Demo risk report exported.")}
function closeMenu(){$("#sidebar").classList.remove("open");$("#mobileMenu").setAttribute("aria-expanded","false")}
document.addEventListener("click",e=>{
 const nav=e.target.closest('a[href^="#"]');if(nav){e.preventDefault();let view=nav.getAttribute("href").slice(1);go(view,view==="projects"?{filters:{}}:{});return}
 const b=e.target.closest("[data-action]");if(!b){if($("#sidebar").classList.contains("open")&&!e.target.closest("#sidebar")&&!e.target.closest("#mobileMenu"))closeMenu();return}
 let a=b.dataset.action,p=projects.find(x=>x.id===b.dataset.id),v=b.dataset.value;
 switch(a){
 case "projects":go("projects",{filters:{}});break;
 case "priority":go("projects",{filters:{risk:"priority"}});break;
 case "openalerts":go("alerts",{alertTab:"open"});break;
 case "stage":go("projects",{filters:{stage:v}});break;
 case "riskfilter":go("projects",{filters:{risk:v}});break;
 case "clearfilters":go("projects",{filters:{}});break;
 case "new":go("simulator",{newDraft:true});break;
 case "detail":openDetail(b.dataset.id);break;
 case "close":closeDrawer();break;
 case "simulate":if(p){closeDrawer();go("simulator",{project:p})}break;
 case "ack":if(p){acknowledged[p.id]=score(p);persist();render();notify("Alert acknowledged for "+p.name+".")}break;
 case "alertTab":go("alerts",{alertTab:v});break;
 case "districtMap":mapDistrict=v;render();break;
 case "export":exportCSV(scoresSorted());break;
 case "exportfiltered":exportCSV(filtered());break;
 case "resetdraft":simDraft=simOrigin?{...simOrigin}:defaultDraft();render();notify("Assessment inputs reset.");break;
 case "resetdemo":if(confirm("Reset sample projects and alert acknowledgements? Your locally saved demo changes will be removed.")){projects=fresh();acknowledged={};simDraft=null;simOrigin=null;persist();render();notify("Demo portfolio reset.")}break;
 }
});
$("#overlay").addEventListener("click",closeDrawer);$("#notificationButton").addEventListener("click",()=>go("alerts",{alertTab:"open"}));$("#mobileMenu").addEventListener("click",()=>{const open=$("#sidebar").classList.toggle("open");$("#mobileMenu").setAttribute("aria-expanded",String(open))});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeDrawer();closeMenu()}if(e.key==="Tab"&&!$("#drawer").hidden){const st=[...$("#drawer").querySelectorAll('button:not([disabled]),a[href],input,select,[tabindex="0"]')];if(st.length){const first=st[0],last=st[st.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}});
window.addEventListener("popstate",syncLocation);window.addEventListener("hashchange",syncLocation);
$("#demoIcon").innerHTML=icon("info");$("#bellIcon").innerHTML=icon("bell");$("#mobileMenu").innerHTML=icon("menu");syncLocation();
