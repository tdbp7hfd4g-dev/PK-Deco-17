function calculate(p,S){
 const {F32:d,F33:t,Y5:bd,Y6:bs,Y7:bt,X8:v2,X9:v1}=p;
 const out={};
 if(Number.isFinite(d)&&Number.isFinite(t)&&d>0&&t>0){
 const a=S['Tabela 3'],b=S['Tabela 4'];
 const next=(rows)=>Math.min(...rows.filter(r=>r.depth>=d).map(r=>r.depth));
 let depth=next(a.rows),rows=a.rows.filter(r=>r.depth===depth&&typeof r.time==='number'&&r.time>=t),table=3,src=a;
 if(!rows.length){table=4;src=b;depth=next(b.rows);rows=b.rows.filter(r=>r.depth===depth&&typeof r.time==='number'&&r.time>=t);}
 if(!rows.length)out.error='BRAK PROFILU W TABELACH 3 I 4';
 else {
 const time=Math.min(...rows.map(r=>r.time));
 // Tabela 4: MATCH in the source workbook returns the first row at this depth.
 const r=table===3?rows.find(r=>r.time===time):b.rows.find(r=>r.depth===depth);
 const offset=r.stops.filter(x=>x==='-').length;
 const air=x=>parseFloat(String(x))||0,oxy=x=>{const m=String(x).match(/\(([^)]+)\)/);return m?Number(m[1]):air(x)};
 const stops=r.stops.slice(offset).map((x,i)=>({depth:src.headers[offset+i],raw:x,air:air(x),oxygen:oxy(x)}));
 const first=stops[0]?.depth||0,speed=(d-first)/r.ascent;
 const sum=k=>stops.reduce((s,x)=>s+x[k],0),surfaceMinute=stops.some(stop=>Number.isFinite(stop.depth)&&stop.depth>0)?1:0;
 out.profile={table,row:r.row,depth,time,ascent:r.ascent,speed,stops,totalAir:sum('air')+t+r.ascent+surfaceMinute,totalOxygen:sum('oxygen')+t+r.ascent+surfaceMinute,decoAir:sum('air')+r.ascent+surfaceMinute,decoOxygen:sum('oxygen')+r.ascent+surfaceMinute,metres:metres(d,first,x=>(d-x)/speed,76)};
 }}else out.error='Wpisz dodatnią głębokość i czas nurkowania.';
 if([bd,bs,bt,v2,v1].every(Number.isFinite)&&bs>=0&&bt>0&&v1>0&&v2>0&&bd>=bs&&(bd-bs)>=Math.min(v1,v2)*bt-1e-9&&(bd-bs)<=Math.max(v1,v2)*bt+1e-9){
 const fast=v2===v1?bt:((bd-bs)-v1*bt)/(v2-v1),slow=bt-fast,change=bd-v2*fast;
 out.bell={fast,slow,change,end:change-v1*slow,metres:metres(bd,bs,x=>Math.max(0,bd-Math.max(x,change))/v2+Math.max(0,Math.min(bd,change)-x)/v1,75)};
 }else out.bellError='Podane prędkości i czas nie pozwalają pokonać odległości do przystanku. Sprawdź pięć pól dzwonu.';
 return out;
}
function metres(start,end,time,limit){let a=[];for(let x=start;a.length<limit;){a.push({depth:x,time:time(x)});if(x<=end)break;x=Math.max(end,x-1)}return a}
if(typeof module!=='undefined')module.exports={calculate,metres};

function hasOxygenStops(stops){return stops.some(stop=>Number.isFinite(stop.depth)&&stop.depth>0&&Number(String(stop.raw??stop.tx??'').match(/\(([^)]+)\)/)?.[1].replace(',','.'))>0)}
