const $=id=>document.getElementById(id),LS=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},SV=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const LANGS=[["en","English"],["hi","हिन्दी"],["gu","ગુજરાતી"]],RTL=[];
// Central translation table. Add a language by adding one object; missing keys fall back to English.
const TR={en:{schemes:"Schemes",bills:"Bill payments",faq:"FAQ",access:"Accessibility",login:"Login",register:"Register",logout:"Logout",h1:"Your Government Benefits, All in One Place.",sub:"Discover government schemes, pay utility bills and manage your important documents from one simple platform.",ph:"Search government schemes, services and benefits...",explore:"Explore Schemes",regnow:"Register Now",s_y:"Government Yojnas",s_e:"Electricity Bill Payment",s_g:"Gas Bill Payment",s_w:"Water Bill Payment",s_d:"Document Centre",s_n:"Notifications and Updates",none:"No schemes match. Try another word or clear the filters.",sampleNote:"Scheme entries below are SAMPLE data until marked Verified. Check the official website before applying.",billNote:"Pick a utility, enter your consumer number and pay in demo mode.",history:"Transaction history",upload:"Upload",docNote:"Demo: files stay in this browser. Allowed: PDF, JPG, PNG up to 2 MB.",fname:"Full name",fmob:"Mobile number",femail:"Email address",fpass:"Password",fconf:"Confirm password",save:"Save scheme",saved:"Saved",apply:"Apply on official site"},
hi:{schemes:"योजनाएँ",bills:"बिल भुगतान",faq:"सामान्य प्रश्न",access:"सुलभता",login:"लॉगिन",register:"पंजीकरण",logout:"लॉगआउट",h1:"आपके सरकारी लाभ, एक ही स्थान पर।",sub:"सरकारी योजनाएँ खोजें, उपयोगिता बिल चुकाएँ और अपने महत्वपूर्ण दस्तावेज़ एक सरल प्लेटफ़ॉर्म से प्रबंधित करें।",ph:"सरकारी योजनाएँ, सेवाएँ और लाभ खोजें...",explore:"योजनाएँ देखें",regnow:"अभी पंजीकरण करें",s_y:"सरकारी योजनाएँ",s_e:"बिजली बिल भुगतान",s_g:"गैस बिल भुगतान",s_w:"पानी बिल भुगतान",s_d:"दस्तावेज़ केंद्र",s_n:"सूचनाएँ और अपडेट",none:"कोई योजना नहीं मिली।",upload:"अपलोड",fname:"पूरा नाम",fmob:"मोबाइल नंबर",femail:"ईमेल पता",fpass:"पासवर्ड",fconf:"पासवर्ड की पुष्टि करें",save:"योजना सहेजें",saved:"सहेजी गई",apply:"आधिकारिक साइट पर आवेदन करें"},
gu:{schemes:"યોજનાઓ",bills:"બિલ ચુકવણી",faq:"પ્રશ્નો",access:"સુલભતા",login:"લૉગિન",register:"નોંધણી",logout:"લૉગઆઉટ",h1:"તમારા સરકારી લાભ, એક જ સ્થળે.",sub:"સરકારી યોજનાઓ શોધો, યુટિલિટી બિલ ભરો અને તમારા મહત્વના દસ્તાવેજો એક સરળ પ્લેટફોર્મ પરથી સંભાળો.",ph:"સરકારી યોજનાઓ, સેવાઓ અને લાભ શોધો...",explore:"યોજનાઓ જુઓ",regnow:"હમણાં નોંધણી કરો",s_y:"સરકારી યોજનાઓ",s_e:"વીજળી બિલ ચુકવણી",s_g:"ગેસ બિલ ચુકવણી",s_w:"પાણી બિલ ચુકવણી",s_d:"દસ્તાવેજ કેન્દ્ર",s_n:"સૂચનાઓ અને અપડેટ",none:"કોઈ યોજના મળી નથી.",upload:"અપલોડ",fname:"પૂરું નામ",fmob:"મોબાઇલ નંબર",femail:"ઈમેઈલ",fpass:"પાસવર્ડ",fconf:"પાસવર્ડ ખાતરી",save:"યોજના સાચવો",saved:"સાચવેલ",apply:"સત્તાવાર સાઇટ પર અરજી કરો"}};
Object.assign(TR.en,{md_nav:"My Documents",md_title:"My Documents",md_banner:"Link with Aadhaar OTP and keep your documents in one safe place.",md_sub:"Verify with your Aadhaar number and OTP. Your linked documents are saved here as scanned copies.",md_aad:"Aadhaar number",md_consent:"I agree to fetch my linked documents. I understand this is a demonstration.",md_send:"Send OTP",md_otp:"Enter the 6-digit OTP",md_verify:"Verify and fetch documents",md_resend:"Resend OTP",md_fetching:"Fetching your linked documents",md_linked:"Linked with Aadhaar",md_refresh:"Refresh",md_unlink:"Unlink",md_view:"View",md_print:"Print / Save PDF",md_del:"Remove",md_back:"Change number"});
Object.assign(TR.hi,{md_nav:"मेरे दस्तावेज़",md_title:"मेरे दस्तावेज़",md_banner:"आधार OTP से जुड़ें और अपने दस्तावेज़ एक सुरक्षित स्थान पर रखें।",md_sub:"अपने आधार नंबर और OTP से सत्यापित करें। आपके जुड़े दस्तावेज़ यहाँ स्कैन प्रति के रूप में सहेजे जाते हैं।",md_aad:"आधार नंबर",md_consent:"मैं अपने जुड़े दस्तावेज़ प्राप्त करने की सहमति देता/देती हूँ। मैं समझता/समझती हूँ कि यह एक डेमो है।",md_send:"OTP भेजें",md_otp:"6 अंकों का OTP दर्ज करें",md_verify:"सत्यापित करें और दस्तावेज़ लाएँ",md_resend:"OTP दोबारा भेजें",md_fetching:"आपके जुड़े दस्तावेज़ लाए जा रहे हैं",md_linked:"आधार से जुड़ा",md_refresh:"रीफ़्रेश",md_unlink:"अनलिंक करें",md_view:"देखें",md_print:"प्रिंट / PDF सहेजें",md_del:"हटाएँ",md_back:"नंबर बदलें"});
Object.assign(TR.gu,{md_nav:"મારા દસ્તાવેજો",md_title:"મારા દસ્તાવેજો",md_banner:"આધાર OTP થી જોડાઓ અને તમારા દસ્તાવેજો એક સુરક્ષિત જગ્યાએ રાખો.",md_sub:"તમારા આધાર નંબર અને OTP થી ચકાસો. તમારા જોડાયેલા દસ્તાવેજો અહીં સ્કેન નકલ તરીકે સચવાય છે.",md_aad:"આધાર નંબર",md_consent:"હું મારા જોડાયેલા દસ્તાવેજો મેળવવા સંમત છું. હું સમજું છું કે આ ડેમો છે.",md_send:"OTP મોકલો",md_otp:"6 અંકનો OTP દાખલ કરો",md_verify:"ચકાસો અને દસ્તાવેજો મેળવો",md_resend:"OTP ફરી મોકલો",md_fetching:"તમારા જોડાયેલા દસ્તાવેજો મેળવાઈ રહ્યા છે",md_linked:"આધાર સાથે જોડાયેલ",md_refresh:"રિફ્રેશ",md_unlink:"અનલિંક કરો",md_view:"જુઓ",md_print:"પ્રિન્ટ / PDF સાચવો",md_del:"દૂર કરો",md_back:"નંબર બદલો"});
Object.assign(TR.en,{md_man_title:"Added by me",md_man_sub:"Add documents that are not linked to Aadhaar, such as marksheets, degree and passport.",md_add:"Add document",md_save:"Save document"});
Object.assign(TR.hi,{md_man_title:"मेरे द्वारा जोड़े गए",md_man_sub:"आधार से न जुड़े दस्तावेज़ जोड़ें, जैसे मार्कशीट, डिग्री और पासपोर्ट।",md_add:"दस्तावेज़ जोड़ें",md_save:"दस्तावेज़ सहेजें"});
Object.assign(TR.gu,{md_man_title:"મેં ઉમેરેલા",md_man_sub:"આધાર સાથે ન જોડાયેલા દસ્તાવેજો ઉમેરો, જેમ કે માર્કશીટ, ડિગ્રી અને પાસપોર્ટ.",md_add:"દસ્તાવેજ ઉમેરો",md_save:"દસ્તાવેજ સાચવો"});
let L="en";try{L=localStorage.getItem("lang")||"en"}catch(e){}const t=k=>(TR[L]&&TR[L][k])||TR.en[k]||k;
const CATS=["Education","Agriculture","Women Empowerment","Health","Employment","Housing","Business and Entrepreneurship","Senior Citizens","Financial Assistance","Social Welfare"];
// SAMPLE data. Set v:true only after checking an entry against its official site.
const S=[{id:1,n:"PM-KISAN",nl:{hi:"पीएम-किसान",gu:"પીએમ-કિસાન"},c:"Agriculture",w:"farmer",u:"https://pmkisan.gov.in",d:"Income support for farmer families.",v:false},
{id:2,n:"Ayushman Bharat PM-JAY",nl:{hi:"आयुष्मान भारत",gu:"આયુષ્માન ભારત"},c:"Health",w:"",u:"https://pmjay.gov.in",d:"Health cover for eligible families.",v:false},
{id:3,n:"National Scholarship Portal",nl:{hi:"राष्ट्रीय छात्रवृत्ति पोर्टल",gu:"રાષ્ટ્રીય શિષ્યવૃત્તિ પોર્ટલ"},c:"Education",w:"student",u:"https://scholarships.gov.in",d:"Gateway for central and state scholarships.",v:false},
{id:4,n:"Sample Senior Citizen Pension",nl:{hi:"वरिष्ठ नागरिक पेंशन (नमूना)",gu:"વરિષ્ઠ નાગરિક પેન્શન (નમૂનો)"},c:"Senior Citizens",w:"senior",u:"https://www.india.gov.in",d:"Demonstration entry. Replace with a verified scheme.",v:false},
{id:5,n:"Sample Women Entrepreneur Loan",nl:{hi:"महिला उद्यमी ऋण (नमूना)",gu:"મહિલા ઉદ્યમી લોન (નમૂનો)"},c:"Women Empowerment",w:"woman",u:"https://www.india.gov.in",d:"Demonstration entry. Replace with a verified scheme.",v:false}];
const PROV={Electricity:["Sample Electricity Board"],Gas:["Sample Gas Company"],Water:["Sample Municipal Water"]};
const NOTES=["New scheme added: Sample Women Entrepreneur Loan","Reminder: keep your Aadhaar and bank passbook uploaded","Announcement: this portal is a demonstration"];
const sname=s=>s.nl[L]||s.n;
function toast(m){$("tb").textContent=m;bootstrap.Toast.getOrCreateInstance($("toast")).show()}
function go(id){$(id).scrollIntoView({behavior:"smooth"})}
function applyLang(){document.documentElement.lang=L;document.documentElement.dir=RTL.includes(L)?"rtl":"ltr";
 document.querySelectorAll("[data-i]").forEach(e=>{e.innerHTML=(e.dataset.ic?'<i class="bi '+e.dataset.ic+' me-2"></i>':"")+esc(t(e.dataset.i))});
 $("hq").placeholder=t("ph");$("q").placeholder=t("ph");$("lang").value=L;
 $("cat").innerHTML='<option value="">All categories</option>'+CATS.map(c=>`<option>${c}</option>`).join("");render();
 if(L!=="en"&&!TR[L])toast("Full translation for this language is pending. English shown for missing text.")}
