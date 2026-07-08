'use client';
import {Interview,Settings,defaultSettings,emptyInterview,defaultGroups,defaultAges,genders,targets,categories} from './types';
const K='pkg-interviews-v1', S='pkg-settings-v1', AUTH='pkg-auth-v1';
export const isAuthed=()=> typeof window!='undefined' && localStorage.getItem(AUTH)==='1';
export const login=(p:string)=>{const ok=p===(process.env.NEXT_PUBLIC_DEMO_PASSWORD||'admin123'); if(ok)localStorage.setItem(AUTH,'1'); return ok};
export const logout=()=>localStorage.removeItem(AUTH);
export const getSettings=():Settings=> typeof window=='undefined'?defaultSettings:JSON.parse(localStorage.getItem(S)||'null')||defaultSettings;
export const saveSettings=(s:Settings)=>localStorage.setItem(S,JSON.stringify(s));
export const getInterviews=():Interview[]=>{if(typeof window=='undefined')return []; const v=localStorage.getItem(K); if(v)return JSON.parse(v); const seed=makeSeed(); localStorage.setItem(K,JSON.stringify(seed)); return seed};
export const saveInterviews=(a:Interview[])=>localStorage.setItem(K,JSON.stringify(a));
export const nextCode=()=>`R${String(getInterviews().length+1).padStart(3,'0')}`;
export const upsert=(i:Interview)=>{const a=getInterviews(); const idx=a.findIndex(x=>x.id===i.id); i.updatedAt=new Date().toISOString(); idx>=0?a[idx]=i:a.unshift(i); saveInterviews(a); return i};
export const removeInterview=(id:string)=>saveInterviews(getInterviews().filter(x=>x.id!==id));
export const makeSeed=()=>Array.from({length:20},(_,n)=>{const i=emptyInterview(`R${String(n+1).padStart(3,'0')}`); i.id=`seed-${n+1}`; i.group=defaultGroups[n%6]; i.gender=genders[n%4]; i.age=defaultAges[n%6]; i.status=n%7===0?'待完善':'已完成'; i.package.score=([5,4,3,4,2] as any)[n%5]; i.logo.score=([3,4,5,2,4] as any)[n%5]; const ppos=['更年轻清爽','挺高级，有品质感','颜色跳出来','信息层级清楚','比现在更现代']; const pneg=['蓝色有点冷','第一眼不像牛奶','信息稍微多','少了原来的亲和感','字体有点挤']; const lpos=['Logo单看挺现代','字体有记忆点','更国际化','线条干净','比原来年轻']; const lneg=['放包装上有点小','识别度不够','变化有点大','颜色不够突出','传承感弱']; i.package.positive=ppos[n%5]; i.package.negative=pneg[n%5]; i.logo.positive=lpos[n%5]; i.logo.negative=lneg[n%5]; i.package.impression=['年轻','高级','清爽','像饮料','犹豫'][n%5]; i.logo.impression=['现代','陌生','稳重','不突出','还行'][n%5]; i.package.keywords=['年轻','高级',n%2?'信息过多':'清爽']; i.logo.keywords=['现代',n%3?'识别度低':'国际化']; i.package.quote=`${ppos[n%5]}，但是${pneg[n%5]}。`; i.logo.quote=`${lpos[n%5]}，不过${lneg[n%5]}。`; i.suggestion.text=['把Logo放大一点','强化品牌标识露出','包装颜色再暖一点','减少正面信息','让Logo和包装更搭'][n%5]; i.suggestion.target=targets[n%4]; i.suggestion.category=categories[n%categories.length]; i.notes='走廊快访记录，表达比较口语化，有些点需要后续追问。'; return i})
