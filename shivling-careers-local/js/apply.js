const o=(name,address='',status='active')=>({name,address,status});
const OUTLETS={
 "Kisumu":[o('Kondele','Kisumu–Kakamega Road, near Kondele Roundabout'),o('Kisumu CBD (Reinsurance Plaza)','Oginga Odinga Street, Reinsurance Plaza, Kisumu','closed')],
 "Kisii":[o('Kisii Town – Ouru Towers'),o('Kisii Main (Sansora Road)'),o('Chigware','Former Tuskys, near Kisii Bus Terminus'),o('Kisii Main Stage')],
 "Nyamira":[o('Nyamira Town'),o('Keroka','6WFW+8C8')],
 "Homa Bay":[o('Homa Bay Town','C19'),o('Mbita'),o('Oyugis','292 A1'),o('Kadongo Town','','new')],
 "Migori":[o('Migori Town','WFMC+4FV'),o('Awendo'),o('Sare')],
 "Siaya":[]
};
const jobs={"Cashier":"A customer says the change is wrong. What do you do?","Shelf Attendant":"How would you handle expired items on a shelf?","Security Guard":"Describe your security training and how you would handle a suspected shoplifter.","Customer Service and Promotions Attendant":"How would you calm an unhappy customer?"};
const f=document.getElementById('f'),sets=[...f.querySelectorAll('fieldset')],{county}=f.elements;
const opts=a=>'<option value="">Select</option>'+a.map(v=>`<option>${v}</option>`).join('');
county.innerHTML=opts(Object.keys(OUTLETS));
const tags={new:'New',closed:'Closed'};
const card=x=>`<label class="outlet ${x.status}"><input type=radio name=location value="${x.name}" required ${x.status==='closed'?'disabled':''}><span><b>${x.name}</b>${x.address?`<small>${x.address}</small>`:''}</span>${tags[x.status]?`<em class=tag>${tags[x.status]}</em>`:''}</label>`;
county.onchange=()=>{const list=OUTLETS[county.value];err.textContent='';
 locpick.innerHTML=!list?'':list.length?`<p class=hint>Choose an outlet</p>${list.map(card).join('')}`:'<p class=hint>There is no confirmed outlet in Siaya yet. Please choose another county or check back later.</p>'};
const chosen=new URLSearchParams(window.location.search).get('job');
pick.innerHTML=Object.keys(jobs).map(j=>`<label class=choice><input type=radio name=position value="${j}" required ${j===chosen?'checked':''}><img src="images/${{'Cashier':'cashier','Shelf Attendant':'shelf','Security Guard':'security'}[j]||'promo'}.jpg" alt=""><span>${j}</span></label>`).join('');
let i=0;
function show(){sets.forEach((s,n)=>s.hidden=n!==i);back.hidden=!i;next.firstChild.textContent=i===2?'Submit application ':'Continue ';
 if(i===2)q.firstChild.textContent=jobs[f.elements.position.value]}
back.onclick=()=>{i--;show()};
f.noValidate=true;
f.onsubmit=async e=>{e.preventDefault();err.textContent='';
 if(![...sets[i].querySelectorAll('input,select,textarea')].every(x=>x.reportValidity()))return;
 if(i===0&&!f.querySelector('[name=location]:checked')){err.textContent='Choose a county with an open outlet, then select the outlet.';return}
 if(i<2){i++;return show()}
 const d=Object.fromEntries(new FormData(f));
 if(SUPABASE_URL.includes('YOUR-')){ // local mode: no database yet, so save in this browser
  try{const all=JSON.parse(localStorage.getItem('applications')||'[]');
   if(all.some(x=>x.email===d.email&&x.position===d.position)){err.textContent='You have already applied for this job with this email.';return}
   localStorage.setItem('applications',JSON.stringify([...all,d]));
   sessionStorage.setItem('app',JSON.stringify(d));window.location.href='success.html';
  }catch(x){err.textContent='Your application could not be saved in this browser.'}
  return}
 next.disabled=true;
 try{const {error}=await supabase.createClient(SUPABASE_URL,SUPABASE_KEY).from('applications').insert(d);
  if(error)throw error;
  sessionStorage.setItem('app',JSON.stringify(d));window.location.href='success.html';
 }catch(x){next.disabled=false;err.textContent=x.code==='23505'?'You have already applied for this job with this email.':'Your application was not sent. Check your connection and try again.'}};
show();
