const $=s=>document.querySelector(s);
const repo='https://github.com/abelord2026/event-manager-pro';
document.querySelectorAll('.repo').forEach(a=>a.href=repo);
function theme(dark){
 document.documentElement.classList.toggle('dark',dark);
 document.querySelectorAll('.capture').forEach(img=>img.src='screens/'+(dark?'dark':'light')+'-'+img.dataset.file);
 $('#theme').textContent=dark?'☀':'☾';
 $('#theme').setAttribute('aria-pressed',dark);
}
try{theme(localStorage.empTheme==='dark')}catch{theme(false)}
$('#theme').onclick=()=>{const dark=!document.documentElement.classList.contains('dark');theme(dark);try{localStorage.empTheme=dark?'dark':'light'}catch{}};
function menu(open){$('#links').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'));
$('#links').onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const modal=$('dialog'),content=$('#content');
function show(title,html){$('#heading').textContent=title;content.innerHTML=html;modal.showModal();modal.scrollTop=0}
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left)modal.close()};
function cards(id,rows){
 $('#'+id+' .grid').innerHTML=rows.map(([icon,title,desc])=>`<article><span class="symbol" aria-hidden="true">${icon}</span><h3>${title}</h3>${desc?'<p>'+desc+'</p>':''}</article>`).join('')
}
cards('types',['🏢 Corporate Events','🎤 Conferences','🎓 Seminars','💒 Weddings','🎉 Private Parties','🏆 Award Ceremonies','🛍 Trade Shows','🌍 Community Events'].map(x=>[x.split(' ')[0],x.slice(x.indexOf(' ')+1)]));
cards('features',[
['▦','Event Scheduling','Compare dates and catch overlapping sessions.'],['◎','Attendee Registration','Collect guest details and track responses.'],['◇','Ticket Management','Organize admission types and ticket availability.'],['⌖','Venue Management','Compare seating capacity and locations.'],['♙','Staff Management','Assign shifts and responsibilities.'],['▤','Vendor Management','Keep services and agreements together.'],['$','Budget Tracking','Compare expenses with planned costs.'],['▥','Analytics Dashboard','Follow registration and attendance trends.'],['✉','Email Notifications','Prepare branded confirmations and reminders.'],['▯','Mobile Access','Review the event schedule on smaller screens.'],['♧','User Roles & Permissions','Define access for coordinators and staff.'],['⊞','QR Code Check-In','Scan tickets at the entrance and track arrivals.']]);
cards('steps',[['01','Create Event','Set a date and choose a venue.'],['02','Configure Registration','Choose guest fields and capacity.'],['03','Manage Attendees','Review the guest list and confirmations.'],['04','Track Event Progress','Monitor arrivals and staffing.'],['05','Generate Reports','Compare attendance and revenue.']]);
cards('modules',[['▦','Event','Event creation, categories, calendar and scheduling'],['◎','Attendee','Registration, check-in and attendance tracking'],['⌖','Venue','Venue database, location details and capacity tracking'],['◷','Staff','Staff assignment, task scheduling and shift management'],['▤','Vendor','Vendor registry, contracts and services'],['$','Finance','Budgets, expenses, payments and revenue tracking'],['▥','Reporting','Event, financial and attendance reports']]);
cards('benefits',[['↗','Increase event efficiency','Check availability before confirming a booking.'],['−','Reduce administrative work','Reuse event details in customer documents.'],['◎','Centralized event tracking','Keep bookings and tasks in one workspace.'],['✓','Improved attendee experience','Give guests clear instructions before arrival.'],['◷','Real-time reporting','Spot changes in registration as they happen.'],['▦','Better resource management','See which people and equipment are committed.']]);
cards('stack',[['<>','Frontend','HTML5 · CSS3 · JavaScript'],['⚙','Backend','ASP.NET Core'],['▤','Database','SQL Server'],['+','Optional tools','SignalR · Entity Framework Core'],['◎','Authentication','JWT · ASP.NET Core Identity (Identity Framework)']]);
cards('roadmap',[['1.0','Core Event Management'],['1.1','QR Check-In'],['1.2','Ticketing System'],['1.3','Mobile Application'],['2.0','AI Event Analytics']]);
cards('quotes',[['“','Conference organizer','“We could see which sessions were filling up before assigning rooms.”'],['“','Wedding planner','“I had the venue details and vendor contacts open during the walkthrough.”'],['“','Volunteer lead','“The shift list made our morning handover easier.”']]);
const docs=[
['Getting Started','Choose Concept Demo and switch views with the dropdown. All names and figures are examples. Changes to the demo guest list last until you reload the page.'],
['Installation Guide','For Windows x64, back up your current workspace first. Sign in to GitHub with an authorized account, open the RC12 Build 8 release, and verify the installer against SHA256.txt. The test installer is unsigned. Run setup, create a local owner password of at least 12 characters, and store the recovery code separately.'],
['User Guide','In the Windows app, add a customer under Clients, then choose Events & bookings → New event. Enter the venue and dates, select a service, and review the calendar before confirming.'],
['Administrator Guide','The Windows release uses one local owner. Open the workspace menu to lock it. Under Settings → Backup & restore, create a backup and verify it before moving machines. Keep your recovery code separate from backups.'],
['API Documentation','This static demo has no API. Public endpoints and authentication specifications for the proposed web platform have not been published.'],
['Troubleshooting','If GitHub returns 404, check that you have private repository access. For a forgotten Windows app password, choose Forgot password and use your recovery code. Keep the original data folder intact.']];
$('#docs .grid').innerHTML=docs.map(([t],i)=>`<button class="tile" data-doc="${i}">${t}　↗</button>`).join('');
$('#docs').onclick=e=>{let d=docs[e.target.dataset.doc];if(d)show(d[0],'<p>'+d[1]+'</p>')};
const faq=[['How many events can be managed?','No fixed capacity has been verified. The dashboard totals are sample figures.'],['Can attendees register online?','Online registration is proposed for Pro. This demo does not collect personal information.'],['Does the system support QR check-in?','QR check-in is planned for version 1.1.'],['Can multiple staff members use the system?','The Windows build supports staff assignments under a single local owner. Separate staff accounts are planned for Pro.'],['Is there mobile support?','This showcase is responsive. A dedicated mobile app is planned for version 1.3.'],['Can reports be exported?','The Windows app supports report exports. This browser demo displays sample reports only.']];
$('#faq div').innerHTML=faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
const views=['Overview Dashboard','Event List','Registration Management','Venue Management','Staff Scheduling','Vendor Management','Reports','Settings','Mobile View'];
const guests=[['Alex Morgan','Summit','Registered'],['Jamie Chen','Summit','Checked in'],['Sam Lewis','Gala','Registered']];
const events=[['Design Summit','May 12','Confirmed'],['Harbour Gala','May 18','Confirmed'],['Tech Expo','Jun 02','Planning']];
const rows=[events,events.concat([['Community Day','Jun 15','Planning']]),guests,[['Grand Ballroom','450 seats','Booked'],['Harbour Hall','200 seats','Available'],['Studio A','80 seats','Available']],[['Jamie Carter','09:00','Welcome desk'],['Amir Khan','10:00','Stage'],['Lily Rose','12:00','Catering']],[['Northlight','Lighting','Confirmed'],['Bloom Studio','Florals','Pending'],['East Audio','Sound','Confirmed']],[['Registrations','1,284','+18%'],['Attendance','940','73%'],['Revenue','$48,250','+12%']],[['Currency','CAD','Default'],['Language','English','Default'],['Notifications','Email','Enabled']]];
function shot(n){
 if(n===8)return '<div class="phone"><strong>My schedule</strong>'+events.map(r=>'<div>'+r.join(' · ')+'</div>').join('')+'</div>';
 const metrics=[['Total events','24','+12%'],['Attendees','1,284','+18%'],['Revenue','$48,250','+12%'],['Active venues','16','+4%']];
 return `<div class="shot"><div class="dash"><div class="rail"><strong>▣　Event Pro</strong>${['Overview','Events','Attendees','Venues','Staff','Vendors','Reports','Settings'].map((s,i)=>'<span class="'+(i===n?'active':'')+'">'+['⊞','▦','◎','⌖','◷','◇','▥','⚙'][i]+'　'+s+'</span>').join('')}</div><div class="desk"><div class="top">${n?views[n]:'Dashboard'}<span>Sample workspace</span></div>
 ${n===0||n===6?`<div class="metrics">${metrics.map(([l,v,r])=>'<div>'+l+'<strong>'+v+'</strong><em>↗ '+r+'</em></div>').join('')}</div>
 <div class="graphs"><div><strong>Registration trends</strong><div class="plot">${[30,48,38,60,45,72,56,85,64,77,70,97].map(h=>'<i style="height:'+h+'%"></i>').join('')}</div><div class="axis">Jan<span>Feb</span>Mar<span>Apr</span>May<span>Jun</span></div></div><div><strong>Event mix</strong><div class="ring"><strong>24</strong></div><div class="axis">Corporate · Private · Other</div></div></div>`:''}
 <div class="table"><strong>${n?['','All events','Guest list','Locations','Shifts','Partners','Summary','Preferences'][n]:'Upcoming events'}</strong>${rows[n].map(([a,b,c])=>'<div class="line"><span>'+a+'</span><span>'+b+'</span><em>'+c+'</em></div>').join('')}</div></div></div></div>`
}
const categories=['Dashboard','Events & bookings','Calendar','Customers','Staff & vendors','Invoices & payments','Reports','Settings'];
const screens=['Dashboard','Events-Bookings','Calendar','Customers','Staff-Vendors','Invoices-Payments','Reports','Settings'];
function capture(i,lazy=false){
 const file=screens[i]+'.png';
 return '<img class="capture" data-file="'+file+'" src="screens/'+(document.documentElement.classList.contains('dark')?'dark':'light')+'-'+file+'" alt="Event System Manager RC12 Build 8 — '+categories[i]+'" '+(lazy?'loading="lazy"':'')+'>'
}
$('#heroShot').innerHTML=capture(0)+'<p class="legend">Event System Manager · Windows RC12 Build 8 · Sample data</p>';
function tabs(id,labels,render){
 const box=$(id+' .tabs');
 box.innerHTML=labels.map(l=>'<button>'+l+'</button>').join('');
 function pick(i){[...box.children].forEach((el,j)=>el.setAttribute('aria-pressed',i===j));render(i)}
 ;[...box.children].forEach((el,i)=>el.onclick=()=>pick(i));pick(0)
}
tabs('#showcase',categories,i=>$('#stage').innerHTML=capture(i));
const ids=screens.map((_,i)=>i);
tabs('#gallery',['All',...categories],i=>{
 $('#gallery .grid').innerHTML=ids.map((v,j)=>i&&i!==j+1?'':`<button class="tile" data-view="${v}"><div aria-hidden="true">${capture(v,true)}</div><strong>${categories[j]}　↗</strong></button>`).join('')
});
$('#gallery').onclick=e=>{const t=e.target.closest('[data-view]');if(t)show(categories[t.dataset.view],capture(+t.dataset.view))};
document.querySelectorAll('.demo').forEach(button=>button.onclick=()=>{
 menu(false);show('Pro concept demo · Simulated data','<label>View　<select>'+views.map(v=>'<option>'+v+'</option>').join('')+'</select></label><div id="screen"></div><div id="check"></div>');
 const select=$('#content select');
 function render(){
 const n=select.selectedIndex;$('#screen').innerHTML=shot(n);
 $('#check').innerHTML=n===2?'<p aria-live="polite">'+guests.filter(r=>r[2]==='Checked in').length+' of 3 sample guests checked in</p>'+guests.map((r,i)=>'<button class="btn" data-guest="'+i+'">'+(r[2]==='Registered'?'Check in ':'Undo check-in for ')+r[0]+'</button>').join(' '):'<button class="btn" id="try">Try guest check-in →</button>';
 if(n!==2)$('#try').onclick=()=>{select.selectedIndex=2;render()};
 }
 $('#check').onclick=e=>{const guest=guests[e.target.dataset.guest];if(guest){guest[2]=guest[2]==='Registered'?'Checked in':'Registered';render()}};
 select.onchange=render;render()
});
