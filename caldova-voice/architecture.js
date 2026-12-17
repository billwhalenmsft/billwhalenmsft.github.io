const NODES = {
 ios:{layer:"fe",title:"iPhone app",sub:"Expo + Swift voice module",status:"live",
  what:"The rep's ears and voice. Streams the microphone to the broker and plays the answer back, with the phone locked and in the car.",
  tech:["React Native + Expo dev build","Swift native voice module (cbs-voice)","AVAudioSession voice-chat mode, background audio","MSAL iOS with Authenticator single sign-on","CarPlay voice-based conversation scene","Built on Xcode 27 / iOS 27 SDK"],
  files:["apps/mobile/","apps/mobile/modules/cbs-voice/ios/","apps/mobile/modules/cbs-voice/ios/CarPlay.swift"],
  facts:["Release 0.1 in TestFlight; 0.2 in test","Holds no data and no secrets, only the signed-in user's token","Glance cards: brief, appointments, price, quotes and orders, with Directions and Call buttons"]},
 android:{layer:"fe",title:"Android app",sub:"Same Expo app + Kotlin module",status:"live",
  what:"Same app and same contract as iPhone, with a Kotlin voice module tuned for car kits and screen-off use.",
  tech:["React Native + Expo","Kotlin voice module: 16 kHz mic in 40 ms chunks","Communication mode with the platform echo canceller","Microphone foreground service for screen-off use","MSAL Android with Authenticator or Company Portal broker","Foldable and tablet two-column layout"],
  files:["apps/mobile/","apps/mobile/modules/cbs-voice/android/"],
  facts:["Signed builds to Google Play internal testing (build 44, Dec 16)","Emulator first-run check in CI on a phone and a foldable"]},
 car:{layer:"fe",title:"In the car",sub:"CarPlay · Android Auto · Bluetooth",status:"live",
  what:"Hands-free start and talk from the car screen. The car only shows state (listening, thinking, speaking); everything is spoken.",
  tech:["CarPlay voice-based conversation category (iOS 26.4+, entitlement granted)","Android Auto","Bluetooth hands-free audio routing","Maps, Phone and Messages hand-off from the car screen"],
  files:["apps/mobile/modules/cbs-voice/ios/CarPlay.swift"],
  facts:["Reconnects after dead zones and resumes the same conversation","Tones on drop and reconnect, so the driver never has to look"]},
 web:{layer:"fe",title:"Web test page",sub:"Browser client + metrics",status:"live",
  what:"Developer and demo page on the same broker: talk from a browser, see latency, simulate a dead zone, run the capability check.",
  tech:["Browser AudioWorklet (PCM)","Entra sign-in with PKCE","Drop test, capability check, demo-data seeding"],
  files:["services/session-broker/public/"],facts:["Useful for screen-shared demos without a phone"]},
 copilot:{layer:"fe",title:"Microsoft 365 Copilot",sub:"Sales agent / chat via /mcp",status:"live",
  what:"The same skills, in chat. Copilot calls the broker's MCP endpoint as the signed-in user; writes still need a confirmation that matches what was staged.",
  tech:["MCP Streamable HTTP","Declarative agent package built on every deploy","Copilot confirmation card + server-side summary check"],
  files:["services/session-broker/src/mcp.js","agents/sales-extension/"],facts:["One core, two front ends: voice in the car, chat at the desk"]},
 studio:{layer:"fe",title:"Copilot Studio & other MCP clients",sub:"Next: the low-code brain",status:"planned",
  what:"Any MCP client that can sign in to Entra can use the same endpoint. The plan is for a Copilot Studio agent to become the brain behind the app, so makers extend it without an app update.",
  tech:["MCP with OAuth protected-resource metadata pointing at Entra","Copilot Studio agent (Caldova Primary CE ERP environment)"],
  files:["docs/harness.md","docs/decisions/2026-12-16-voice-channel-future.md"],facts:["Untested today","Latency spike needed before it can sit behind voice"]},
 entra:{layer:"id",title:"Microsoft Entra ID",sub:"Sign-in · on-behalf-of",status:"live",
  what:"Every call runs as the rep. The app gets a user token; the broker exchanges it on behalf of the rep for Dynamics 365, Dataverse, Work IQ and Graph, so the rep's own security roles and mailbox apply.",
  tech:["MSAL on iOS and Android with broker apps","App scope access_as_user","On-behalf-of token exchange","Broker's managed identity as the app credential (federated, no secret)"],
  files:["services/session-broker/src/auth.js"],facts:["No shared service account","No passwords or keys on the phone or in code"]},
 broker:{layer:"core",title:"Session broker",sub:"Node 20 on Azure Container Apps",status:"live",zoom:true,
  what:"The heart of the system. Holds the voice session, owns the driver-safety rules, runs every tool as the rep, enforces the write gate, and measures latency and cost. Click 'Zoom into the broker' to see its parts.",
  tech:["Node 20 (JavaScript)","WebSocket over TLS, 16 kHz binary audio both ways","Azure Container Apps with built-in sign-in","Managed identity"],
  files:["services/session-broker/src/server.js","services/session-broker/Dockerfile"],
  facts:["147 automated tests","5-second heartbeat; dead link found in ~12 s; resume for up to 5 minutes with a recap","One replica today; load test and a second replica are pilot prerequisites"]},
 voicelive:{layer:"ai",title:"Foundry Voice Live",sub:"gpt-realtime speech to speech",status:"live",
  what:"Speech in, speech out, in one model, so the rep can interrupt mid-answer. Handles end-of-turn detection, road noise and echo.",
  tech:["Azure AI Foundry Voice Live","gpt-realtime speech-to-speech","Semantic voice activity detection","Deep noise suppression, server echo cancellation","Barge-in"],
  files:["services/session-broker/src/server.js"],
  facts:["Metered per turn: $0.018 Pro voice (measured), $0.007 Standard (re-priced)","205 turns measured","Model version is pinned; gpt-realtime reported to retire Jan 2027, so a swap is on the risk list"]},
 rules:{layer:"ai",title:"Agent instructions",sub:"Driver-safe rules",status:"live",
  what:"The persona and the safety rules the broker hands the model at the start of every session.",
  tech:["Markdown instruction file, versioned in Git","Per-rep settings: name, voice, speed, length, language, clamped by admin policy"],
  files:["agent/instructions.md","infra/policy.json"],
  facts:["Two sentences at most; never more than three items, then 'want the rest?'","Numbers and dates spoken the way a person says them; no URLs","Nothing sent or deleted by voice"]},
 d365:{layer:"sor",title:"Dynamics 365 Sales",sub:"Sales MCP via Agent 365 gateway",status:"live",
  what:"Accounts, contacts, opportunities, notes and tasks, read and written as the rep.",
  tech:["Dynamics 365 Sales MCP server (Agent 365 gateway)","Discovered at sign-in by the tool broker"],
  files:["services/session-broker/src/toolbroker.js"],facts:["63 tools found for the rep (Dec 12)","Search can take 6–10 s, so the agent uses the fast brief first and says 'give me a moment'"]},
 dv:{layer:"sor",title:"Dataverse",sub:"Dataverse MCP",status:"live",
  what:"Direct table reads and the built-in skills' data, under the rep's D365 security role.",
  tech:["Dataverse MCP (user impersonation)","Dataverse Web API for built-in skills"],
  files:["services/session-broker/src/data.js","services/session-broker/src/providers/"],facts:["18 tools found for the rep (Dec 12)"]},
 workiq:{layer:"sor",title:"Microsoft 365",sub:"Work IQ MCP + Graph",status:"live",
  what:"Calendar, mail, Teams and files as the rep. Email is created as a draft; the app has no permission to send.",
  tech:["Work IQ MCP","Microsoft Graph (calendar, mail drafts)"],
  files:["services/session-broker/src/toolbroker.js"],facts:["12 tools found for the rep (Dec 12)","Asking Copilot is a read, so it no longer waits for a yes"]},
 sf:{layer:"sor",title:"Salesforce",sub:"Second CRM, per-rep sign-in",status:"stub",
  what:"Proves the CRM slot is swappable. Each rep links their own Salesforce login once; Salesforce's own profiles and sharing apply.",
  tech:["Salesforce Hosted MCP or REST + SOQL","OAuth with PKCE, no client secret","Refresh token in Key Vault (sealed cookie fallback)"],
  files:["services/session-broker/src/providers/salesforce.js","services/session-broker/src/salesforce-connect.js"],facts:["Connected as Bill only, read-only","Deletes blocked; writes need a spoken yes"]},
 erp:{layer:"sor",title:"ERP",sub:"Quotes, orders, price, stock",status:"stub",
  what:"Mock ERP with fictional Caldova data. Stands in for the customer's order system until a real connector is chosen.",
  tech:["JSON mock behind the same skill interface"],files:["data/synthetic/erp.json"],
  facts:["Stock, backorders, quotes and deliveries are 0.2.0 scope"]},
 weather:{layer:"sor",title:"Job-site weather",sub:"US National Weather Service",status:"test",
  what:"Forecast at the account's coordinates; flags rain, snow or wind over 25 mph for roofing and siding deliveries.",
  tech:["api.weather.gov (no key)","Account latitude and longitude from Dynamics 365"],
  files:["services/session-broker/src/weather.js","services/session-broker/src/geo.js"],facts:["Read only; new in 0.2"]},
 aca:{layer:"plat",title:"Container Apps",sub:"Hosting + built-in sign-in",status:"live",
  what:"Runs the broker container. Built-in authentication checks the user before traffic reaches the code.",
  tech:["Azure Container Apps","Azure Container Registry","Bicep: core.bicep and app.bicep"],
  files:["infra/core.bicep","infra/app.bicep"],facts:["One replica today"]},
 mi:{layer:"plat",title:"Managed identity",sub:"Federated credential",status:"live",
  what:"The broker's identity in Azure. It calls Voice Live and does the on-behalf-of exchange with no stored secret.",
  tech:["User-assigned managed identity","Federated credential"],files:["infra/core.bicep"],facts:["Zero stored passwords or keys"]},
 kv:{layer:"plat",title:"Key Vault",sub:"Anything unavoidable",status:"test",
  what:"Holds per-rep Salesforce refresh tokens. Where policy turns public access off, a sealed, server-only cookie is the fallback.",
  tech:["Azure Key Vault","AES-256-GCM sealed fallback"],files:["infra/core.bicep"],facts:["Production: Key Vault on a private endpoint"]},
 state:{layer:"plat",title:"State store",sub:"Settings, proposals, review list",status:"test",
  what:"Per-rep settings, staged changes, sync ids and alerts. Memory by default; written to an Azure Files mount when configured.",
  tech:["JSON store with hashed file names","Azure Files (optional)"],files:["services/session-broker/src/prefs.js"],facts:["A persistent store is a pilot prerequisite"]},
 logs:{layer:"plat",title:"Monitoring",sub:"Log Analytics · session logs",status:"live",
  what:"Latency, tokens and cost per session and per tool; what the rep said and the answer, per turn.",
  tech:["Log Analytics","/api/metrics endpoint"],files:["services/session-broker/src/metrics.js"],facts:["Tool round trip 281–670 ms in pilot sessions"]},
 github:{layer:"ops",title:"GitHub repo",sub:"main · next · fieldservice",status:"live",
  what:"Source of truth. main is bug-fix only and every push reaches pilots; features land on next; Field Service work on its own branch on the same core.",
  tech:["Git branches + status branches written by workflows","Issues labelled for-code with an acceptance check","Decision records in docs/decisions"],
  files:["docs/decisions/","docs/release-0.2.md"],facts:["First commit Dec 9; 0.1 test release Dec 13","~125 changes in nine days"]},
 code:{layer:"ops",title:"Copilot Code",sub:"The builder",status:"live",
  what:"Writes Swift, Kotlin, React Native, Node and Bicep from issues, and fixes its own CI failures. Drive test in the evening, fix overnight, new build by morning.",
  tech:["GitHub Copilot coding agent / Code tab"],files:[],facts:["One person runs a two-platform pilot"]},
 actions:{layer:"ops",title:"GitHub Actions",sub:"12 workflows",status:"live",
  what:"Deploys, builds, tests and operates the pilot, signing in to Azure with federated credentials.",
  tech:["deploy, next-ci","mobile-ios, testflight-ios, testflight-testers","android, android-smoke, play-signing-key","pilot-users, caldova-users-report, demo-data, session-logs"],
  files:[".github/workflows/"],facts:["Deploy to Azure in about 15 minutes","Results written to status branches"]},
 stores:{layer:"ops",title:"TestFlight & Google Play",sub:"Signed test builds",status:"live",
  what:"How testers get the app. Dev builds never reach pilots.",
  tech:["App Store Connect API (Beta App Review submission)","Google Play internal testing"],files:["docs/google-play.md"],
  facts:["Apple Beta App Review waits on contact details and a demo account","Testers are invited; nobody but Bill has used it yet"]},
 loop:{layer:"ops",title:"Feedback loop",sub:"Logs → issues",status:"live",
  what:"Session logs become a readable timeline; 'send feedback' and stuck signals file GitHub issues automatically.",
  tech:["session-logs workflow","stuck-signal detector"],files:["services/session-broker/src/stuck.js"],facts:["Closes the loop from a drive test to a fix"]}
};
const EDGES = [["ios","broker"],["android","broker"],["web","broker"],["copilot","broker"],["studio","broker"],["car","ios"],["car","android"],
 ["entra","broker"],["broker","voicelive"],["rules","voicelive"],["broker","d365"],["broker","dv"],["broker","workiq"],["broker","sf"],["broker","erp"],["broker","weather"],
 ["broker","aca"],["broker","mi"],["broker","kv"],["broker","state"],["broker","logs"],["actions","aca"],["actions","stores"],["code","github"],["github","actions"],["logs","loop"],["loop","github"]];
