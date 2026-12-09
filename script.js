
const D=["Statistical","Technical","Digital governance","Behavioural & managerial"];
const topics={Statistical:"Survey design, sampling, national accounts, price, labour, agricultural and industrial statistics, SDG indicators, metadata and data quality",Technical:"Python, R, SQL, Stata, SPSS, SAS, GIS, visualisation, AI/ML, cloud, APIs, open data","Digital governance":"Cybersecurity, data privacy, digital signatures, government cloud, digital public infrastructure","Behavioural & managerial":"Leadership, communication, project management, ethics, decision making, change management"};
const S={auth:0,role:"learner",user:{name:"Anita Raman",role:"Statistical Officer",dept:"Labour Statistics Division",exp:"8 years",edu:"M.Sc. Statistics",trained:"Sampling Methods; Data Ethics"},
 cur:[58,42,50,66],tgt:[80,75,70,75],prev:null,hours:14,enrolled:{},done:{},gaps:null,quiz:null,newScore:null};
const C=[
["Sampling Design for Household Surveys","Statistical","iGOT",6],["National Accounts: SNA 2008 Basics","Statistical","iGOT",8],["SDG Indicators and Metadata Standards","Statistical","TPAC",12],["Data Quality Assurance Frameworks","Statistical","TPAC",10],
["Python for Official Statistics","Technical","iGOT",16],["SQL and Open Data APIs","Technical","iGOT",9],["GIS for Census and Survey Mapping","Technical","TPAC",14],["Machine Learning for Statisticians","Technical","TPAC",20],
["Cybersecurity Awareness for Officials","Digital governance","iGOT",4],["Data Privacy and the DPDP Act","Digital governance","iGOT",5],["Government Cloud and DPI Essentials","Digital governance","iGOT",6],
["Leadership and Change Management","Behavioural & managerial","iGOT",8],["Project Management for Statistical Programmes","Behavioural & managerial","TPAC",10]];
const $=s=>document.querySelector(s),v=$("#view");
const avg=a=>Math.round(a.reduce((x,y)=>x+y,0)/a.length);
const gapList=()=>D.map((d,i)=>({d,i,g:S.tgt[i]-S.cur[i]})).filter(x=>x.g>0).sort((a,b)=>b.g-a.g);
const toast=t=>{const e=$("#toast");e.textContent=t;e.style.display="block";setTimeout(()=>e.style.display="none",2200)};
const bar=(c,t)=>`<div class="bar"><i style="width:${c}%"></i><b style="left:${t}%" title="Target ${t}"></b></div>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const V={
login(){return `<div class="card login"><h1>Sign in</h1><p class="sub">Frontend demonstration for India’s Official Statistical System. Select a demo role.</p><div class="fld"><label for="role">Sign in as</label><select id="role"><option value="learner">Learner (official)</option><option value="admin">Administrator</option></select></div><div class="fld"><label for="uid">Official email or employee ID</label><input type="text" id="uid" placeholder="name@gov.in"></div><div class="fld"><label for="pw">Password</label><input type="password" id="pw" placeholder="Demo: any value"></div><div class="row"><button id="login">Sign in</button><button class="alt" id="sso">SSO preview</button></div><p class="mute">Demo only: use fictional details. No authentication or data transmission.</p></div>`},
profile(){const u=S.user,f=[["name","Full name"],["role","Designation and job role"],["dept","Department"],["edu","Educational qualification"],["exp","Work experience"],["trained","Previous training"]];return `<h1>Learner profile</h1><p class="sub">Enter fictional profile details for this demo. Gap analysis uses self-ratings and sample targets.</p><div class="card"><div class="grid">${f.map(x=>`<div class="fld"><label for="pf-${x[0]}">${x[1]}</label><input type="text" id="pf-${x[0]}" data-k="${x[0]}" value="${esc(u[x[0]])}"></div>`).join("")}</div><button id="psave">Save profile</button></div>`},
dashboard(){const g=gapList();return `<h1>Welcome, ${esc(S.user.name)}</h1><p class="sub">${esc(S.user.role)}, ${esc(S.user.dept)}. Your profile is displayed alongside sample competency ratings.</p>
<div class="grid"><div class="card"><div class="mute">Overall competency</div><div class="big">${avg(S.cur)}%</div><div class="mute">Target ${avg(S.tgt)}%</div></div>
<div class="card"><div class="mute">Skill gaps found</div><div class="big">${g.length}</div><div class="mute">Largest: ${g[0]?g[0].d:"none"}</div></div>
<div class="card"><div class="mute">Learning hours</div><div class="big">${S.hours}</div><div class="mute">${Object.keys(S.done).length} courses completed</div></div></div>
<div class="grid" style="margin-top:14px"><div class="card"><h2>Competency vs target</h2>${D.map((d,i)=>`<div><div class="row" style="justify-content:space-between"><span>${d}</span><span class="mute">${S.cur[i]} / ${S.tgt[i]}</span></div>${bar(S.cur[i],S.tgt[i])}</div>`).join("")}<p class="mute">The orange marker shows the target for your role.</p></div>
<div class="card"><h2>Next recommended</h2>${recs().slice(0,3).map(c=>`<div class="course"><div>${c[0]}<div class="mute">${c[1]} · ${c[3]} h</div></div><span class="tag ${c[2]=="TPAC"?"t":""}">${c[2]=="TPAC"?"NSSTA TPAC":"iGOT"}</span></div>`).join("")||"<p>No gaps. You have reached the required level.</p>"}<a class="btn" href="#learning" style="text-decoration:none;display:inline-block;margin-top:8px">Open learning pathway</a></div></div>
<div class="card" style="margin-top:14px"><h2>Profile</h2><div class="grid"><div><span class="mute">Education</span><br>${esc(S.user.edu)}</div><div><span class="mute">Experience</span><br>${esc(S.user.exp)}</div><div><span class="mute">Previous training</span><br>${esc(S.user.trained)}</div></div></div>`},

competency(){return `<h1>Competency assessment</h1><p class="sub">Rate your current level (0–100) in each domain. Browser logic compares it with the framework target for your role and lists the gaps.</p>
<div class="grid">${D.map((d,i)=>`<div class="card"><h2>${d}</h2><p class="mute">${topics[d]}</p><label>Current level: <b id="cv${i}">${S.cur[i]}</b><input type="range" min="0" max="100" value="${S.cur[i]}" data-i="${i}" aria-label="${d} level"></label><div class="mute">Role target: ${S.tgt[i]}</div></div>`).join("")}</div>
<div class="row" style="margin:14px 0"><button id="an">Analyse my skill gaps</button></div><div id="res"></div>`},
learning(){const r=recs();return `<h1>Learning pathway</h1><p class="sub">Courses are ranked by the size of your gap. Illustrative iGOT and NSSTA TPAC course titles. No live integration or actual enrolment.</p>
<div class="card">${r.length?r.map(c=>{const k=c[0];const st=S.done[k]?"Completed":S.enrolled[k]?"Enrolled":"";return `<div class="course"><div><b>${c[0]}</b><div class="mute">${c[1]} · ${c[3]} hours</div></div><div class="row"><span class="tag ${c[2]=="TPAC"?"t":""}">${c[2]=="TPAC"?"NSSTA TPAC":"iGOT"}</span>${st=="Completed"?'<span class="tag">Completed</span>':st?`<button data-done="${k}">Mark complete</button>`:`<button class="alt" data-enrol="${k}">Enrol</button>`}</div></div>`}).join(""):"<p>No courses needed. Your competencies meet role targets.</p>"}</div>`},
quiz(){return `<h1>Quiz generator</h1><p class="sub">Paste learning material or upload a .txt file. The engine builds multiple-choice questions, gives instant feedback with an explanation, and scores your reassessment.</p>
<div class="card"><textarea id="mat" rows="8" placeholder="Paste text from a document, slide notes or a video transcript here"></textarea>
<div class="row" style="margin-top:10px"><input type="file" id="file" accept=".txt,.md" aria-label="Upload text file"><label>Questions <select id="nq" style="width:auto"><option>3</option><option selected>5</option><option>8</option></select></label><button id="gen">Generate quiz</button><button class="alt" id="sample">Use sample text</button></div></div><div id="qs"></div>`},
assistant(){return `<h1>AI assistant</h1><p class="sub">Rule-based assistant demo: ask about gaps, courses, assessments or progress.</p><div class="card"><div class="chat" id="chat"><div class="m">Hello ${esc(S.user.name.split(" ")[0])}. Ask me what to learn next, or how your score is calculated.</div></div><div class="row"><input type="text" id="msg" placeholder="Type a question" style="flex:1" aria-label="Message"><button id="send">Send</button></div></div>`},
admin(){const off=[["A. Raman","Labour",[58,42,50,66]],["R. Iyer","National Accounts",[72,55,48,60]],["S. Khan","Agriculture",[49,38,41,58]],["M. Das","Prices",[66,61,63,70]],["P. Nair","Industry",[61,47,52,64]],["K. Singh","SDG Cell",[70,52,57,68]]];
const dm=D.map((_,i)=>avg(off.map(o=>o[2][i])));const hot=["Machine learning","GIS","Data privacy","SDG metadata"];
return `<h1>Administrator analytics</h1><p class="sub">Workforce competency across the division (sample data).</p>
<div class="grid"><div class="card"><div class="mute">Officials tracked</div><div class="big">${off.length}</div></div><div class="card"><div class="mute">Average competency</div><div class="big">${avg(dm)}%</div></div><div class="card"><div class="mute">Completion rate</div><div class="big">64%</div></div></div>
<div class="grid" style="margin-top:14px"><div class="card"><h2>Average by domain</h2>${D.map((d,i)=>`<div class="row" style="justify-content:space-between"><span>${d}</span><span class="mute">${dm[i]} / ${S.tgt[i]}</span></div>${bar(dm[i],S.tgt[i])}`).join("")}</div>
<div class="card"><h2>Predicted skill demand</h2>${hot.map((h,i)=>`<div class="row" style="justify-content:space-between"><span>${h}</span><span class="mute">+${34-i*7}% next year</span></div>${bar(80-i*14,100)}`).join("")}<p class="mute">Illustrative forecast values; not a predictive model.</p></div></div>
<div class="card scroll" style="margin-top:14px"><h2>Officials</h2><table><tr><th>Name</th><th>Unit</th>${D.map(d=>`<th>${d.split(" ")[0]}</th>`).join("")}<th>Weakest area</th></tr>${off.map(o=>{const w=o[2].map((x,i)=>S.tgt[i]-x);const k=w.indexOf(Math.max(...w));return `<tr><td>${o[0]}</td><td>${o[1]}</td>${o[2].map(x=>`<td>${x}</td>`).join("")}<td>${D[k]}</td></tr>`}).join("")}</table></div>`},
workflow(){const st=[["Enter user details",1],["Initial assessment score (0–100)",1],["Count competency gaps",1],["Browser calculates gaps",1],["Gaps found? If no, level achieved",1],["Demo recommends materials; user studies",1],["Browser generates practice MCQs",1],["Reassessment score vs previous score",1],["Higher quiz score: display practice result",1],["Not improved: recommend more learning",1]];
const a=S.prev,b=S.newScore;return `<h1>Assessment workflow</h1><p class="sub">The loop from the problem statement, with your live values.</p><div class="grid"><div class="card"><div class="mute">Initial score</div><div class="big">${a??"–"}</div></div><div class="card"><div class="mute">Gaps identified</div><div class="big">${S.gaps??"–"}</div></div><div class="card"><div class="mute">Reassessment score</div><div class="big">${b??"–"}</div></div></div>
<div class="flow" style="margin-top:14px">${st.map((s,i)=>`<div class="step ${b!=null&&((b>a&&i==8)||(b<=a&&i==9))?"on":""}"><b>${i+1}</b><span>${s[0]}</span></div>`).join("")}</div>
<div class="card" style="margin-top:14px"><b>Outcome:</b> ${b==null?(S.gaps===0?"Required competency level achieved.":"Take a quiz to see the outcome."):b>a?"Quiz score exceeds initial self-rating (illustrative comparison).":"Competency improvement is insufficient. Additional learning recommended."}</div>`}
};
function recs(){const g=gapList();return g.flatMap(x=>C.filter(c=>c[1]==x.d&&!S.done[c[0]]).map(c=>c.concat(x.g))).sort((a,b)=>b[4]-a[4])}

const sample="The sampling frame is the list of units from which a sample is drawn. Stratified sampling divides the population into homogeneous groups before selection. The National Statistical Office publishes the Periodic Labour Force Survey to measure employment indicators. Metadata describes the definitions, concepts and methods behind published statistics. Data quality frameworks assess relevance, accuracy, timeliness, accessibility and coherence of statistical outputs. Disaggregated SDG indicators help governments monitor progress for different population groups.";
const stop=new Set("sample which where their these those about because between through during before after should would could there other while using under".split(" "));
function makeQuiz(t,n){const ss=t.replace(/\s+/g," ").split(/(?<=[.!?])\s+/).filter(s=>s.length>45);
 const kw=s=>s.replace(/[^\w\s-]/g,"").split(" ").filter(w=>w.length>6&&!stop.has(w.toLowerCase()));
 const pool=[...new Set(ss.flatMap(kw))];const out=[];
 for(const s of ss){if(out.length>=n)break;const k=kw(s);if(!k.length)continue;const ans=k.sort((a,b)=>b.length-a.length)[0];
  const dis=pool.filter(w=>w.toLowerCase()!=ans.toLowerCase()).sort(()=>Math.random()-.5).slice(0,3);if(dis.length<3)continue;
  const opts=[ans,...dis].sort(()=>Math.random()-.5);out.push({q:s.replace(ans,"_____"),opts,a:opts.indexOf(ans),ex:"Correct. The source says: “"+s+"”"})}
 return out}
function renderQuiz(){const q=S.quiz;if(!q||!q.length)return;q.forEach(x=>x.pick=null);let h=q.map((x,i)=>`<div class="q"><b>Q${i+1}.</b> ${esc(x.q)}${x.opts.map((o,j)=>`<button class="opt" data-q="${i}" data-o="${j}">${esc(o)}</button>`).join("")}<div class="mute" id="ex${i}"></div></div>`).join("");
 $("#qs").innerHTML=h+`<div class="card"><button id="fin">Submit reassessment</button> <span id="sc"></span></div>`;bindQuiz()}

function bind(){
 const lg=$("#login");if(lg){const go=()=>{S.auth=1;S.role=$("#role").value;const t=S.role=="admin"?"#admin":"#dashboard";if(location.hash==t)route();else location.hash=t};lg.onclick=go;$("#sso").onclick=()=>toast("SSO is a UI preview only")}
 const ps=$("#psave");if(ps)ps.onclick=()=>{document.querySelectorAll("[data-k]").forEach(i=>S.user[i.dataset.k]=i.value);toast("Profile saved")};
 document.querySelectorAll("input[type=range]").forEach(r=>r.oninput=()=>{S.cur[r.dataset.i]=+r.value;$("#cv"+r.dataset.i).textContent=r.value});
 const an=$("#an");if(an)an.onclick=()=>{const g=gapList();S.gaps=g.length;S.prev=avg(S.cur);S.newScore=null;
  $("#res").innerHTML=`<div class="card"><h2>${g.length?"Competency gaps identified: "+g.length:"Required competency level achieved"}</h2><p>Initial score: <b>${S.prev}</b></p>${g.map(x=>`<div class="row" style="justify-content:space-between"><span>${x.d}</span><span class="tag">gap of ${x.g} points</span></div>`).join("")}${g.length?'<a class="btn" href="#learning" style="text-decoration:none;display:inline-block;margin-top:10px">See recommended courses</a>':""}</div>`};
 document.querySelectorAll("[data-enrol]").forEach(b=>b.onclick=()=>{S.enrolled[b.dataset.enrol]=1;toast("Demo enrolment recorded");route()});
 document.querySelectorAll("[data-done]").forEach(b=>b.onclick=()=>{const k=b.dataset.done,c=C.find(x=>x[0]==k);S.done[k]=1;S.hours+=c[3];const i=D.indexOf(c[1]);S.cur[i]=Math.min(100,S.cur[i]+Math.round(c[3]*.8));toast("Competency score updated");route()});
 const gen=$("#gen");if(gen){gen.onclick=()=>{const t=$("#mat").value;S.quiz=makeQuiz(t,+$("#nq").value);if(!S.quiz.length){$("#qs").innerHTML='<div class="card">Not enough text. Paste at least four full sentences.</div>';return}renderQuiz()};
  $("#sample").onclick=()=>$("#mat").value=sample;
  $("#file").onchange=e=>{const f=e.target.files[0];if(f){const r=new FileReader();r.onload=()=>$("#mat").value=r.result;r.readAsText(f)}}}
 const m=$("#msg");if(m){const say=(t,u)=>{const d=document.createElement("div");d.className="m"+(u?" u":"");d.textContent=t;$("#chat").append(d);$("#chat").scrollTop=1e9};
  const go=()=>{const t=m.value.trim();if(!t)return;say(t,1);m.value="";const l=t.toLowerCase(),g=gapList();
   say(/gap|weak/.test(l)?(g.length?"Your largest gap is "+g[0].d+" ("+g[0].g+" points).":"You have no gaps.")
   :/course|learn|next/.test(l)?(recs()[0]?"Start with “"+recs()[0][0]+"” from "+(recs()[0][2]=="TPAC"?"NSSTA TPAC":"iGOT")+".":"No courses pending.")
   :/score|how/.test(l)?"Your score is the average of four domain levels. Demo course completion updates it; quiz results are shown separately.":/quiz|mcq/.test(l)?"Open Quiz generator, paste your material and choose the number of questions.":"I can help with gaps, courses, scores and quizzes.")};
  $("#send").onclick=go;m.onkeydown=e=>{if(e.key=="Enter")go()}}
}
function bindQuiz(){
 document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const i=+b.dataset.q,j=+b.dataset.o,x=S.quiz[i];if(x.pick!=null)return;x.pick=j;
  document.querySelectorAll(`[data-q="${i}"]`).forEach(o=>{if(+o.dataset.o==x.a)o.classList.add("ok");else if(+o.dataset.o==j)o.classList.add("no")});
  $("#ex"+i).textContent=j==x.a?x.ex:"Not quite. "+x.ex.replace("Correct. ","")});
 const f=$("#fin");if(f)f.onclick=()=>{if(S.quiz.some(x=>x.pick==null)){toast("Answer every question first");return}const n=S.quiz.length,r=S.quiz.filter(x=>x.pick==x.a).length,sc=Math.round(r/n*100);S.newScore=sc;
  if(S.prev==null)S.prev=avg(S.cur);const imp=sc>S.prev;
  $("#sc").innerHTML=`Score <b>${sc}</b> (${r}/${n}). ${imp?"Quiz score exceeds initial self-rating.":"Competency improvement is insufficient. Additional learning recommended."}`;if(imp)toast("Practice result displayed")}}
function route(){let h=(location.hash||"#login").slice(1);if(!S.auth)h="login";else if(h=="login")h=S.role=="admin"?"admin":"dashboard";if(S.auth && (S.role=="admin" ? h!="admin" : h=="admin"))h=S.role=="admin"?"admin":"dashboard";const k=V[h]?h:"dashboard";document.querySelector(".app").classList.toggle("out",!S.auth);document.querySelectorAll("nav [data-r]").forEach(a=>a.style.display=a.dataset.r==S.role?"":"none");v.innerHTML=V[k]();
 document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")=="#"+k));bind();if(k=="quiz")renderQuiz()}
addEventListener("hashchange",route);route();
$("#out").onclick=()=>{S.auth=0;location.hash="#login";route()};$("#theme").onclick=()=>{const r=document.documentElement,d=getComputedStyle(r).colorScheme=="dark";r.dataset.theme=d?"light":"dark"};
