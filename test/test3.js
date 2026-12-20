const fs=require('fs'); require('/home/user/webtool/core.js');
const rd=f=>{const b=fs.readFileSync(f);return new Float32Array(b.buffer,b.byteOffset,b.length/4)};
(async()=>{ for (const band of [[50,200],[50,260],[60,400],[110,2000]]){ PitchCore.setBand(band); const o=[];
 for (const s of ['mix1','mix2']){ const r=await PitchCore.analyze(rd(`/home/user/work/${s}.f32`),null,null,()=>{}); o.push(r.lech+'('+r.conf+') fit'+r.fit);} console.log(band,o.join('  ')); }})();
