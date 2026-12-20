const fs=require('fs'); require('/home/user/webtool/core.js');
const rd=f=>{const b=fs.readFileSync(f);return new Float32Array(b.buffer,b.byteOffset,b.length/4)};
(async()=>{
 for (const s of ['mix1','mix2']){ const r=await PitchCore.analyze(rd(`/home/user/work/${s}.f32`),null,null,()=>{}); const {rows,curve,...rest}=r; console.log(s,JSON.stringify(rest)); console.log(rows.slice(0,5).map(r=>JSON.stringify(r)).join('\n'));}
 const r=await PitchCore.analyze(rd(`/home/user/work/sing1.f32`),rd(`/home/user/work/kxa.f32`),155,()=>{}); console.log('sing1',r.lech,r.even,r.fit,r.rows.length, r.rows.map(x=>x.cents).join(','));
})();