$("lang").innerHTML=LANGS.map(l=>`<option value="${l[0]}">${l[1]}</option>`).join("");
$("lang").onchange=e=>{L=e.target.value;try{localStorage.setItem("lang",L)}catch(e){};if(user())saveUser({lang:L});applyLang();if(md.step!=="fetch")mdDraw();mdManDraw()};
function render(){const q=$("q").value.trim().toLowerCase(),c=$("cat").value,w=$("who").value;
 const r=S.filter(s=>(!c||s.c===c)&&(!w||s.w===w)&&(!q||(s.n+" "+Object.values(s.nl).join(" ")).toLowerCase().includes(q)));
 $("list").innerHTML=r.map(s=>`<div class="col-md-6 col-lg-4"><div class="card-ym scard h-100 d-flex flex-column"><div class="d-flex justify-content-between align-items-start mb-3"><span class="ico"><i class="bi ${CI[s.c]||'bi-bank'}"></i></span><span class="badge ${s.v?"tag-v":"tag-s"} ">${s.v?"Verified":"Sample data"}</span></div><h5>${esc(sname(s))}</h5><p class="text-muted">${esc(s.d)}</p><small class="mb-3">${esc(s.c)}</small><button class="btn btn-grn mt-auto" onclick="openS(${s.id})">Details<i class="bi bi-arrow-right-circle ms-2"></i></button></div></div>`).join("");
 $("empty").classList.toggle("d-none",r.length>0);
 const rv=LS("recent",[]).map(i=>S.find(s=>s.id===i)).filter(Boolean);$("recent").innerHTML=rv.length?"Recently viewed: "+rv.map(s=>esc(sname(s))).join(", "):""}
const CI={"Education":"bi-book","Agriculture":"bi-flower1","Women Empowerment":"bi-gender-female","Health":"bi-heart-pulse","Employment":"bi-briefcase","Housing":"bi-house","Business and Entrepreneurship":"bi-shop","Senior Citizens":"bi-person-heart","Financial Assistance":"bi-cash-coin","Social Welfare":"bi-people"};
const esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let cur=null;
function openS(id){cur=S.find(s=>s.id===id);SV("recent",[id,...LS("recent",[]).filter(x=>x!==id)].slice(0,5));
 $("sT").textContent=sname(cur);$("sB").innerHTML=`<p>${esc(cur.d)}</p><p class="small text-muted">Benefits, eligibility, required documents and application steps: see the official site. ${cur.v?"":"This entry is sample data."}</p><p><b>Category:</b> ${esc(cur.c)}</p>`;
 $("sApply").href=cur.u;$("sApply").innerHTML='<i class="bi bi-box-arrow-up-right me-2"></i>'+esc(t("apply"));setSave();bootstrap.Modal.getOrCreateInstance($("sM")).show();render()}
