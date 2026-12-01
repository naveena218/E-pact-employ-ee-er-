/* ===== CONTENT: edit the text below ===== */
var MODS={
 employer:{lead:"Full control over people, documents and subscriptions.",items:["Dashboard overview","My profile","Employee management","Document verification","Leave requests","Attendance monitoring","Payments & subscriptions","Announcements","Reports & analytics","Settings","Support & help center"]},
 employee:{lead:"Everything an employee needs, in one place.",items:["Dashboard overview","My profile","My documents","Leave application","Attendance log","Announcements","Contact HR","Settings"]}
};
var POL={
 privacy:["Privacy Policy","E-Pact collects only the information needed to run your account, such as profile details and uploaded documents. Data is stored securely, shared only with your organization’s authorized admins, and never sold."],
 emp:["Terms for Employees","Use your account only for your own records. Keep your login private, upload genuine documents, and keep your details up to date."],
 adm:["Terms for Employers/Admins","Admins are responsible for accurate employee records, for verifying documents fairly, and for protecting access to their account and their employees’ data."]
};
/* ===== CODE ===== */
var $=function(s,r){return (r||document).querySelector(s)};
var dlg=$("#dlg"),dc=$("#dc");

// Mobile menu
var nav=$("#nav"),bg=$("#bg");
bg.onclick=function(){var o=nav.classList.toggle("open");bg.setAttribute("aria-expanded",o)};
nav.onclick=function(e){if(e.target.closest("a.l")){nav.classList.remove("open");bg.setAttribute("aria-expanded","false")}};

// Role tabs
function showMods(k){
 $("#tl").textContent=MODS[k].lead;var g=$("#mods");g.textContent="";
 MODS[k].items.forEach(function(t){var d=document.createElement("div");d.className="card mod";d.textContent=t;g.appendChild(d)});
 document.querySelectorAll("[data-t]").forEach(function(b){b.setAttribute("aria-selected",b.dataset.t===k)});
}
document.querySelectorAll("[data-t]").forEach(function(b){b.onclick=function(){showMods(b.dataset.t)}});
showMods("employer");

// Dialog helpers
function openDlg(html){dc.innerHTML=html;if(!dlg.open)dlg.showModal()}
$("#dx").onclick=function(){dlg.close()};
dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});
function authHtml(mode){
 var s=mode==="signup";
 return '<h3>'+(s?"Create your account":"Welcome back")+'</h3><p class="mu">'+(s?"Register as an employee or employer.":"Log in to your dashboard.")+'</p>'+
 '<form id="af" novalidate data-mode="'+mode+'"><div class="rl" style="margin-top:16px"><label><input type="radio" name="role" value="Employee" checked>Employee</label><label><input type="radio" name="role" value="Employer">Employer</label></div>'+
 (s?'<label for="an">Full name</label><input id="an" autocomplete="name"><span class="er"></span>':'')+
 '<label for="ae">Email</label><input id="ae" type="email" autocomplete="email"><span class="er"></span>'+
 '<label for="ap">Password</label><input id="ap" type="password" autocomplete="'+(s?"new-password":"current-password")+'"><span class="er"></span>'+
 '<button class="btn" style="width:100%;margin-top:8px">'+(s?"Sign up":"Log in")+'</button></form>'+
 '<p class="mu" style="margin-top:14px;text-align:center">'+(s?"Have an account? ":"New here? ")+'<a href="#" data-open="'+(s?"login":"signup")+'">'+(s?"Log in":"Create an account")+'</a></p><div id="aok"></div>';
}
function plansHtml(p){
 var a=p.split("|");
 return '<h3>Confirm your plan</h3><p class="mu">You chose <b>'+a[0]+'</b> at <b>'+a[1]+'/month</b>.</p><p class="mu" style="margin:14px 0">Next, you’ll be redirected to a secure payment gateway to complete your subscription.</p><button class="btn" style="width:100%" id="pay">Proceed to secure payment</button><div id="pok"></div>';
}
document.addEventListener("click",function(e){
 var o=e.target.closest("[data-open]"),p=e.target.closest("[data-plan]"),l=e.target.closest("[data-pol]");
 if(o){e.preventDefault();nav.classList.remove("open");openDlg(authHtml(o.dataset.open))}
 if(p)openDlg(plansHtml(p.dataset.plan));
 if(l){var x=POL[l.dataset.pol];openDlg("<h3>"+x[0]+"</h3><p class=\"mu\" style=\"margin-top:10px\">"+x[1]+"</p>")}
 if(e.target.id==="pay"){$("#pok").innerHTML='<p class="ok2">Demo only: in a live site this opens your payment gateway.</p>'}
});

// Form validation (shared)
function setErr(el,msg){el.nextElementSibling.textContent=msg||"";el.setAttribute("aria-invalid",!!msg);return !msg}
var EM=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
document.addEventListener("submit",function(e){
 var f=e.target;e.preventDefault();
 if(f.id==="af"){
  var s=f.dataset.mode==="signup",ok=true;
  if(s)ok=setErr($("#an"),$("#an").value.trim().length<2?"Please enter your name.":"")&&ok;
  ok=setErr($("#ae"),EM.test($("#ae").value)?"":"Enter a valid email address.")&&ok;
  ok=setErr($("#ap"),$("#ap").value.length<8?"Password must be at least 8 characters.":"")&&ok;
  if(!ok)return;
  var role=f.querySelector("input[name=role]:checked").value;
  var m=document.createElement("p");m.className="ok2";
  m.textContent=s?"Account created as "+role+". Next: choose a plan.":"Logged in as "+role+". Redirecting to your dashboard (demo).";
  var box=$("#aok");box.textContent="";box.appendChild(m);
  if(s)setTimeout(function(){dlg.close();location.hash="#pricing"},1200);
 }
 if(f.id==="cf"){
  var c=true;
  c=setErr($("#cn"),$("#cn").value.trim().length<2?"Please enter your name.":"")&&c;
  c=setErr($("#ce"),EM.test($("#ce").value)?"":"Enter a valid email address.")&&c;
  c=setErr($("#cm"),$("#cm").value.trim().length<10?"Message must be at least 10 characters.":"")&&c;
  if(c){$("#cok").innerHTML='<p class="ok2">Thanks! Your message has been sent (demo).</p>';f.reset()}
 }
});

// Scroll reveal
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(n){io.observe(n)});
