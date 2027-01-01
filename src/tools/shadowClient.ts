import questions from '../data/shadowQuestions.json';
import { shadowText } from './shadowText';
import { API_URL } from '../data/tools';

type Q=typeof questions[number];
const root=document.getElementById('shadow')!;
const lang=(root.dataset.lang||'en') as 'en'|'sl'|'de';
const li={en:0,sl:1,de:2}[lang];
const t=(k:keyof typeof shadowText)=>shadowText[k][li];
const $=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T;

function el(tag:string,text?:string,cls?:string){
 const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;
}
function button(text:string,fn:()=>void,secondary=true){
 const b=el('button',text,'btn '+(secondary?'btn--secondary':'btn--primary')) as HTMLButtonElement;
 b.type='button';b.addEventListener('click',fn);return b;
}
function message(text:string,error=false){
 const m=$('shadow-message');m.textContent=text;m.className=error?'error':'';
}
async function api(path:string,body:unknown,token?:string){
 const headers:Record<string,string>={'Content-Type':'application/json'};
 if(token)headers.Authorization='Bearer '+token;
 const res=await fetch(API_URL+path,{method:'POST',headers,body:JSON.stringify(body),credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'});
 const data=await res.json().catch(()=>({}));
 if(!res.ok)throw new Error(data.error||'server_error');
 return data;
}
function errorText(e:unknown){
 const code=e instanceof Error?e.message:'';
 if(code==='rate_limited')return t('rateLimited');
 if(code==='closed')return t('closed');
 if(code==='not_found'||code==='forbidden')return t('notFound');
 return t('error');
}

function selectTab(name:string){
 for(const n of ['demo','sample','team']){
  $('shadow-'+n).hidden=n!==name;
  $('tab-'+n).setAttribute('aria-selected',String(n===name));
 }
 message('');
}
for(const n of ['demo','sample','team']){
 $('tab-'+n).addEventListener('click',()=>selectTab(n));
 $('tab-'+n).addEventListener('keydown',e=>{
  const names=['demo','sample','team'];
  let i=names.indexOf(n);
  if(e.key==='ArrowRight')i=(i+1)%3;else if(e.key==='ArrowLeft')i=(i+2)%3;else return;
  e.preventDefault();selectTab(names[i]);$('tab-'+names[i]).focus();
 });
}

function buildForm(form:HTMLFormElement,submitText:string,onSubmit:(answers:Record<string,string[]>)=>Promise<void>|void){
 form.replaceChildren();
 for(const [qi,q] of questions.entries()){
  const fs=el('fieldset');
  fs.append(el('legend',(qi+1)+'. '+q.q[li]));
  if(q.multi)fs.append(el('p',t('multi'),'muted small'));
  const opts=[...q.o.map(o=>({id:o[0],label:o[li+1]})),{id:'skip',label:t('skip')}];
  for(const o of opts){
   const lab=el('label',undefined,'check');
   const input=document.createElement('input');
   input.type=q.multi?'checkbox':'radio';input.name=form.id+'-'+q.id;input.value=o.id;input.dataset.q=q.id;
   if(!q.multi)input.required=true;
   if(q.multi)input.addEventListener('change',()=>{
    if(!input.checked)return;
    const all=Array.from(fs.querySelectorAll<HTMLInputElement>('input'));
    for(const other of all){
     if(other!==input&&(input.value==='skip'||other.value==='skip'))other.checked=false;
    }
   });
   lab.append(input,el('span',o.label));fs.append(lab);
  }
  form.append(fs);
 }
 const submit=el('button',submitText,'btn btn--primary') as HTMLButtonElement;submit.type='submit';form.append(submit);
 form.onsubmit=async e=>{
  e.preventDefault();
  const answers:Record<string,string[]>={};
  for(const q of questions){
   const vals=Array.from(form.querySelectorAll<HTMLInputElement>('input:checked')).filter(i=>i.dataset.q===q.id).map(i=>i.value);
   answers[q.id]=vals.length?vals:['skip'];
  }
  submit.disabled=true;message('');
  try{await onSubmit(answers);}catch(err){message(errorText(err),true);}finally{submit.disabled=false;}
 };
}

function label(q:Q,id:string){
 if(id==='skip')return t('skip');
 return q.o.find(o=>o[0]===id)?.[li+1]||id;
}

function renderReport(target:HTMLElement,data:any,download=false){
 target.replaceChildren();
 const summary=el('p',t('total')+': '+data.total);target.append(summary);
 const recs:string[]=[];
 const c=(q:string,a:string)=>Number(data.results?.[q]?.[a]||0);
 if(c('account','personal')||c('account','both'))recs.push(t('recAccount'));
 if(c('data','personal')||c('data','financial')||c('data','internal')||c('data','source'))recs.push(t('recData'));
 if(c('integrations','yes'))recs.push(t('recAgents'));
 if(c('policy','no')||c('policy','partly')||c('policy','norules')||c('training','no'))recs.push(t('recTraining'));
 if(recs.length){
  target.append(el('h3',t('recommendations')));
  const ul=el('ul');for(const r of recs)ul.append(el('li',r));target.append(ul);
 }
 const textLines=[t('reportTitle'),t('total')+': '+data.total,''];
 for(const q of questions){
  const box=el('div',undefined,'report-q');box.append(el('h3',q.q[li]));textLines.push(q.q[li]);
  const row=data.results?.[q.id]||{};
  for(const id of [...q.o.map(o=>o[0]),'skip']){
   const v=row[id];
   if(v===0||v===undefined)continue;
   const r=el('div',undefined,'bar-row');
   const bar=el('div',undefined,'bar');const fill=el('span');
   fill.style.width=v===null?'0%':Math.round(100*v/data.total)+'%';bar.append(fill);
   const value=v===null?t('hidden'):String(v);
   r.append(el('span',label(q,id)),bar,el('span',value));box.append(r);
   textLines.push('- '+label(q,id)+': '+value);
  }
  textLines.push('');target.append(box);
 }
 target.append(el('p',t('hiddenNote'),'muted small'));
 if(download){
  target.append(button(t('download'),()=>{
   const blob=new Blob([textLines.join('\n')+'\n'+t('hiddenNote')+'\n'],{type:'text/plain;charset=utf-8'});
   saveBlob(blob,'shadow-ai-report.txt');
  }));
 }
}
function saveBlob(blob:Blob,name:string){
 const url=URL.createObjectURL(blob);const a=document.createElement('a');
 a.href=url;a.download=name;document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}

function initDemo(){
 const form=$<HTMLFormElement>('demo-form');
 buildForm(form,t('demoSubmit'),answers=>{
  const panel=$('shadow-demo');
  const result=el('div');
  result.append(el('h3',t('demoResult')),el('p',t('demoResultInfo')));
  const recs:string[]=[];
  if(answers.account.some(a=>a==='personal'||a==='both'))recs.push(t('recAccount'));
  if(answers.data.some(a=>['personal','financial','internal','source'].includes(a)))recs.push(t('recData'));
  if(answers.integrations.includes('yes'))recs.push(t('recAgents'));
  if(answers.policy.some(a=>['no','partly','norules'].includes(a))||answers.training.includes('no'))recs.push(t('recTraining'));
  if(!recs.length)recs.push(t('recDefault'));
  const ul=el('ul');recs.forEach(r=>ul.append(el('li',r)));result.append(ul);
  const actions=el('div',undefined,'actions');
  actions.append(button(t('again'),()=>{initDemo();root.scrollIntoView({block:'start'});}),button(t('tabSample'),()=>selectTab('sample')));
  result.append(actions);
  form.replaceChildren(result);
  root.scrollIntoView({block:'start'});
 });
}
initDemo();

// Fixed fictional data for the sample report.
const sampleRows:Record<string,Record<string,number|null>>={
 frequency:{daily:12,weekly:8,rarely:5},
 tools:{chatgpt:18,copilot:11,gemini:6,claude:5,translation:9,coding:null},
 account:{work:10,personal:null,both:9,unsure:null},
 data:{public:20,internal:9,personal:5,financial:null},
 integrations:{yes:7,no:15,unsure:null},
 policy:{yes:6,partly:10,no:9},
 training:{yes:8,no:17},
 help:{rules:16,tool:12,training:14},
};
renderReport($('sample-report'),{total:25,results:sampleRows});

const createForm=$<HTMLFormElement>('create-form');
createForm.addEventListener('submit',async e=>{
 e.preventDefault();
 const b=createForm.querySelector('button')!;b.disabled=true;message('');
 try{
  const data=await api('/api/surveys',{});
  history.replaceState(null,'', '#admin='+data.id+'.'+data.adminToken);
  await route(true);
 }catch(err){message(errorText(err),true);}finally{b.disabled=false;}
});

function linkFor(fragment:string){
 return location.origin+location.pathname+fragment;
}
function linkField(parent:HTMLElement,title:string,value:string){
 const lab=el('label',title,'field') as HTMLLabelElement;
 const input=document.createElement('input');input.type='text';input.readOnly=true;input.value=value;
 lab.append(input);parent.append(lab);
 parent.querySelectorAll('.copy-last').forEach(x=>x.classList.remove('copy-last'));
 const b=button(t('copy'),async()=>{
  try{await navigator.clipboard.writeText(value);message(t('copied'));}
  catch{input.select();document.execCommand('copy');}
 });
 b.classList.add('copy-last');b.style.marginBottom='1.25rem';parent.append(b);
}

function preserveLanguageLinks(){
 const h=location.hash;
 if(!/^#(survey|admin)=/.test(h))return;
 document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach(a=>{
  const u=new URL(a.href,location.href);
  if(u.origin===location.origin&&/^\/(?:(sl|de)\/)?shadow-ai\/$/.test(u.pathname))a.href=u.origin+u.pathname+h;
 });
}

async function route(created=false){
 preserveLanguageLinks();
 const h=location.hash;
 const content=$('team-content');
 const admin=h.match(/^#admin=([A-Za-z0-9_-]{22})\.([A-Za-z0-9_-]{43})$/);
 const survey=h.match(/^#survey=([A-Za-z0-9_-]{22})$/);
 if(!admin&&!survey){
  content.hidden=true;$('team-create').hidden=false;return;
 }
 selectTab('team');
 $('team-create').hidden=true;content.hidden=false;content.replaceChildren(el('p',t('loading')));
 try{
  if(admin){
   const [,id,token]=admin;
   const data=await api('/api/surveys/admin',{id,action:'view'},token);
   content.replaceChildren();
   content.append(el('h2',t('manageTitle'),'tool-panel-title'));
   if(created)content.append(el('p',t('saveWarning'),'notice'));
   linkField(content,t('participantLink'),linkFor('#survey='+id));
   linkField(content,t('adminLink'),linkFor('#admin='+id+'.'+token));
   if(!data.closed){
    content.append(el('p',data.ready?t('openReady'):t('openWaiting')));
    const actions=el('div',undefined,'actions');
    actions.append(button(t('refresh'),()=>void route()));
    actions.append(button(t('close'),async()=>{
     if(!confirm(data.ready?t('closeConfirm'):t('closeLowConfirm')))return;
     try{await api('/api/surveys/admin',{id,action:'close'},token);await route();}
     catch(e){message(errorText(e),true);}
    },false));
    content.append(actions);
   }else if(data.insufficient){
    content.append(el('p',t('insufficient')));
   }else{
    const r=el('div');content.append(r);renderReport(r,data,true);
   }
   const del=el('div',undefined,'actions');
   del.append(button(t('delete'),async()=>{
    if(!confirm(t('deleteConfirm')))return;
    try{
     await api('/api/surveys/admin',{id,action:'delete'},token);
     history.replaceState(null,'',location.pathname);
     await route();selectTab('team');message(t('deleted'));
    }catch(e){message(errorText(e),true);}
   }));
   content.append(del);
  }else if(survey){
   const id=survey[1];
   const status=await api('/api/surveys/status',{id});
   content.replaceChildren();
   content.append(el('h2',t('participateTitle'),'tool-panel-title'),el('p',t('participateInfo'),'notice'));
   if(status.closed){content.append(el('p',t('closed')));}
   else{
    let done=false;
    try{done=sessionStorage.getItem('crrz-survey-'+id)==='1';}catch{}
    if(done)content.append(el('p',t('already')));
    else{
     const form=document.createElement('form');form.id='participant-form';content.append(form);
     buildForm(form,t('submit'),async answers=>{
      await api('/api/surveys/respond',{id,answers});
      try{sessionStorage.setItem('crrz-survey-'+id,'1');}catch{}
      content.replaceChildren(el('h2',t('thanks'),'tool-panel-title'),el('p',t('thanksInfo')));
      root.scrollIntoView({block:'start'});
     });
    }
   }
  }
 }catch(e){
  content.replaceChildren(el('p',errorText(e),'error'));
  content.append(button(t('refresh'),()=>void route()));
 }
 root.scrollIntoView({block:'start'});
}
window.addEventListener('hashchange',()=>void route());
void route();