function setSave(){const sv=LS("saved",[]).includes(cur.id);$("sSave").innerHTML=(sv?'<i class="bi bi-bookmark-check-fill me-2"></i>':'<i class="bi bi-bookmark me-2"></i>')+esc(sv?t("saved"):t("save"));$("sSave").onclick=()=>{const a=LS("saved",[]);SV("saved",sv?a.filter(x=>x!==cur.id):[...a,cur.id]);setSave()}}
function heroSearch(){$("q").value=$("hq").value;render();go("schemes")}
$("hq").onkeydown=e=>{if(e.key==="Enter")heroSearch()};
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!SR)$("mic").style.display="none";else $("mic").onclick=()=>{const r=new SR();r.lang=L+"-IN";r.onresult=e=>{$("hq").value=e.results[0][0].transcript;heroSearch()};r.start()};
$("acc").onclick=()=>{const on=document.body.classList.toggle("access");$("acc").setAttribute("aria-pressed",on)};
// Bills (demo)
let bt="";
function openBill(type){bt=type;$("bT").textContent=type+" bill";$("bP").innerHTML=PROV[type].map(p=>`<option>${p}</option>`).join("");$("bE").textContent="";bootstrap.Modal.getOrCreateInstance($("bM")).show()}
function pay(){const c=$("bC").value.trim(),a=parseFloat($("bA").value);
 if(!/^\d{6,14}$/.test(c)){$("bE").textContent="Enter a 6 to 14 digit consumer number.";return}
 if(!(a>0)){$("bE").textContent="Enter a valid amount.";return}
 const h=LS("pay",[]);h.unshift({id:"DEMO"+Date.now().toString().slice(-8),type:bt,prov:$("bP").value,c,a,m:$("bM2").value,d:new Date().toLocaleString(),s:"Demo (not a real payment)"});SV("pay",h);
 bootstrap.Modal.getInstance($("bM")).hide();hist();toast("Demo payment recorded. Receipt available below.")}
function hist(){const h=LS("pay",[]);$("hist").innerHTML=h.length?`<table class="table"><thead><tr><th>ID</th><th>Utility</th><th>₹</th><th>Status</th><th></th></tr></thead><tbody>${h.map((p,i)=>`<tr><td>${p.id}</td><td>${p.type}</td><td>${p.a}</td><td>${p.s}</td><td><button class="btn btn-sm btn-outline-secondary" onclick="receipt(${i})"><i class="bi bi-file-earmark-pdf me-1"></i>PDF receipt</button></td></tr>`).join("")}</tbody></table>`:`<p class="text-muted">No payments yet. Pay a bill to see it here.</p>`}
function receipt(i){const p=LS("pay",[])[i];$("rcpt").innerHTML=`<h2>YOJNA MITRA – Payment receipt</h2><p><b>${p.s}</b></p><p>Receipt: ${p.id}<br>Utility: ${p.type} (${esc(p.prov)})<br>Consumer no.: ${esc(p.c)}<br>Amount: ₹${p.a}<br>Method: ${p.m}<br>Date: ${p.d}</p>`;window.print()}
// Documents (demo, browser only)
function upDoc(){const f=$("dfile").files[0];if(!f)return toast("Choose a file first.");
 if(!/\.(pdf|jpe?g|png)$/i.test(f.name))return toast("Only PDF, JPG or PNG files are allowed.");if(f.size>2097152)return toast("File is larger than 2 MB.");
 const r=new FileReader();r.onload=()=>{const d=LS("docs",[]);d.push({cat:$("dcat").value,name:f.name,url:r.result});try{localStorage.setItem("docs",JSON.stringify(d))}catch(e){return toast("Browser storage is full.")}docs()};r.readAsDataURL(f)}
function delDoc(i){const d=LS("docs",[])[i];if(!d)return;ask("Delete this document?",(d.cat||"Document")+": "+d.name,"Delete",()=>{const a=LS("docs",[]);a.splice(i,1);SV("docs",a);docs();toast("Document deleted.")})}
function docs(){const d=LS("docs",[]);$("dlist").innerHTML=d.length?d.map((x,i)=>`<div class="d-flex justify-content-between border-bottom py-2"><span><b>${esc(x.cat)}</b>: ${esc(x.name)}</span><span><a class="btn btn-sm btn-outline-secondary" href="${x.url}" target="_blank" rel="noopener"><i class="bi bi-eye me-1"></i>Preview</a> <a class="btn btn-sm btn-outline-secondary" href="${x.url}" download="${esc(x.name)}"><i class="bi bi-download me-1"></i>Download</a> <button class="btn btn-sm btn-outline-danger" onclick="delDoc(${i})"><i class="bi bi-trash me-1"></i>Delete</button></span></div>`).join(""):`<p class="text-muted">No documents yet. Choose a category and upload your first file.</p>`}
const NI=["bi-stars","bi-folder-check","bi-megaphone"];$("nlist").innerHTML=NOTES.map((n,i)=>`<div class="py-2 border-bottom"><i class="bi ${NI[i%3]} me-2"></i>${n}</div>`).join("");
// Auth (demo, browser only)
let mode="login";const user=()=>LS("session",null),saveUser=o=>{const u=LS("users",[]),s=user();const x=u.find(a=>a.email===s.email);Object.assign(x,o);SV("users",u)};
function authMode(m){mode=m;$("aE").textContent="";$("rg").style.display=$("rg2").style.display=m==="reg"?"":"none";$("aT").textContent=t(m==="reg"?"register":"login");$("aGo").textContent=t(m==="reg"?"register":"login")}
function doAuth(){const em=$("aEm").value.trim().toLowerCase(),p=$("aP").value,us=LS("users",[]),E=m=>$("aE").textContent=m;
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em))return E("Enter a valid email address.");
 if(mode==="reg"){if(!$("aN").value.trim())return E("Enter your full name.");if(!/^[6-9]\d{9}$/.test($("aM").value))return E("Enter a valid 10-digit mobile number.");
  if(p.length<8)return E("Password must be at least 8 characters.");if(p!==$("aP2").value)return E("Passwords do not match.");
  if(us.some(u=>u.email===em))return E("This email is already registered.");us.push({email:em,name:$("aN").value.trim(),pw:btoa(p),lang:L});SV("users",us);SV("session",{email:em,name:$("aN").value.trim()})}
 else{const u=us.find(u=>u.email===em&&u.pw===btoa(p));if(!u)return E("Invalid email or password.");SV("session",{email:em,name:u.name});if(u.lang){L=u.lang;try{localStorage.setItem("lang",L)}catch(e){}}}
 bootstrap.Modal.getInstance($("authM")).hide();who();applyLang();mdDraw()}
