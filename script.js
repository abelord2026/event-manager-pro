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
cards('features',[["▦","Dashboard","Start your workday with a view of upcoming events, tasks and outstanding balances."],["◷","Events & bookings","Manage tentative reservations and confirmed bookings from the same register."],["◎","Event preparation","Track setup, logistics and readiness before the event."],["▤","Calendar","Visualize scheduled bookings and preparation across month, week and agenda views."],["✓","Tasks & Timeline","Create, track and complete event preparation or follow-up work."],["◇","Clients","Maintain customer contact information, billing and mailing details."],["▦","Inquiries","Capture leads and follow up before converting them to bookings."],["◷","Services & packages","Create reusable service offerings for photo booths, planners, photographers and other event businesses."],["◎","Itemized pricing","Build a detailed price estimate from individual service lines."],["▤","Invoices & payments","Manage issued invoices, collections, refunds and outstanding balances."],["✓","Quotations","Prepare a professional branded quotation for your client."],["◇","Expenses","Track event costs such as supplies, venue fees and transportation."],["▦","Reports","Review recorded collections, costs and balances for a date range."],["◷","Event profitability","Compare recorded event costs against agreed values and collected cash."],["◎","Resource manager","Organize reusable event resources without limiting your business to photo booths."],["▤","Equipment & maintenance","Track equipment condition and maintenance activity."],["✓","Staff & vendors","Keep staff and external vendor contact information organized."],["◇","Documents & attachments","Keep supporting files associated with the relevant event or customer."],["▦","Contracts","Manage agreements and track outstanding signatures."],["◷","Print designer","Preview customer-facing documents with your saved business branding."],["◎","General settings","Configure the local workspace identity, regional settings and appearance."],["▤","Business branding","Set a consistent business identity for your customer documents and emails."],["✓","Email & templates","Prepare consistent customer messages using built-in templates."],["◇","Backup & restore","Protect your local workspace and safely move it to another Windows PC."],["▦","Activity","Review the local workspace history and operational events."],["◷","Notifications","Review local reminders and choose which events should receive your attention."],["◎","About & support","Find product information, developer credits, diagnostics and optional developer support."]]);
cards('steps',[['01','Add a client','Save an individual or business contact.'],['02','Create a booking','Choose the customer, date and service.'],['03','Prepare the event','Review logistics and outstanding tasks.'],['04','Record payments','Issue an invoice and log collections.'],['05','Review reports','Compare expenses and balances by date.']]);
cards('modules',[['▦','Planning','Bookings, calendar, preparation and tasks'],['◎','Clients','Contact details, inquiries and follow-ups'],['◇','Services','Packages and itemized pricing'],['◷','Operations','Resources, equipment, staff and vendors'],['$','Finance','Quotations, invoices, payments, expenses and tax reports'],['▤','Documents','Attachments, contracts and print layouts']]);
cards('benefits',[['✓','Prepare for setup','Review readiness checks before leaving for a venue.'],['◷','Follow up with clients','Find outstanding balances and unsigned agreements.'],['▥','Review event costs','Compare event expenses with recorded collections.']]);
cards('stack',[['▣','Desktop','C# and .NET 10 with Windows Presentation Foundation'],['▤','Storage','Local SQLite database'],['◎','Access','One local owner account with offline recovery']]);
const docs=[
["Tax Manager · setup","Open <strong>Settings → Taxes</strong>. Check your tax settings. Switch it on, select HST, GST, PST, QST, VAT or Custom, and enter your rate with up to two decimal places. Choose whether prices include tax.</p><p>Use <strong>Try 15% HST</strong> to load an example. Set your intended rate and mode before selecting <strong>Save changes</strong>. The example is not a recommendation for your business."],
["Tax on a booking","Under <strong>Services → Itemized pricing</strong>, select the booking, add service lines and enter any discount. Check the rate and total, then save the price before creating a quotation or issuing an invoice.</p><p>Example using CAD 1,200 less a CAD 50 discount at 15%.</p><ul><li><strong>Added</strong> — CAD 1,150 before tax plus CAD 172.50 tax gives CAD 1,322.50.</li><li><strong>Included</strong> — CAD 1,150 already contains CAD 150 tax. The pre-tax amount is CAD 1,000.</li></ul><p>Changing defaults leaves previously saved prices, flat amounts and issued invoices unchanged."],
["Reading Tax Reports","Open <strong>Finance → Tax reports</strong> and search by booking or invoice. The summary covers all issued invoices. Tax invoiced includes unpaid amounts. A dash means the invoice has no separate tax breakdown.</p><p>For a CAD 1,322.50 invoice with a CAD 300 deposit, the balance is CAD 1,022.50. The billed tax stays CAD 172.50. The report does not calculate a filing obligation or send a payment."],
["Upgrade from Build 8 or an earlier Build 9","Create and verify a backup in <strong>Settings → Backup &amp; restore</strong>. Keep a copy outside the app folder. Close the app and install Build 9 UI Revision 4 using the same Windows account. Leave the existing data folder in place.</p><p>After signing in, check your logo, preferences, bookings, attachments, invoice totals and payments. Check your tax settings. If anything is missing, stop entering data and retain both the backup and current workspace. Do not open the upgraded database with any earlier build."],

['Getting Started','Select App Tour to browse Windows screenshots with sample data. Inside the installed app, press F1 for help with your current page.'],
['Installation Guide','For Windows x64, back up your current workspace first. Open Windows download & setup on this site. Compare the installer and optional ZIP against the listed SHA-256 values. The installer is unsigned. For a fresh installation, run setup, create a local owner password of at least 12 characters, and store the recovery code separately.'],
['User Guide','In the Windows app, add a customer under Clients, then choose Events & bookings → New event. Enter the venue and dates, select a service, and review the calendar before confirming.'],
['Administrator Guide','The Windows release uses one local owner. Open the workspace menu to lock it. Under Settings → Backup & restore, create a backup and verify it before moving machines. Keep your recovery code separate from backups.'],
['Troubleshooting','If a checksum differs or Windows blocks installation, stop and contact the distributor. For a forgotten Windows app password, choose Forgot password and use your recovery code. Keep the original data folder intact.']];
$('#docs .grid').innerHTML=docs.map(([t],i)=>`<button class="tile" data-doc="${i}">${t}　↗</button>`).join('');
$('#docs').onclick=e=>{let d=docs[e.target.dataset.doc];if(d)show(d[0],'<p>'+d[1]+'</p>')};
const faq=[["Will tax change my existing invoices?","No. Tax defaults apply to new itemized pricing. Issued invoices retain the amounts recorded when they were created."],['Can I work offline?','Bookings, customer records and reports work locally. Sending email requires an internet connection and configured SMTP settings.'],['How do I export a report?','Open Finance → Reports, select a date range and export to Excel or CSV.'],['How do I move to another Windows PC?','Create and verify a backup under Settings → Backup & restore. Set up a local owner on the new PC and restore the backup there.'],['How do I lock the app?','Open the workspace menu and choose Lock workspace. Sign in again with your local owner account.']];
$('#faq div').innerHTML=faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
const categories=['Dashboard','Events & bookings','Calendar','Customers','Staff & vendors','Invoices & payments','Reports','Settings','Taxes','Tax reports'];
const screens=['Dashboard','Events-Bookings','Calendar','Customers','Staff-Vendors','Invoices-Payments','Reports','Settings','Taxes','Tax-reports'];
function capture(i,lazy=false){
 const file=screens[i]+'.png';
 return '<img class="capture" data-file="'+file+'" src="screens/'+(document.documentElement.classList.contains('dark')?'dark':'light')+'-'+file+'" alt="Event System Manager RC12 Build 9 — '+categories[i]+'" '+(lazy?'loading="lazy"':'')+'>'
}
$('#heroShot').innerHTML=capture(0)+'<p class="legend">Event System Manager · Windows RC12 Build 9 · Sample data</p>';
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
 menu(false);show('Windows app tour','<label>Screen　<select>'+categories.map(v=>'<option>'+v+'</option>').join('')+'</select></label><div id="screen">'+capture(0)+'</div>');
 const selector=$('#content select');selector.onchange=()=>$('#screen').innerHTML=capture(selector.selectedIndex);
});