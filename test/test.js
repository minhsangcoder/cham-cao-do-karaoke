const fs=require('fs'); require('/home/user/webtool/core.js');
const rd=f=>{const b=fs.readFileSync(f);return new Float32Array(b.buffer,b.byteOffset,b.length/4)};
(async()=>{
 for (const [s,k,st] of [['sing1','kxa',155],['sing2','ktimem',32.8],['sing1','kxa',null],['sing2','ktimem',null]]){
  const t=Date.now();
  const r=await PitchCore.analyze(rd(`/home/user/work/${s}.f32`),rd(`/home/user/work/${k}.f32`),st,()=>{});
  console.log(s,k,st,'time',(Date.now()-t)/1000,'s');
  const {rows,curve,...rest}=r; console.log(rest); console.log(rows.slice(0,6));
 }
})();