function who(){const s=user();$("guest").classList.toggle("d-none",!!s);$("usr").classList.toggle("d-none",!s);if(s)$("uname").textContent=s.name}
function logout(){localStorage.removeItem("session");who();if(md.step==="vault")mdDraw()}
// ===== My Documents (Aadhaar OTP vault) — DEMO =====
// No real UIDAI/DigiLocker call is made. The three functions in MDAPI are the only place to change
// when you connect a real backend (see notes). Only the LAST 4 digits of Aadhaar are ever stored.
const MDTYPES=[
 {k:"aadhaar",n:"Aadhaar Card",iss:"Unique Identification Authority of India",ac:"#b4452c",lbl:["Name","DOB","Gender","Address"]},
 {k:"pan",n:"PAN Card",iss:"Income Tax Department",ac:"#1f4e8c",lbl:["Name","Father","DOB","PAN"]},
 {k:"dl",n:"Driving Licence",iss:"Transport Department, Gujarat",ac:"#2c6e49",lbl:["Name","DOB","Class","Valid till"]},
 {k:"voter",n:"Voter ID (EPIC)",iss:"Election Commission of India",ac:"#6a3d8f",lbl:["Name","Father","DOB","Part no."]},
 {k:"ration",n:"Ration Card",iss:"Food & Civil Supplies, Gujarat",ac:"#8a5a00",lbl:["Head","Members","Category","Shop no."]},
 {k:"mark",n:"Class X Marksheet",iss:"Board of Secondary Education",ac:"#445a6e",lbl:["Name","Seat no.","Year","Result"]}];
const MDVAL=(k,nm,l4)=>({aadhaar:[nm,"01/01/1990","—","Sample Address, Gujarat"],pan:[nm,"SAMPLE FATHER","01/01/1990","ABCDE1234F"],dl:[nm,"01/01/1990","LMV, MCWG","01/01/2040"],voter:[nm,"SAMPLE FATHER","01/01/1990","123"],ration:[nm,"4","PHH","SAMPLE-"+l4],mark:[nm,"A"+l4+"07","2006","PASS"]}[k]);
const MDNUM=(k,l4)=>({aadhaar:"XXXX XXXX "+l4,pan:"ABCDE1234F",dl:"GJ00 2020 000"+l4,voter:"GJX"+l4+"0000",ration:"RC-"+l4+"-0001",mark:"SEAT A"+l4+"07"}[k]);
const MDAPI={ // replace these with real backend calls (Promise-based)
 sendOtp:(aadhaar)=>new Promise(r=>setTimeout(()=>{const a=new Uint32Array(1);crypto.getRandomValues(a);r(String(a[0]%1000000).padStart(6,"0"))},600)),
 verifyOtp:(sent,got)=>Promise.resolve(sent===got),
 fetchDocs:(aadhaar)=>Promise.resolve(MDTYPES.map(d=>d.k))};
let md={step:"aadhaar",otp:"",tries:0,l4:"",cd:0,tm:null};
const mdV=()=>LS("vault",null);
function mdCard(d,vals,num,o){o=o||{};
 const body=o.img?`<img class="up" src="${o.img}" alt="${esc(d.n)}">`:`<div class="hd"><span>${esc(d.n).toUpperCase()}</span><small>${esc(d.iss)}</small></div>
 <div class="bd"><div class="ph"><svg viewBox="0 0 40 50"><circle cx="20" cy="17" r="9"/><path d="M3 50c0-14 8-20 17-20s17 6 17 20z"/></svg></div>
 <div class="fl">${d.lbl.map((l,i)=>`<div><b>${esc(l)}</b><span>${vals[i]}</span></div>`).join("")}</div></div>
 <div class="ft"><span>${num}</span><i class="qr"></i></div>`;
 return `<div class="scan${o.real?" real":""}" style="--ac:${d.ac};--r:${(d.k.length%3-1)*.7}deg"><div class="tilt"></div>${body}</div>`}
function mdFace(d,l4){const nm=((user()&&user().name)||"Demo Holder").toUpperCase();return mdCard(d,MDVAL(d.k,esc(nm),l4),MDNUM(d.k,l4))}
function mdBar(n){return `<div class="mdsteps" aria-hidden="true">${[1,2,3].map(i=>`<span class="${i<=n?"on":""}"></span>`).join("")}</div>`}
function mdDraw(){const B=$("mdBox");let h="";
 if(md.step==="aadhaar"){h=mdBar(1)+`<label class="form-label" for="mdA"><i class="bi bi-shield-lock me-2"></i>${esc(t("md_aad"))}</label>
  <input id="mdA" class="form-control aadin mb-2" inputmode="numeric" autocomplete="off" maxlength="14" placeholder="XXXX XXXX XXXX">
  <div class="form-check mb-3"><input class="form-check-input" type="checkbox" id="mdC"><label class="form-check-label small" for="mdC">${esc(t("md_consent"))}</label></div>
  <div class="text-danger small mb-2" id="mdE" role="alert"></div><button class="btn btn-grn w-100" id="mdS" onclick="mdSend()"><i class="bi bi-phone me-2"></i>${esc(t("md_send"))}</button>
  <div class="demohint mt-3"><i class="bi bi-info-circle me-1"></i>Demo mode: no real Aadhaar check or SMS happens, and the documents shown are <b>sample</b> scans. Only the last 4 digits are kept in this browser.</div>`}
 else if(md.step==="otp"){h=mdBar(2)+`<p class="text-center mb-2">${esc(t("md_otp"))}<br><small class="text-muted">Aadhaar XXXX XXXX ${md.l4}</small></p>
  <div class="otp my-3" id="mdO">${[0,1,2,3,4,5].map(i=>`<input inputmode="numeric" maxlength="1" aria-label="Digit ${i+1}" autocomplete="${i?"off":"one-time-code"}">`).join("")}</div>
  <div class="demohint text-center mb-3">Demo OTP (no SMS is sent): <b style="letter-spacing:.2em">${md.otp}</b></div>
  <div class="text-danger small text-center mb-2" id="mdE" role="alert"></div>
  <button class="btn btn-grn w-100 mb-2" onclick="mdVerify()"><i class="bi bi-shield-check me-2"></i>${esc(t("md_verify"))}</button>
  <div class="d-flex justify-content-between"><button class="btn btn-sm btn-line" onclick="md.step='aadhaar';mdDraw()">${esc(t("md_back"))}</button><button class="btn btn-sm btn-line" id="mdR" onclick="mdSend(1)"></button></div>`;
  B.innerHTML=h;mdOtpWire();mdTick();return}
 else if(md.step==="fetch"){h=mdBar(3)+`<h5 class="mb-3">${esc(t("md_fetching"))}</h5>`+MDTYPES.map(d=>`<div class="fetchrow" id="fr_${d.k}"><span class="st"><span class="spin"></span></span><span>${d.n}</span></div>`).join("")}
 else{const v=mdV();if(!v){md.step="aadhaar";return mdDraw()}
  h=`<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3"><div><span class="badge tag-v"><i class="bi bi-patch-check me-1"></i>${esc(t("md_linked"))}</span><div class="fw-bold mt-1">XXXX XXXX ${v.l4}</div><small class="text-muted">${v.docs.length} documents · ${esc(v.at)}</small></div>
  <div class="d-flex gap-2"><button class="btn btn-sm btn-line" onclick="mdRefresh()"><i class="bi bi-arrow-repeat me-1"></i>${esc(t("md_refresh"))}</button><button class="btn btn-sm btn-line text-danger" onclick="mdUnlink()"><i class="bi bi-trash me-1"></i>${esc(t("md_unlink"))}</button></div></div>
  <div class="vgrid">${v.docs.map(k=>{const d=MDTYPES.find(x=>x.k===k);return `<button class="vitem" onclick="mdOpen('${k}')" aria-label="${esc(t("md_view"))} ${d.n}">${mdFace(d,v.l4)}<div class="vcap"><span>${d.n}</span><i class="bi bi-eye"></i></div></button>`}).join("")||'<p class="text-muted">No documents.</p>'}</div>`}
 B.innerHTML=h;
 if(md.step==="aadhaar"){const a=$("mdA");a.oninput=()=>{const d=a.value.replace(/\D/g,"").slice(0,12);a.value=d.replace(/(\d{4})(?=\d)/g,"$1 ")};a.onkeydown=e=>{if(e.key==="Enter")mdSend()}}}
