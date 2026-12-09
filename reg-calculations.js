/* REG Study extension: original worked examples and card-context ChatGPT prompts. */
(() => {
'use strict';
const levels=['Easy','Medium','Hard'];
const sets=[
[1,'AGI and taxable income','https://www.irs.gov/irb/2025-45_IRB',[
['Wages $60,000; deductible adjustments $2,000. Find AGI.','$60,000 − $2,000 = $58,000 AGI.'],
['2026 single, age 40, not a dependent: AGI $70,000; itemized deductions $12,000; no other deductions. Taxable income?','Use standard deduction $16,100. Taxable income $53,900.'],
['2026 single, age 40: wages $90,000; taxable interest $2,000; deductible adjustments $3,000; allowable itemized deductions $19,000; no other deductions. Taxable income?','Gross $92,000 − $3,000 = $89,000 AGI. Itemize $19,000 rather than standard $16,100. Taxable income $70,000.']]],
[2,'Capital gain and loss','https://www.irs.gov/publications/p550',[
['Buy stock for $5,000; sell for $7,000. Ignore fees. Gain?','$7,000 − $5,000 = $2,000.'],
['Single taxpayer: net capital loss $8,000, no capital gains, sufficient other income. Deduction and carryover?','Deduct $3,000; carry $5,000 forward.'],
['ST gain $4,000; ST loss $7,000; LT gain $8,000; LT loss $2,000. Net gain and character?','Net ST loss $3,000; net LT gain $6,000. Offset: $3,000 net LT gain.']]],
[1,'Medical expense deduction','https://www.irs.gov/publications/p502',[
['AGI $40,000; eligible unreimbursed medical expenses $5,000. Itemized medical deduction?','Floor 7.5% × $40,000 = $3,000. Deduction $2,000.'],
['AGI $80,000; eligible bills $9,000; insurance reimburses $2,000. Deduction?','Net eligible $7,000; floor $6,000; deduction $1,000.'],
['AGI $100,000; bills $14,000 include $2,000 purely cosmetic expenses; reimbursement $3,000 of eligible costs. Deduction?','Eligible net $9,000; floor $7,500; deduction $1,500.']]],
[1,'Qualified business income','https://www.irs.gov/instructions/i8995',[
['Eligible QBI $40,000; taxable income before QBI $60,000; no net capital gain or other limits. Deduction?','Lesser of $8,000 (20% QBI) and $12,000 (20% taxable income) = $8,000.'],
['QBI $70,000; taxable income before QBI $50,000 including $10,000 net capital gain. No other limits. Deduction?','QBI amount $14,000; income cap 20% × $40,000 = $8,000. Deduct $8,000.'],
['Two qualifying businesses: QBI $80,000 and loss $20,000. Taxable income before QBI $70,000 including net capital gain $15,000. Below threshold; no other limits. Deduction?','Net QBI $60,000 × 20% = $12,000; income cap $55,000 × 20% = $11,000. Deduct $11,000.']]],
[2,'Adjusted basis and recapture','https://www.irs.gov/publications/p544',[
['Equipment cost $20,000; depreciation $6,000. Adjusted basis?','$20,000 − $6,000 = $14,000.'],
['§1245 equipment cost $30,000; depreciation $12,000; sale $25,000. Gain and character?','Basis $18,000; gain $7,000; all ordinary recapture.'],
['§1245 equipment cost $50,000; depreciation $30,000; sale $65,000 after three years. No costs or other §1231 items. Character?','Basis $20,000; gain $45,000: $30,000 ordinary recapture, $15,000 §1231 gain subject to lookback.']]],
[2,'Installment sales','https://www.irs.gov/publications/p537',[
['Eligible sale $100,000; adjusted basis $60,000; no costs or debt. Gross profit percentage?','($100,000 − $60,000) ÷ $100,000 = 40%.'],
['Gross profit percentage 40%; collect $25,000 principal and $2,000 interest. Income?','$10,000 installment gain plus $2,000 interest income.'],
['Eligible §1245 property sale $100,000; basis $40,000; recapture $20,000; principal collected $25,000. No costs or debt. Year-of-sale gain?','Immediate recapture $20,000. Remaining gross profit $40,000; ratio 40%. Installment gain $10,000. Total $30,000 excluding interest.']]],
[2,'Wash sales','https://www.irs.gov/publications/p550',[
['Sell 100 shares at $1,000 loss; buy 100 substantially identical shares 10 days later for $4,000 in taxable account. Current loss?','$0 recognized; replacement basis $5,000.'],
['Sell 100 shares at $2,000 loss; buy 50 identical shares within 30 days for $3,000 in taxable account. Equal loss per share. Current loss?','Disallow half ($1,000); recognize $1,000. Replacement basis $4,000.'],
['Sell 100 shares for $8,000, basis $12,000; buy 75 identical shares for $6,750 in taxable account 20 days later. Equal loss per share. Later sell 75 for $10,500, no further wash sale. Results?','Initial loss $4,000; disallow $3,000; recognize $1,000 loss. Replacement basis $9,750; later gain $750.']]],
[2,'MACRS and depreciation order','https://www.irs.gov/publications/p946',[
['Five-year asset basis $10,000. Given first-year MACRS rate 20%; no bonus or §179. Depreciation?','$2,000.'],
['Equipment basis $40,000; elect $10,000 §179; no bonus; given first-year MACRS rate 20% on remainder. Total deduction?','$10,000 + ($30,000 × 20%) = $16,000.'],
['Equipment basis $100,000; allowable §179 $20,000; assume 40% bonus rate for the stated hypothetical tax year; given MACRS rate 20%. Total deduction and ending basis?','§179 $20,000; bonus $32,000 on $80,000; MACRS $9,600 on $48,000. Total $61,600; ending basis $38,400. Hypothetical bonus rate, not a 2026 default.']]],
[2,'Gift and inheritance basis','https://www.irs.gov/publications/p551',[
['Inherited stock has date-of-death FMV $30,000; no alternate valuation or exceptions. Later sale $34,000. Gain?','$4,000, generally long-term.'],
['Gift: donor basis $10,000; FMV at gift $7,000; no gift tax. Donee sells for $6,000. Loss?','Loss basis $7,000; loss $1,000.'],
['Gift: donor basis $20,000; FMV $15,000; no gift tax. Find gain or loss if sold for (a) $24,000, (b) $12,000, or (c) $17,000.','(a) $4,000 gain using donor basis; (b) $3,000 loss using FMV; (c) neither gain nor loss because price falls between the two bases.']]],
[1,'Self-employment tax — simplified','https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes',[
['Net business profit $10,000. No wages; below wage cap; no Additional Medicare Tax. Net earnings for SE tax?','$10,000 × 92.35% = $9,235.'],
['Net profit $40,000; no wages; below wage cap; no Additional Medicare Tax. SE tax?','$40,000 × 92.35% × 15.3% = $5,651.82.'],
['Net profit $80,000; no wages; below wage cap; no Additional Medicare Tax. Find SE tax and deductible half.','$80,000 × 92.35% = $73,880. Tax $11,303.64; deductible half $5,651.82.']]],
[1,'Education credits — simplified','https://www.irs.gov/credits-deductions/individuals/education-credits-aotc-llc',[
['Eligible AOTC student has $2,000 qualified expenses; all income and other requirements met. Credit?','$2,000.'],
['Eligible AOTC student has $4,000 qualified expenses; all requirements met. Total credit?','$2,000 + 25% × $2,000 = $2,500.'],
['Two eligible AOTC students each have $4,000 qualified expenses; no phaseout or other limits. Eligible for full refundable portion. Total and maximum refundable amount?','$2,500 × 2 = $5,000 total; 40% × $5,000 = $2,000 refundable, subject to refundability rules.']]],
[3,'Corporate NOL — simplified','https://www.irs.gov/publications/p542',[
['C corporation taxable income $100,000 before NOL; available ordinary post-2017 NOL $30,000. Assume 80% limit applies. Deduction?','$30,000.'],
['Income before NOL $100,000; available post-2017 NOL $120,000; 80% limitation applies. Deduction and carryover?','$80,000 deductible; $40,000 carryover.'],
['C corp income before NOL $150,000; post-2017 NOL $140,000; 80% limit applies; no other adjustments. Tax and carryover?','NOL deduction $120,000. Taxable income $30,000; regular tax at 21% = $6,300. Carryover $20,000.']]],
[2,'Home sale exclusion','https://www.irs.gov/publications/p523',[
['Single homeowner sells primary home for $400,000; adjusted basis $300,000; no selling costs. Gain before exclusion?','$100,000.'],
['Single homeowner has $300,000 gain and qualifies for full $250,000 exclusion; no nonqualified use or recapture. Taxable gain?','$50,000.'],
['MFJ couple qualifies for full $500,000 exclusion. Sale $900,000; selling expenses $40,000; basis $300,000; no nonqualified use or recapture. Taxable gain?','Amount realized $860,000; gain $560,000; exclude $500,000. Taxable gain $60,000.']]],
[3,'Corporate tax and DRD','https://www.irs.gov/publications/p542',[
['Domestic C corporation taxable income $100,000. Regular federal tax?','$100,000 × 21% = $21,000.'],
['Eligible domestic dividend $20,000; ownership 10%; no other limits. DRD?','50% × $20,000 = $10,000.'],
['Ownership 25%; eligible dividend $40,000; taxable income before DRD $30,000; no NOL exception or other limits. DRD and regular tax?','Tentative $26,000; cap 65% × $30,000 = $19,500. Taxable $10,500; tax $2,205.']]],
[4,'S corporation stock and debt basis','https://www.irs.gov/businesses/small-businesses-self-employed/s-corporation-stock-and-debt-basis',[
['Stock basis $20,000; allocated income $8,000; cash distribution $5,000; no other changes. Ending basis?','$20,000 + $8,000 − $5,000 = $23,000.'],
['Stock basis $10,000; direct bona fide debt basis $4,000; ordinary loss $18,000. No other limits. Deduction?','$14,000 deductible; $4,000 suspended. Both bases end at zero.'],
['No accumulated C-corp E&P. Beginning stock $12,000; direct debt basis $5,000; allocated income $3,000, cash distribution $10,000, ordinary loss $12,000. No other limits. Results?','Stock before loss $5,000. Distribution tax-free. Use $5,000 stock + $5,000 debt basis for losses; suspend $2,000. Both bases zero.']]],
[5,'Partnership outside basis','https://www.irs.gov/publications/p541',[
['Cash contribution $15,000; allocated income $5,000; no other changes. Basis?','$20,000.'],
['Beginning basis $25,000; income $7,000; cash distribution $9,000; liability share increases $4,000. Ending basis?','$25,000 + $7,000 − $9,000 + $4,000 = $27,000.'],
['Beginning basis $18,000; income $4,000; cash distribution $15,000; liability share falls $10,000. No other adjustments or special rules. Gain?','Basis $22,000 before distributions. Actual/deemed cash $25,000. Generally $3,000 capital gain; ending basis zero.']]],
[5,'Loss limitation ordering','https://www.irs.gov/publications/p925',[
['Ordinary partnership loss $12,000; basis $8,000; no other limits. Deduction?','$8,000 deductible; $4,000 suspended at basis level.'],
['Loss $20,000; basis $18,000; at-risk $12,000; nonpassive activity. Deduction?','Basis suspends $2,000; at-risk suspends another $6,000. Deduct $12,000.'],
['Passive loss $30,000; basis $24,000; at-risk $18,000; other passive income $7,000. No exceptions or other limits. Deduction?','Basis suspends $6,000; at-risk $6,000; passive rules $11,000. Deduct $7,000; total suspended $23,000.']]],
[6,'LLC taxed as partnership','https://www.irs.gov/publications/p541',[
['Two-member LLC earns $40,000 ordinary income; valid 50/50 allocation. Each share?','$20,000 each.'],
['Valid 60/40 allocation; ordinary income $50,000 and separately stated capital gain $10,000. A has 60%. A’s income?','$30,000 ordinary plus $6,000 capital gain.'],
['LLC earns $90,000 before deductible guaranteed payment $30,000 to A. Remaining ordinary income allocated 60% A and 40% B. Amounts?','Remaining $60,000. A $36,000 share + $30,000 payment = $66,000; B $24,000.']]],
[7,'Unrelated business taxable income','https://www.irs.gov/instructions/i990t',[
['Unrelated trade receipts $12,000; directly connected deductions $7,000. Net before specific deduction?','$5,000.'],
['One unrelated trade has net $8,000 before $1,000 specific deduction. No other adjustments. UBTI?','$7,000.'],
['Separate unrelated trades: $20,000 profit A and $8,000 loss B; §512(a)(6) applies; no carryovers or other adjustments. UBTI?','B loss does not offset A. $20,000 − $1,000 specific deduction = $19,000. B loss generally carries forward subject to rules.']]],
[8,'State apportionment — hypothetical formulas','',[
['State taxes apportioned income $100,000 at 5%. Tax?','$5,000.'],
['Single-sales-factor state: in-state sales $300,000; everywhere $1 million; apportionable income $200,000. State income?','30% × $200,000 = $60,000.'],
['Hypothetical equal-weight state: property 20%, payroll 30%, sales 40%; income $600,000; rate 5%. Tax?','Factor average 30%; income $180,000; tax $9,000. Actual state rules vary.']]],
[1,'Estimated tax safe harbor','https://www.irs.gov/publications/p505',[
['Current tax $10,000; prior tax $8,000; eligible for 100% prior-year rule. General required annual payment?','Lesser of $9,000 (90% current) and $8,000 (100% prior) = $8,000.'],
['Prior AGI $180,000, single; prior-year tax $20,000; current tax $30,000. General safe harbor?','Lesser of $27,000 and $22,000 (110% prior) = $22,000.'],
['Annual safe harbor $22,000; withholding $10,000 treated as evenly paid; four equal estimated payments, no annualization. Each payment?','($22,000 − $10,000) ÷ 4 = $3,000. Timing requirements still apply.']]],
[12,'Contract expectation damages — simplified','',[
['Buyer breaches; seller’s expected net profit $5,000; no other loss or recovery. Damages?','$5,000.'],
['Service contract $20,000; breach saves all $14,000 performance costs; no other losses or mitigation. Lost profit?','$6,000.'],
['Contract $30,000; expected costs $20,000; already incurred $5,000; saved $15,000. No payments, other damages or mitigation. Expectation damages?','$30,000 − $15,000 = $15,000: $10,000 expected profit + $5,000 incurred costs.']]],
[13,'UCC buyer cover damages','',[
['Contract price $10,000; reasonable cover $12,000; no other items. Damages?','$2,000.'],
['Contract $18,000; proper cover $22,000; recoverable incidentals $500; expenses saved $200. Damages?','$22,000 − $18,000 + $500 − $200 = $4,300.'],
['100 units at $50; none delivered; buyer properly covers at $65 each. Recoverable consequential $800, incidental $200, expenses saved $100. Total?','100 × $15 + $800 + $200 − $100 = $2,400.']]],
[15,'Secured-creditor proceeds — simplified','',[
['Collateral sale $12,000; secured debt $9,000; no costs or junior claims. Surplus?','$3,000.'],
['Sale $15,000; reasonable sale costs $1,000; enforcing senior debt $12,000; no junior claims. Surplus?','$2,000.'],
['Proper Article 9 sale $30,000; expenses $2,000; enforcing senior debt $20,000; qualifying junior claim $12,000 with proper demand. Distribute.','$2,000 expenses; $20,000 senior; $8,000 junior; no debtor surplus; $4,000 junior unpaid.']]],
[16,'Bankruptcy distributions — simplified','',[
['Available $20,000; one equal-priority class claims $40,000. Recovery rate?','50%.'],
['Distributable $50,000; higher-priority allowed claims $20,000; general unsecured $60,000. Recovery?','Remaining $30,000 ÷ $60,000 = 50%.'],
['Distributable $80,000; higher-priority claims $30,000; equal-ranked unsecured A $40,000 and B $60,000. No others. Payments?','Remaining $50,000, 50% pro rata. A $20,000; B $30,000.']]]
];
if (typeof modules==='undefined'||typeof drawCard!=='function'||typeof render!=='function'||typeof switchTab!=='function') {console.error('REG add-on: incompatible app version');return;}
if(document.querySelector('[data-tab="calcs"]'))return;
const el=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e};
const makeButton=(txt,fn,primary=false)=>{const b=el('button',txt,'pill'+(primary?' primary':''));b.type='button';b.onclick=fn;return b};
let chapter='all',level='all';
function promptFor(c,request){return ['I am preparing for CPA REG with a 2026 NINJA-aligned study guide.','Chapter: REG '+c.module+' — '+modules.find(m=>m.id===c.module).title,'Question: '+c.front,'Study answer: '+c.back,'Request: '+request,'Use original examples and concise explanations. State tax year and assumptions; verify changing tax rules against official sources and the applicable CPA exam testing window. If calculation is not appropriate, give a conceptual application. Do not invent tax limits.'].join('\n');}
const tutorThreads=new Map();
let tutorEndpoint='',tutorPassword='';
function openTutor(c,request){
 const context=promptFor(c,'Use this reference to answer my follow-up questions.');
 const threadKey=JSON.stringify([c.module,c.front,c.back]);
 if(!tutorThreads.has(threadKey))tutorThreads.set(threadKey,[]);
 const history=tutorThreads.get(threadKey);
 const dialog=el('dialog');dialog.className='panel';dialog.style.cssText='width:min(94vw,640px);max-height:88dvh;overflow:auto;margin:auto;color:var(--ink);background:var(--panel);padding:16px;border:1px solid var(--line);border-radius:15px';
 const top=el('div',undefined,'row spread');top.append(el('h2','AI study tutor'),makeButton('Close',()=>dialog.close()));dialog.append(top,el('p',c.front,'muted'));
 const setup=el('details');setup.append(el('summary','Tutor connection settings'));
 const label=el('label','Vercel tutor endpoint','muted');const endpoint=el('input');endpoint.type='url';endpoint.placeholder='https://your-project.vercel.app/api/tutor';endpoint.value=tutorEndpoint;endpoint.style.cssText='width:100%;padding:10px;margin:6px 0';
 const pwLabel=el('label','Private tutor password','muted');const password=el('input');password.type='password';password.autocomplete='off';password.value=tutorPassword;password.placeholder='Password configured on server';password.style.cssText=endpoint.style.cssText;
 label.append(endpoint);pwLabel.append(password);setup.append(label,pwLabel,el('p','The API key stays on your server. Password and endpoint are kept only in memory until the app is reloaded.','muted'));dialog.append(setup);
 const log=el('div');log.setAttribute('role','log');log.setAttribute('aria-live','polite');log.style.cssText='max-height:40dvh;overflow:auto;margin:12px 0';dialog.append(log);
 function showHistory(){log.replaceChildren();for(const m of history){const bubble=el('div',undefined,'panel');bubble.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;padding:10px;margin:6px 0;box-shadow:none';bubble.append(el('small',m.role==='user'?'You':'AI tutor'),el('p',m.content));log.append(bubble)}log.scrollTop=log.scrollHeight;}
 const form=el('form');const input=el('textarea');input.rows=3;input.maxLength=5000;input.required=true;input.placeholder='Ask a follow-up question';input.setAttribute('aria-label','Question');input.style.cssText='width:100%;font:inherit;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--panel);color:var(--ink)';
 const submit=el('button','Send','pill primary');submit.type='submit';const row=el('div',undefined,'row');row.append(submit,makeButton('Open in ChatGPT instead',()=>window.open('https://chatgpt.com/?q='+encodeURIComponent(promptFor(c,input.value.trim()||request)),'_blank','noopener,noreferrer')),makeButton('Clear chat',()=>{if(submit.disabled)return;history.length=0;showHistory()}));form.append(input,row);dialog.append(form);const status=el('p','','muted');status.setAttribute('role','status');dialog.append(status);
 function connection(){try{const u=new URL(endpoint.value.trim());if(u.protocol!=='https:'||!u.hostname.endsWith('.vercel.app')||u.pathname!=='/api/tutor'||u.username||u.password||u.search||u.hash)throw Error();if(password.value.length<24)throw Error();tutorEndpoint=u.href;tutorPassword=password.value;return true}catch{setup.open=true;status.textContent='Enter your HTTPS Vercel /api/tutor URL and private password (at least 24 characters).';return false}}
 form.onsubmit=async e=>{e.preventDefault();if(submit.disabled||!input.value.trim()||!connection())return;const q=input.value.trim();const pending={role:'user',content:q};history.push(pending);showHistory();input.value='';submit.disabled=true;status.textContent='Waiting for tutor…';
 try{const messages=history.slice(-15).map(m=>({role:m.role,content:m.content.slice(0,5000)}));while(JSON.stringify({context,messages}).length>34000&&messages.length>1)messages.shift();const response=await fetch(tutorEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+tutorPassword},body:JSON.stringify({context,messages}),signal:AbortSignal.timeout(65000)});const data=await response.json();if(!response.ok||typeof data.answer!=='string')throw Error(data.error||'Tutor request failed.');history.push({role:'assistant',content:data.answer});if(history.length>40)history.splice(0,history.length-40);status.textContent='';showHistory();}
 catch(error){if(history.at(-1)===pending)history.pop();input.value=q;status.textContent='Unable to answer: '+(error.message||'Connection error');showHistory()}finally{submit.disabled=false}
 };
 input.value=request;setup.open=!tutorEndpoint||!tutorPassword;showHistory();dialog.addEventListener('close',()=>dialog.remove(),{once:true});document.body.append(dialog);dialog.showModal();if(setup.open){endpoint.focus()}else{form.requestSubmit()}
}
function tutorPanel(c){
 const panel=el('section',undefined,'panel');panel.style.marginTop='12px';panel.append(el('h3','Ask ChatGPT'),el('p','Chat in the app with this card’s context once your private tutor server is connected. Internet required.','muted'));
 const actions=el('div',undefined,'row');[['Explain','Explain simply, with one original example and relevant exceptions.'],['Exam traps','Explain common exam traps and how to avoid them.'],['Quiz me','Give one CPA-style MCQ, wait for my answer, then grade it.']].forEach(([label,request])=>actions.append(makeButton(label,()=>openTutor(c,request))));panel.append(actions,el('p','Calculation practice / conceptual application','muted'));
 const difficulty=el('div',undefined,'row');levels.forEach((l,i)=>difficulty.append(makeButton(l,()=>openTutor(c,'Give one '+l.toLowerCase()+' original calculation exercise with '+['one rule and simple numbers','two or more interacting rules','multiple interacting rules and traps'][i]+'. Wait for my answer before showing each step.'))));panel.append(difficulty);
 const form=el('form');form.style.marginTop='10px';const input=el('input');input.type='search';input.required=true;input.placeholder='Your follow-up question…';input.setAttribute('aria-label','Follow-up question');const submit=el('button','Ask ChatGPT','pill primary');submit.type='submit';form.append(input,submit);form.onsubmit=e=>{e.preventDefault();if(input.value.trim())openTutor(c,input.value.trim());};panel.append(form);
 const copy=makeButton('Copy card prompt',async()=>{const p=promptFor(c,input.value.trim()||'Explain this flashcard.');try{await navigator.clipboard.writeText(p);copy.textContent='Copied';}catch{const ta=el('textarea');ta.value=p;ta.setAttribute('aria-label','Copy prompt manually');ta.style.width='100%';panel.append(ta);ta.select();}});copy.style.marginTop='8px';panel.append(copy);
 if(sets.some(x=>x[0]===c.module)){const b=makeButton('Chapter worked examples',()=>{chapter=String(c.module);level='all';switchTab('calcs');});b.style.marginTop='8px';panel.append(b);}return panel;
}
function calcPage(){const root=document.querySelector('#main');root.replaceChildren(el('h2','Worked calculations'),el('p','Try the problem before revealing the solution. Original, simplified examples; use NINJA MCQs for full exam application.','muted'));
 function picker(label,id,options,value,change){const l=el('label',label,'muted');l.htmlFor=id;const sel=el('select');sel.id=id;options.forEach(([v,t])=>{const o=el('option',t);o.value=v;sel.append(o)});sel.value=value;sel.onchange=()=>{change(sel.value);draw()};root.append(l,sel);}
 picker('NINJA chapter','calc-chapter',[['all','All calculation chapters'],...modules.filter(m=>sets.some(x=>x[0]===m.id)).map(m=>[String(m.id),'REG '+m.id+' · '+m.title])],chapter,v=>chapter=v);
 picker('Difficulty','calc-level',[['all','All levels — easy to hard'],...levels.map(x=>[x,x])],level,v=>level=v);
 const list=el('div');root.append(list);function draw(){list.replaceChildren();let count=0;sets.slice().sort((a,b)=>a[0]-b[0]).forEach(([m,title,source,examples])=>{if(chapter!=='all'&&chapter!==String(m))return;const sec=el('section',undefined,'panel');sec.append(el('small','REG '+m+' · '+modules.find(x=>x.id===m).title),el('h3',title));examples.forEach(([q,a],i)=>{if(level!=='all'&&level!==levels[i])return;count++;const d=el('details',undefined,'module');d.append(el('summary',levels[i]+' · Open problem'));const body=el('div');body.style.padding='0 12px 12px';body.append(el('p',q));const answer=el('details');answer.append(el('summary','Reveal worked solution'),el('p',a));body.append(answer,makeButton('Ask ChatGPT about problem',()=>openTutor({module:m,front:q,back:a},'Explain the solution step by step, then provide a similar practice problem.')));d.append(body);sec.append(d)});if(source){const a=el('a','IRS reference');a.href=source;a.target='_blank';a.rel='noopener noreferrer';const p=el('p',undefined,'footer');p.append(a);sec.append(p)}list.append(sec)});list.prepend(el('p',count+' worked problems · Easy → medium → hard','muted'));}draw();}
const nav=document.querySelector('nav .inner');const navButton=el('button','Calculations');navButton.dataset.tab='calcs';nav.insertBefore(navButton,nav.querySelector('[data-tab="numbers"]'));
const oldDraw=drawCard;drawCard=function(){oldDraw();const c=cards.find(c=>c.id===queue[pos]);if(c)document.querySelector('#card-area').append(tutorPanel(c));};
const oldRender=render;render=function(){if(tab!=='calcs'){oldRender();return;}document.querySelectorAll('nav button').forEach(b=>{b.classList.toggle('active',b.dataset.tab===tab);b.setAttribute('aria-current',b.dataset.tab===tab?'page':'false')});calcPage();};
const css=el('style','@media(max-width:420px){nav .inner{gap:1px;padding:5px 3px}nav button{font-size:11px;padding:5px 2px}}');document.head.append(css);render();
})();