const BROKER_PARTS = [
 {t:"Session and audio",f:"server.js · net.js",d:"WebSocket session, 16 kHz audio relay, heartbeat, reconnect and resume with a recap of recent turns and pending changes."},
 {t:"Identity",f:"auth.js",d:"Checks the app's token and exchanges it on behalf of the rep for each downstream system."},
 {t:"Built-in skills",f:"skills.js · cards.js · commandcenter.js",d:"Account brief, contacts, appointments, products, quote and order status, today's stops and glance cards."},
 {t:"Tool broker",f:"toolbroker.js · capabilities.js",d:"At sign-in, asks each allowed MCP server for the rep's tools; gives the model a short fast set plus find_tools and use_tool."},
 {t:"Write gate",f:"proposals.js",d:"Every change is staged, read back ('That will … in …') and committed only after a clear spoken yes, checked by the server. Proposals expire after 24 hours; a repeat yes never writes twice."},
 {t:"Policy and settings",f:"orgpolicy.js · settings.js · prefs.js",d:"Admin locks and ranges, rep preferences, never-by-voice actions, recording consent by state."},
 {t:"CRM slot",f:"providers/ (Dataverse, Salesforce, none)",d:"One contract for every CRM; the CRM's own security decides what the rep sees."},
 {t:"Mobile API",f:"mobileapi.js · onboarding.js · apk.js · apns.js",d:"/m/api endpoints: settings, share, meeting capture, offline sync, arrival, alerts, review list, first-use tour."},
 {t:"Capture",f:"capture.js",d:"Meeting and shared-text capture turned into proposed notes, tasks and contacts, with consent checks."},
 {t:"Copilot endpoint",f:"mcp.js",d:"The same skills served over MCP to Microsoft 365 Copilot and other clients."},
 {t:"Signals",f:"metrics.js · stuck.js · alerts.js",d:"Latency, tokens and cost per session and tool; stuck signals; time-sensitive alerts with a daily cap."},
 {t:"Location and weather",f:"geo.js · weather.js",d:"Account coordinates and job-site forecasts."}
];
const TRACE = [
 {n:["ios","car"],h:"1 · The rep talks",d:"From the phone or the car screen, phone locked. The app streams the microphone in 40 ms chunks over a secure WebSocket, with the rep's Entra token."},
 {n:["broker","entra"],h:"2 · The broker checks who it is",d:"Container Apps sign-in and the broker check the token. The broker owns the session settings: instructions, turn detection, noise suppression."},
 {n:["voicelive","rules"],h:"3 · Voice Live listens",d:"Speech to speech. It detects the end of the turn and decides it needs data, for example the account brief."},
 {n:["broker","d365","workiq","erp"],h:"4 · Tools run as the rep",d:"The broker exchanges the token on behalf of the rep and calls Dynamics 365, Microsoft 365 or ERP. Typical tool round trip: 281–670 ms."},
 {n:["voicelive","ios"],h:"5 · The answer, in two sentences",d:"Spoken back through the car. The rep can cut in at any time; the broker flushes the audio and the model listens."},
 {n:["broker"],h:"6 · A change is proposed",d:"'Log that.' The tool only stages the change and the server writes the read-back: 'That will add a note to Northline Exteriors in Dynamics 365.'"},
 {n:["broker","d365"],h:"7 · A spoken yes commits it",d:"The server checks the rep spoke after the proposal and said a clear yes, then writes as the rep. Email stays a draft."},
 {n:["logs","loop","github"],h:"8 · Everything is measured",d:"Latency, tokens and cost per turn go to the logs. A stuck conversation or 'send feedback' files a GitHub issue for the next build."}
];