function mdOtpWire(){const ins=[...document.querySelectorAll("#mdO input")];ins[0].focus();
 ins.forEach((el,i)=>{el.oninput=()=>{el.value=el.value.replace(/\D/g,"");if(el.value&&ins[i+1])ins[i+1].focus()};
  el.onkeydown=e=>{if(e.key==="Backspace"&&!el.value&&ins[i-1])ins[i-1].focus();if(e.key==="Enter")mdVerify()};
  el.onpaste=e=>{const p=(e.clipboardData.getData("text")||"").replace(/\D/g,"").slice(0,6);if(!p)return;e.preventDefault();p.split("").forEach((c,j)=>ins[j]&&(ins[j].value=c));(ins[Math.min(p.length,5)]).focus()}})}
function mdTick(){clearInterval(md.tm);const b=$("mdR");if(!b)return;const f=()=>{const r=Math.max(0,Math.ceil((md.cd-Date.now())/1000));b.disabled=r>0;b.textContent=r>0?t("md_resend")+" ("+r+"s)":t("md_resend");if(r<=0)clearInterval(md.tm)};f();md.tm=setInterval(f,500)}
async function mdSend(again){const E=m=>{const e=$("mdE");if(e)e.textContent=m};
 if(!again){const raw=($("mdA").value||"").replace(/\D/g,"");
  if(!/^[2-9]\d{11}$/.test(raw))return E("Enter a valid 12-digit Aadhaar number (it cannot start with 0 or 1).");
  if(!$("mdC").checked)return E("Please tick the consent box to continue.");
  md.l4=raw.slice(-4);$("mdA").value=""}
 try{md.otp=await MDAPI.sendOtp(md.l4)}catch(e){return E("Could not send OTP. Try again.")}
 md.step="otp";md.tries=0;md.cd=Date.now()+30000;mdDraw();toast("OTP sent (demo).")}
async function mdVerify(){const got=[...document.querySelectorAll("#mdO input")].map(i=>i.value).join(""),E=m=>$("mdE").textContent=m;
 if(got.length<6)return E("Enter all 6 digits.");
 if(!(await MDAPI.verifyOtp(md.otp,got))){md.tries++;if(md.tries>=3){md.step="aadhaar";md.otp="";mdDraw();return $("mdE").textContent="Too many wrong attempts. Please start again."}
  document.querySelectorAll("#mdO input").forEach(i=>i.value="");document.querySelector("#mdO input").focus();return E("Wrong OTP. "+(3-md.tries)+" attempt(s) left.")}
 md.otp="";mdFetch()}
async function mdFetch(){md.step="fetch";mdDraw();const keys=await MDAPI.fetchDocs(md.l4);
 for(const k of keys){await new Promise(r=>setTimeout(r,matchMedia("(prefers-reduced-motion: reduce)").matches?0:650));const r=$("fr_"+k);if(r){r.classList.add("on");r.firstChild.innerHTML='<i class="bi bi-check-circle-fill"></i>'}}
 await new Promise(r=>setTimeout(r,500));SV("vault",{l4:md.l4,docs:keys,at:new Date().toLocaleString()});md.step="vault";mdDraw();toast("Documents saved to My Documents.")}
function mdRefresh(){md.l4=mdV().l4;mdFetch()}
function mdUnlink(){ask("Unlink Aadhaar?","The fetched documents will be removed from this browser. Documents you added yourself will stay.","Unlink",()=>{SV("vault",null);try{localStorage.removeItem("vault")}catch(e){}md.step="aadhaar";md.otp="";md.l4="";mdDraw();toast("Aadhaar unlinked. Fetched documents removed.")})}
function ask(title,msg,label,fn){$("cfT").textContent=title;$("cfP").textContent=msg;const ok=$("cfOk");ok.textContent=label;
 ok.onclick=()=>{bootstrap.Modal.getOrCreateInstance($("cfM")).hide();try{fn()}catch(e){console.error(e);toast("Something went wrong. Please try again.")}};
 bootstrap.Modal.getOrCreateInstance($("cfM")).show()}
function mdShow(title,face,del,pdf){$("dvT").textContent=title;
 $("dvB").innerHTML=face+(pdf?`<a class="btn btn-sm btn-line mt-3" href="${pdf}" download="${esc(title)}.pdf"><i class="bi bi-file-earmark-pdf me-2"></i>Download attached PDF</a>`:"");
 $("dvP").innerHTML='<i class="bi bi-download me-2"></i>'+esc(t("md_print"));$("dvP").onclick=()=>{$("rcpt").innerHTML=face;window.print()};
 $("dvD").innerHTML='<i class="bi bi-trash me-2"></i>'+esc(t("md_del"));
 $("dvD").onclick=()=>{const m=$("dvM");m.addEventListener("hidden.bs.modal",()=>ask("Remove "+title+"?","This document will be removed from this browser.","Remove",()=>{del();toast(title+" removed.")}),{once:true});bootstrap.Modal.getOrCreateInstance(m).hide()};
 bootstrap.Modal.getOrCreateInstance($("dvM")).show()}
function mdOpen(k){const d=MDTYPES.find(x=>x.k===k),v=mdV();
 mdShow(d.n,mdFace(d,v.l4),()=>{const x=mdV();x.docs=x.docs.filter(q=>q!==k);SV("vault",x);mdDraw()})}
// ----- Manual documents (added by the user) -----
// f: [label, kind]  kind: "" text | "num" = main document number | "date" | "year"
const MANT=[
 {k:"m10",n:"10th Marksheet",iss:"Secondary School Certificate",ac:"#445a6e",f:[["Name",""],["Board",""],["Seat no.","num"],["Year","year"],["Result %",""]]},
 {k:"m12",n:"12th Marksheet",iss:"Higher Secondary Certificate",ac:"#3b6a62",f:[["Name",""],["Board",""],["Seat no.","num"],["Year","year"],["Result %",""]]},
 {k:"deg",n:"College Degree",iss:"Degree Certificate",ac:"#7a3b4e",f:[["Name",""],["Degree",""],["University",""],["Enrol. no.","num"],["Year","year"]]},
 {k:"pp",n:"Passport",iss:"Republic of India",ac:"#1a2f5a",f:[["Name",""],["Passport no.","num"],["DOB","date"],["Issued at",""],["Expiry","date"]]}];
