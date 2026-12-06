import {readFileSync} from 'fs';
const js=readFileSync(process.argv[2],'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
const els={},H={},store={};
const el=()=>({innerHTML:'',scrollTop:0,hidden:false,classList:{add(){},remove(){}},textContent:'',focus(){}});
const document={querySelector:s=>els[s]??=el(),getElementById:()=>null,documentElement:{},addEventListener:(t,f)=>H[t]=f};
let _h='';const location={get hash(){return _h},set hash(v){_h=v?(v.startsWith('#')?v:'#'+v):''}};
const localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v};
class FormData{get(k){return {km0:'3',ky0:'2025',from:'9',to:'19',ok:'on'}[k]}}
let hc;const addEventListener=(t,f)=>{if(t==='hashchange')hc=f};
new Function('document','location','localStorage','addEventListener','FormData','navigator','setTimeout','clearTimeout',js)(document,location,localStorage,addEventListener,FormData,{geolocation:{getCurrentPosition:ok=>ok({coords:{latitude:13.11179621,longitude:80.20264269}})}},()=>0,()=>0);
let last='';const app=()=>els['#app'].innerHTML;
const sync=()=>{if(location.hash!==last){last=location.hash;hc()}};
const nav=h=>{location.hash=h;sync()};
const click=(act,v,id)=>{H.click({target:{closest:()=>({dataset:{act,v,id}})},preventDefault(){}});sync()};
const submit=(id,f)=>{H.submit({target:{id,...f},preventDefault(){}});sync()};
const bad=[];const check=(label,must)=>{const a=app();if(!a||/undefined|NaN|\[object/.test(a))bad.push(label+': '+(a.match(/.{0,40}(undefined|NaN|\[object).{0,40}/)?.[0]||'empty'));if(must&&!a.includes(must))bad.push(label+': missing "'+must+'"')};
const routes=['welcome','location','waitlist','home','nanny-lakshmi','login','family','shortlist','invite','compare','share','trial-lakshmi','trials','kit','hire','account'];
for(const lang of ['en','hi']){
  click('lang',lang);
  for(const r of routes){nav(r);check(lang+' empty-state '+r)}
}
click('lang','en');
nav('home');check('first visit','Find a nanny you both trust');check('lang switch','lsw');
click('heart','','lakshmi');check('gated to login');
submit('loginf',{ph:{value:'9876543210'},agree:{checked:true}});
submit('loginf',{code:{value:'123456'}});check('family after login','About your family');
submit('famf',{});check('back after family');
nav('home');click('heart','','mary');check('banner add partner','Decide together');
nav('invite');submit('invf',{pn:{value:'Arjun'},pp:{value:'9123456789'}});check('invited','Arjun is invited');
nav('home');check('waiting banner','Waiting for Arjun');
nav('invite');click('pjoin');nav('home');check('unseen banner','Arjun has not seen');
nav('shortlist');click('pvotes');click('vote','yes','lakshmi');check('both like on card','You both like her');check('labelled shortlist','Shortlisted');
nav('home');check('both banner','You both like Lakshmi');
nav('compare');check('compare','Verdicts');click('cmp','sunita');
nav('share');check('share','wa.me');
nav('trial-lakshmi');submit('trialf',{addr:{value:'Flat 1'}});check('needs location','Pick your address');click('geo');check('encode 13.11179621,80.20264269','4T3-96F-42L7');click('unloc');H.input({target:{id:'q',value:'4p3 jk8 52c9'}});if(!els['#sug'].innerHTML.includes('DIGIPIN 4P3-JK8-52C9'))bad.push('digipin suggestion');click('pick','dp:4P3JK852C9');check('decode 4P3JK852C9','12.971601,77.594584');click('unloc');click('pick','pl:0');check('place pick','27th Main Road');submit('trialf',{addr:{value:'Flat 1, HSR'}});check('trials','Request sent');
click('next');click('next');check('confirmed','Arjun');check('trial address','4P3-');nav('home');check('kit banner','trial-day kit');
nav('kit');check('kit','Watch for');nav('trials');click('next');nav('hire');click('accept','','lakshmi');nav('home');check('first week','Her first week');
nav('location');submit('pinf',{q:{value:'4P3-JK8-52C9'}});check('digipin outside areas','that area');nav('location');submit('pinf',{q:{value:'indira'}});check('search to area','Nannies near you');nav('location');submit('pinf',{q:{value:'zzz'}});check('no match','No match');
click('lang','hi');for(const r of routes){nav(r);check('hi full-state '+r)}
console.log(bad.length?'PROBLEMS:\n'+bad.join('\n'):'all '+(routes.length*3+30)+' checks passed');