const LAYERS={fe:"Front ends",id:"Identity",core:"Session broker",ai:"Voice and AI",plat:"Platform services",sor:"Systems of record",ops:"Build, ship and learn"};
const STATUS={live:"Live in 0.1",test:"New in 0.2 / in test",stub:"Stub or mock",planned:"Planned"};
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function mk(id){const n=NODES[id];const d=document.createElement('button');d.type='button';d.className='ax-node'+(id==='broker'?' big':'')+' s-'+n.status;d.dataset.id=id;
 d.innerHTML='<b>'+esc(n.title)+'</b><span>'+esc(n.sub)+'</span>'+(n.zoom?'<span class="ax-zoomhint">Zoom in</span>':'');d.addEventListener('click',()=>select(id));return d}
function rel(id){const s=new Set([id]);EDGES.forEach(([a,b])=>{if(a===id)s.add(b);if(b===id)s.add(a)});return s}
function draw(hot){const st=$('#ax-stage'),sv=$('#ax-wires');if(!st||!sv)return;const r=st.getBoundingClientRect();while(sv.firstChild)sv.removeChild(sv.firstChild);
 EDGES.forEach(([a,b])=>{const A=document.querySelector('.ax-node[data-id="'+a+'"]'),B=document.querySelector('.ax-node[data-id="'+b+'"]');if(!A||!B||!A.offsetParent||!B.offsetParent)return;
  const ra=A.getBoundingClientRect(),rb=B.getBoundingClientRect();let p;
  if(Math.abs(ra.left-rb.left)<40){const down=ra.top<rb.top;const x1=ra.left+ra.width/2-r.left,y1=(down?ra.bottom:ra.top)-r.top,x2=rb.left+rb.width/2-r.left,y2=(down?rb.top:rb.bottom)-r.top;p='M'+x1+','+y1+' L'+x2+','+y2}
  else if(Math.abs(ra.top-rb.top)>200&&(NODES[a].layer==='ops'||NODES[b].layer==='ops')){const x1=ra.left+ra.width/2-r.left,x2=rb.left+rb.width/2-r.left;let y1=ra.bottom-r.top,y2=rb.top-r.top;if(ra.top>rb.top){y1=ra.top-r.top;y2=rb.bottom-r.top}const m=(y1+y2)/2;p='M'+x1+','+y1+' C'+x1+','+m+' '+x2+','+m+' '+x2+','+y2}
  else{const L=ra.left<rb.left;const x1=(L?ra.right:ra.left)-r.left,y1=ra.top+ra.height/2-r.top,x2=(L?rb.left:rb.right)-r.left,y2=rb.top+rb.height/2-r.top,m=(x1+x2)/2;p='M'+x1+','+y1+' C'+m+','+y1+' '+m+','+y2+' '+x2+','+y2}
  const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',p);if(hot&&hot.has(a)&&hot.has(b))e.setAttribute('class','hot');sv.appendChild(e)})}
let cur=null;
function select(id){cur=id;const n=NODES[id],R=rel(id);document.querySelectorAll('.ax-node').forEach(x=>{x.classList.toggle('sel',x.dataset.id===id);x.classList.toggle('dim',!R.has(x.dataset.id));x.classList.remove('hot')});draw(R);
 const conn=[...R].filter(x=>x!==id).map(x=>'<button type="button" class="ax-link" data-go="'+x+'">'+esc(NODES[x].title)+'</button>').join(' ');
 $('#ax-panel').innerHTML='<p class="eyebrow">'+esc(LAYERS[n.layer])+'</p><h3>'+esc(n.title)+'</h3><span class="ax-pill s-'+n.status+'">'+STATUS[n.status]+'</span>'+
 '<h4>What it does</h4><p>'+esc(n.what)+'</p><h4>Technology</h4><ul>'+n.tech.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>'+
 (n.facts.length?'<h4>Key facts</h4><ul>'+n.facts.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':'')+
 (n.files.length?'<h4>In the source</h4><ul>'+n.files.map(t=>'<li><code>'+esc(t)+'</code></li>').join('')+'</ul>':'')+
 '<h4>Connected to</h4><p class="ax-conn">'+(conn||'None')+'</p>'+(n.zoom?'<p><button type="button" class="btn" data-zoom="1">Zoom into the broker</button></p>':'');
 $('#ax-panel').querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>select(b.dataset.go)));
 const z=$('#ax-panel').querySelector('[data-zoom]');if(z)z.addEventListener('click',()=>zoom(true));
 if(id==='broker')zoom(true)}
function intro(){$('#ax-panel').innerHTML='<p class="eyebrow">Start here</p><h3>Click any box</h3><p>Each box opens what it does, the technology, key numbers and where it lives in the source. Lines light up to show what it talks to.</p><h4>The one-line version</h4><p>The phone is the ears and voice. The broker holds the rules. Voice Live does speech to speech. Every data call runs as the rep.</p>'}
function reset(){cur=null;document.querySelectorAll('.ax-node').forEach(x=>x.classList.remove('sel','dim','hot'));draw();intro();zoom(false);$('#ax-trace').hidden=true}
function zoom(on){$('#ax-zoom').hidden=!on;if(on)$('#ax-zoom').scrollIntoView({behavior:'smooth',block:'nearest'});setTimeout(()=>draw(cur?rel(cur):null),60)}
let ti=0;function tr(i){ti=Math.max(0,Math.min(TRACE.length-1,i));const s=TRACE[ti],S=new Set(s.n);$('#ax-trH').textContent=s.h;$('#ax-trD').textContent=s.d;$('#ax-trN').textContent=(ti+1)+' of '+TRACE.length;
 document.querySelectorAll('.ax-node').forEach(x=>{x.classList.toggle('hot',S.has(x.dataset.id));x.classList.toggle('dim',!S.has(x.dataset.id));x.classList.remove('sel')});draw(S)}
document.addEventListener('DOMContentLoaded',()=>{
 for(const id in NODES){const c=$('#ax-c-'+NODES[id].layer);if(c)c.appendChild(mk(id))}
 $('#ax-parts').innerHTML=BROKER_PARTS.map(p=>'<article class="card"><h3>'+esc(p.t)+'</h3><p class="ax-files"><code>'+esc(p.f)+'</code></p><p>'+esc(p.d)+'</p></article>').join('');
 $('#ax-traceBtn').addEventListener('click',()=>{$('#ax-trace').hidden=false;zoom(false);tr(0)});
 $('#ax-trNext').addEventListener('click',()=>tr(ti+1));$('#ax-trPrev').addEventListener('click',()=>tr(ti-1));$('#ax-trStop').addEventListener('click',reset);
 $('#ax-zoomBtn').addEventListener('click',()=>zoom($('#ax-zoom').hidden));$('#ax-resetBtn').addEventListener('click',reset);
 intro();draw();window.addEventListener('resize',()=>draw(cur?rel(cur):null));
 let rows='';for(const L in LAYERS){rows+='<tr class="ax-grp"><th colspan="3" scope="colgroup">'+LAYERS[L]+'</th></tr>';for(const id in NODES){const n=NODES[id];if(n.layer!==L)continue;rows+='<tr><th scope="row">'+esc(n.title)+'<br><span>'+esc(n.sub)+'</span></th><td>'+n.tech.map(esc).join('<br>')+'</td><td><span class="ax-pill s-'+n.status+'">'+STATUS[n.status]+'</span></td></tr>'}}
 $('#ax-stack tbody').innerHTML=rows;
});