const mdDt=v=>/^\d{4}-\d{2}-\d{2}$/.test(v)?v.split("-").reverse().join("/"):v;
const mdImg=f=>f&&/^data:image\/(png|jpeg);base64,[A-Za-z0-9+\/=]+$/.test(f.u)&&f.t==="img"?f.u:null;
const mdPdf=f=>f&&/^data:application\/pdf;base64,[A-Za-z0-9+\/=]+$/.test(f.u)&&f.t==="pdf"?f.u:null;
function mdManFace(m){const d=MANT.find(x=>x.k===m.k),vals=m.v.map((x,i)=>esc((d.f[i][1]==="date"?mdDt(x):x).toUpperCase())),ni=d.f.findIndex(q=>q[1]==="num");
 const dd={k:d.k,n:d.n,iss:d.iss,ac:d.ac,lbl:d.f.map(q=>q[0]).filter((_,i)=>i!==ni)},vs=vals.filter((_,i)=>i!==ni);
 return mdCard(dd,vs,vals[ni],{real:1,img:mdImg(m.file)})}
function mdManDraw(){const list=LS("mdocs",[]).filter(m=>MANT.some(d=>d.k===m.k));
 $("mdMan").innerHTML=`<div class="d-flex flex-wrap justify-content-between align-items-center gap-2"><h5 class="mb-0"><i class="bi bi-folder2-open me-2"></i>${esc(t("md_man_title"))}</h5><button class="btn btn-sm btn-saf" onclick="mdAdd()"><i class="bi bi-cloud-upload me-1"></i>${esc(t("md_add"))}</button></div>
 <p class="text-muted small mb-0 mt-1">${esc(t("md_man_sub"))}</p>
 <div class="mmchips">${MANT.map(d=>`<button class="btn btn-sm btn-line" onclick="mdAdd('${d.k}')">+ ${d.n}</button>`).join("")}</div>
 ${list.length?`<div class="vgrid">${list.map(m=>{const d=MANT.find(x=>x.k===m.k);return `<button class="vitem" onclick="mdOpenM('${esc(m.id)}')" aria-label="${esc(t("md_view"))} ${d.n}">${mdManFace(m)}<div class="vcap"><span>${d.n}</span><i class="bi bi-eye"></i></div></button>`}).join("")}</div>`:`<p class="text-muted mb-0">No documents added yet.</p>`}`}
function mdOpenM(id){const m=LS("mdocs",[]).find(x=>x.id===id);if(!m)return;const d=MANT.find(x=>x.k===m.k);
 mdShow(d.n,mdManFace(m),()=>{SV("mdocs",LS("mdocs",[]).filter(x=>x.id!==id));mdManDraw()},mdPdf(m.file))}
function mmFields(){const d=MANT.find(x=>x.k===$("mmT").value),nm=(user()&&user().name)||"";
 $("mmF").innerHTML=d.f.map((q,i)=>`<label class="form-label mt-2" for="mmf${i}">${q[0]}${i<1||q[1]==="num"?" *":""}</label><input id="mmf${i}" class="form-control" ${q[1]==="date"?'type="date"':q[1]==="year"?'inputmode="numeric" maxlength="4" placeholder="YYYY"':'type="text" maxlength="60"'} value="${i===0?esc(nm):""}">`).join("")}
function mdAdd(k){$("mmT").innerHTML=MANT.map(d=>`<option value="${d.k}">${d.n}</option>`).join("");if(k)$("mmT").value=k;$("mmT").onchange=mmFields;mmFields();
 $("mmFile").value="";$("mmE").textContent="";$("mmS").textContent=t("md_save");bootstrap.Modal.getOrCreateInstance($("mmM")).show()}
function mmSave(){const d=MANT.find(x=>x.k===$("mmT").value),E=m=>$("mmE").textContent=m,v=d.f.map((q,i)=>$("mmf"+i).value.trim());
 if(!v[0])return E("Enter the holder's name.");
 for(let i=0;i<d.f.length;i++){const kd=d.f[i][1];
  if(kd==="num"){if(!v[i])return E("Enter the "+d.f[i][0].toLowerCase()+".");if(!/^[A-Za-z0-9\/\- ]{3,30}$/.test(v[i]))return E("Document number can have letters, digits, space, - and / only (3 to 30 characters).");
   if(d.k==="pp"&&!/^[A-Za-z][0-9]{7}$/.test(v[i]))return E("Passport number looks like A1234567 (1 letter and 7 digits).")}
  if(kd==="year"&&v[i]&&!/^(19|20)\d{2}$/.test(v[i]))return E("Enter a valid 4-digit year.")}
 const f=$("mmFile").files[0],fin=file=>{const list=LS("mdocs",[]);list.unshift({id:Date.now().toString(36),k:d.k,v,file});
  try{localStorage.setItem("mdocs",JSON.stringify(list))}catch(e){return E("Browser storage is full. Try a smaller file or remove something.")}
  bootstrap.Modal.getInstance($("mmM")).hide();mdManDraw();toast(d.n+" saved.")};
 if(!f)return fin(null);
 const ty=/\.pdf$/i.test(f.name)?"pdf":/\.(jpe?g|png)$/i.test(f.name)?"img":"";if(!ty)return E("Only PDF, JPG or PNG files are allowed.");if(f.size>1572864)return E("File is larger than 1.5 MB.");
 const r=new FileReader();r.onload=()=>fin({n:f.name,t:ty,u:r.result});r.onerror=()=>E("Could not read the file.");r.readAsDataURL(f)}
md.step=mdV()?"vault":"aadhaar";
who();hist();docs();applyLang();mdDraw();mdManDraw();

(function(){const g=document.getElementById("chakra");if(!g)return;let s="";for(let i=0;i<24;i++){const a=i*Math.PI/12;s+=`<line x1="${200+30*Math.cos(a)}" y1="${200+30*Math.sin(a)}" x2="${200+150*Math.cos(a)}" y2="${200+150*Math.sin(a)}"/>`}g.innerHTML=s})();
(function(){const h=document.documentElement,bs=document.querySelectorAll("#themeseg button");function ap(t){h.dataset.theme=t;h.dataset.bsTheme=t;bs.forEach(b=>{const on=b.dataset.t===t;b.setAttribute("aria-pressed",on);b.classList.toggle("on",on)})}ap(h.dataset.theme||"light");bs.forEach(b=>b.onclick=()=>{ap(b.dataset.t);try{localStorage.setItem("theme",b.dataset.t)}catch(e){}})})();
(function(){const svg=document.getElementById("flag"),g=document.getElementById("fg");if(!svg||!g)return;
const NS="http://www.w3.org/2000/svg",W=260,H=170,N=52,A=9,K=2*Math.PI/150,SP=2.6,mk=(n,a)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);return e};
const cols=["#FF9933","#FFFFFF","#138808"],bands=cols.map(c=>g.appendChild(mk("path",{fill:c}))),sh=[];
for(let i=0;i<N;i++)sh.push(g.appendChild(mk("path",{})));
g.appendChild(mk("rect",{x:0,y:H/3,width:W,height:.7,fill:"#e3e9f1"}));
const ch=g.appendChild(mk("g",{}));ch.appendChild(mk("circle",{r:24,fill:"none",stroke:"#000080","stroke-width":1.6}));ch.appendChild(mk("circle",{r:3.4,fill:"#000080"}));
for(let i=0;i<24;i++){const a=i*Math.PI/12,c=Math.cos(a),s=Math.sin(a);ch.appendChild(mk("line",{x1:5*c,y1:5*s,x2:23*c,y2:23*s,stroke:"#000080","stroke-width":1}))}
const off=(x,t)=>A*(.15+x/W)*Math.sin(K*x-SP*t),f=v=>v.toFixed(1);
function frame(t){const p=[];for(let i=0;i<=N;i++){const x=i*W/N;p.push([x,off(x,t)])}
 bands.forEach((b,k)=>{const y0=k*H/3,y1=(k+1)*H/3;b.setAttribute("d","M"+p.map(q=>f(q[0])+","+f(y0+q[1])).join("L")+"L"+p.slice().reverse().map(q=>f(q[0])+","+f(y1+q[1])).join("L")+"Z")});
 for(let i=0;i<N;i++){const a=p[i],b=p[i+1],sl=b[1]-a[1];sh[i].setAttribute("d","M"+f(a[0])+","+f(a[1])+"L"+f(b[0])+","+f(b[1])+"L"+f(b[0])+","+f(H+b[1])+"L"+f(a[0])+","+f(H+a[1])+"Z");sh[i].setAttribute("fill",sl>0?"#000":"#fff");sh[i].setAttribute("fill-opacity",Math.min(.3,Math.abs(sl)*.55).toFixed(3))}
 const cx=W/2,sl=(off(cx+2,t)-off(cx-2,t))/4;ch.setAttribute("transform","translate("+cx+" "+f(H/2+off(cx,t))+") skewY("+f(Math.atan(sl)*180/Math.PI)+")")}
if(matchMedia("(prefers-reduced-motion: reduce)").matches){frame(0);return}
(function loop(ms){frame(ms/1000);requestAnimationFrame(loop)})(0);})();

/* ===== YOJNA MITRA 3D EXPERIENCE LAYER (visual only, app logic untouched) ===== */
(function(){
"use strict";
const root=document.documentElement,body=document.body;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const touch=matchMedia("(hover:none)").matches;
const mobile=innerWidth<768;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ---------- colour palette engine: hues drift with scroll position + time ---------- */
const KF=[[0,[28,130,215]],[.25,[335,160,255]],[.5,[170,30,285]],[.75,[255,340,45]],[1,[28,130,215]]];
function palette(p){
  for(let i=0;i<KF.length-1;i++){
    const a=KF[i],b=KF[i+1];
    if(p<=b[0]){const k=(p-a[0])/(b[0]-a[0]),e=k*k*(3-2*k);return a[1].map((v,j)=>v+(b[1][j]-v)*e)}
  }
  return KF[KF.length-1][1].slice();
}
const cur=[28,130,215];
let scrollP=0,lastVar=0;
function readScroll(){const m=root.scrollHeight-innerHeight;scrollP=m>0?clamp(scrollY/m,0,1):0;
  const bar=document.getElementById("scrollbar3d");if(bar)bar.style.width=(scrollP*100)+"%"}
addEventListener("scroll",readScroll,{passive:true});addEventListener("resize",readScroll);readScroll();

function updatePalette(t){
  const tg=palette(scrollP);
  for(let i=0;i<3;i++){const goal=tg[i]+Math.sin(t*.25+i*2)*14;cur[i]+=(goal-cur[i])*.04}
  if(t-lastVar>.12){lastVar=t;
    root.style.setProperty("--h1",cur[0].toFixed(1));
    root.style.setProperty("--h2",cur[1].toFixed(1));
    root.style.setProperty("--h3",cur[2].toFixed(1));}
}

/* ---------- mouse ---------- */
let mx=0,my=0,smx=0,smy=0;
addEventListener("pointermove",e=>{mx=(e.clientX/innerWidth-.5)*2;my=(e.clientY/innerHeight-.5)*2},{passive:true});

/* ---------- Three.js background scene ---------- */
let renderer,scene,camera,pointsGroup,shapes=[],chakras=[],layers=[],lights=[],tex,isDark=false,running=true;
function initScene(){
  const host=document.getElementById("bg3d");
  if(!host||!window.THREE||reduce)return false;
  try{
    renderer=new THREE.WebGLRenderer({alpha:true,antialias:!mobile,powerPreference:"high-performance"});
  }catch(e){return false}
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,mobile?1.4:1.75));
  renderer.setSize(innerWidth,innerHeight);renderer.setClearColor(0x000000,0);
  host.appendChild(renderer.domElement);
  scene=new THREE.Scene();
  camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,100);camera.position.set(0,0,12);

  scene.add(new THREE.AmbientLight(0xffffff,.75));
  const l1=new THREE.PointLight(0xffffff,1.2,60);l1.position.set(7,6,9);
  const l2=new THREE.PointLight(0xffffff,1,60);l2.position.set(-9,-4,7);
  scene.add(l1,l2);lights=[l1,l2];

  // soft round sprite for particles
  const c=document.createElement("canvas");c.width=c.height=64;const g=c.getContext("2d");
  const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,"rgba(255,255,255,1)");gr.addColorStop(.35,"rgba(255,255,255,.55)");gr.addColorStop(1,"rgba(255,255,255,0)");
  g.fillStyle=gr;g.fillRect(0,0,64,64);tex=new THREE.CanvasTexture(c);

  // 3 coloured particle layers
  pointsGroup=new THREE.Group();scene.add(pointsGroup);
  const N=mobile?160:340;
  for(let s=0;s<3;s++){
    const pos=new Float32Array(N*3);
    for(let i=0;i<N;i++){pos[i*3]=(Math.random()-.5)*34;pos[i*3+1]=6-Math.random()*48;pos[i*3+2]=-12+Math.random()*18}
    const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.BufferAttribute(pos,3));
    const mat=new THREE.PointsMaterial({size:.34+s*.06,map:tex,transparent:true,depthWrite:false,opacity:.85});
    const pts=new THREE.Points(geo,mat);pointsGroup.add(pts);layers.push({mat,slot:s});
  }

  // floating geometric shapes
  const geos=[()=>new THREE.IcosahedronGeometry(1,0),()=>new THREE.OctahedronGeometry(1.1,0),()=>new THREE.TorusKnotGeometry(.7,.24,90,12),
              ()=>new THREE.TorusGeometry(.9,.28,12,40),()=>new THREE.DodecahedronGeometry(1,0),()=>new THREE.TetrahedronGeometry(1.2,0),()=>new THREE.SphereGeometry(.8,24,18)];
  const count=mobile?8:15;
  for(let i=0;i<count;i++){
    const slot=i%3,wire=i%2===0,geo=geos[i%geos.length]();
    const mat=wire?new THREE.MeshBasicMaterial({wireframe:true,transparent:true,opacity:.55})
                  :new THREE.MeshPhongMaterial({flatShading:true,transparent:true,opacity:.62,shininess:90});
    const m=new THREE.Mesh(geo,mat);
    const side=i%2?1:-1;
    m.position.set(side*(5+Math.random()*7),4-i*(36/count)-Math.random()*2,-7+Math.random()*8);
    const sc=.7+Math.random()*1.1;m.scale.setScalar(sc);
    m.rotation.set(Math.random()*6,Math.random()*6,0);
    scene.add(m);
    shapes.push({m,mat,slot,sx:.002+Math.random()*.008,sy:.003+Math.random()*.009,ph:Math.random()*6.28,by:m.position.y,amp:.4+Math.random()*.6});
  }

  // Ashoka Chakra in 3D (theme motif)
  function chakra(x,y,z,s){
    const grp=new THREE.Group(),mat=new THREE.MeshPhongMaterial({shininess:100,transparent:true,opacity:.7});
    grp.add(new THREE.Mesh(new THREE.TorusGeometry(2.4,.1,16,90),mat));
    grp.add(new THREE.Mesh(new THREE.SphereGeometry(.38,20,16),mat));
    for(let i=0;i<24;i++){const a=i*Math.PI/12,sp=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,2.0,6),mat);
      sp.position.set(Math.cos(a)*1.4,Math.sin(a)*1.4,0);sp.rotation.z=a-Math.PI/2;grp.add(sp)}
    grp.position.set(x,y,z);grp.scale.setScalar(s);scene.add(grp);chakras.push({g:grp,mat,y0:y});
  }
  chakra(mobile?4.5:8,1.5,-6,mobile?.7:1.15);
  chakra(mobile?-4.5:-8.5,-15,-7,1);
  chakra(mobile?4:9,-29,-6,1.2);

  setTheme();
  addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
  document.addEventListener("visibilitychange",()=>{running=!document.hidden;if(running)requestAnimationFrame(loop)});
  return true;
}
function setTheme(){
  isDark=root.dataset.theme==="dark";
  const blend=isDark?THREE.AdditiveBlending:THREE.NormalBlending;
  layers.forEach(l=>{l.mat.blending=blend;l.mat.opacity=isDark?.9:.75;l.mat.needsUpdate=true});
  shapes.forEach(s=>{s.mat.opacity=isDark?(s.mat.wireframe?.7:.55):(s.mat.wireframe?.5:.5);s.mat.needsUpdate=true});
}
new MutationObserver(()=>{if(renderer)setTheme()}).observe(root,{attributes:true,attributeFilter:["data-theme"]});

function slotColor(slot,target){
  const h=(((cur[slot]%360)+360)%360)/360;
  const l=isDark?[.6,.55,.65][slot]:[.52,.4,.5][slot];
  target.setHSL(h,isDark?.95:.9,l);
}
let T=0;
const heroart=document.querySelector(".heroart");
function loop(){
  if(!running)return;
  T+=.016;
  updatePalette(T);
  smx+=(mx-smx)*.05;smy+=(my-smy)*.05;
  if(renderer){
    camera.position.x=smx*1.3;
    const ty=-scrollP*34;camera.position.y+=(ty-smy*.8-camera.position.y)*.06;
    camera.lookAt(smx*.5,camera.position.y-smy*.3,0);
    shapes.forEach(s=>{
      s.m.rotation.x+=s.sx;s.m.rotation.y+=s.sy;
      s.m.position.y=s.by+Math.sin(T*.7+s.ph)*s.amp;
      slotColor(s.slot,s.mat.color);
    });
    chakras.forEach((c,i)=>{c.g.rotation.z+=.004*(i%2?-1:1);c.g.rotation.y=Math.sin(T*.35+i)*.7;slotColor(i%3,c.mat.color);if(c.mat.emissive)c.mat.emissive.copy(c.mat.color).multiplyScalar(.18)});
    layers.forEach(l=>slotColor(l.slot,l.mat.color));
    pointsGroup.rotation.y=Math.sin(T*.1)*.12;
    lights[0].color.setHSL((((cur[0]%360)+360)%360)/360,.9,.65);lights[1].color.setHSL((((cur[2]%360)+360)%360)/360,.9,.6);
    renderer.render(scene,camera);
  }
  if(heroart&&!touch&&!body.classList.contains("access"))
    heroart.style.transform="perspective(1000px) rotateY("+(smx*11).toFixed(2)+"deg) rotateX("+(-smy*8).toFixed(2)+"deg)";
  requestAnimationFrame(loop);
}

/* ---------- 3D tilt + glare on cards ---------- */
const TILT=".svc,.scard,.mdban,.step";
let lastEl=null;
function resetTilt(el){if(el){el.style.transform=""}}
if(!touch&&!reduce){
  document.addEventListener("pointermove",e=>{
    if(e.pointerType==="touch"||body.classList.contains("access"))return;
    const el=e.target.closest&&e.target.closest(TILT);
    if(lastEl&&lastEl!==el){resetTilt(lastEl);lastEl=null}
    if(!el)return;
    el.classList.add("tilt3d");
    const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    el.style.setProperty("--mx",(x*100).toFixed(1)+"%");el.style.setProperty("--my",(y*100).toFixed(1)+"%");
    el.style.transform="perspective(800px) rotateX("+((.5-y)*13).toFixed(2)+"deg) rotateY("+((x-.5)*15).toFixed(2)+"deg) translateZ(12px)";
    lastEl=el;
  },{passive:true});
  document.addEventListener("pointerleave",()=>{resetTilt(lastEl);lastEl=null},true);
}

/* ---------- scroll reveal in 3D ---------- */
let io=null;
function reveal(el,i){
  if(!el||el.dataset.rv)return;el.dataset.rv=1;
  el.classList.add("rv");el.style.setProperty("transition-delay",((i%6)*70)+"ms");
  if(io)io.observe(el);else{el.classList.add("in")}
}
function tagAll(){
  document.querySelectorAll("main .sec > .row > *,main .sec > .sec-h,main .sec > .card-ym,main .sec > .accordion,.stats .col-6").forEach((el,i)=>reveal(el,i));
  document.querySelectorAll("#list > *").forEach((el,i)=>reveal(el,i));
}
if(!reduce&&"IntersectionObserver" in window){
  io=new IntersectionObserver(es=>es.forEach(en=>{
    if(en.isIntersecting){const el=en.target;el.classList.add("in");io.unobserve(el);
      setTimeout(()=>{el.classList.remove("rv","in");el.style.removeProperty("transition-delay")},1500)}
  }),{threshold:.08,rootMargin:"0px 0px -6% 0px"});
  tagAll();
  const lst=document.getElementById("list");
  if(lst)new MutationObserver(()=>{lst.querySelectorAll(":scope > *").forEach((el,i)=>reveal(el,i))}).observe(lst,{childList:true});
  // safety net: never leave content hidden
  setTimeout(()=>document.querySelectorAll(".rv").forEach(el=>el.classList.add("in")),5000);
}

/* ---------- go ---------- */
initScene();
requestAnimationFrame(loop);
})();
