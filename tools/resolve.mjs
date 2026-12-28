// Holt für jeden Song den Link zur offiziellen 30-Sekunden-Hörprobe (Apple iTunes Search API).
import fs from 'node:fs';
const {SONGS,pick,matches,query}=new Function(fs.readFileSync('songs.js','utf8')+';return{SONGS,pick,matches,query}')();
let old={};try{old=JSON.parse(fs.readFileSync('previews.json','utf8'))}catch{}
const out={},miss=[],year=[],wait=ms=>new Promise(r=>setTimeout(r,ms));
for(const s of SONGS){
  const k=s.t+'|'+s.a;if(old[k]){out[k]=old[k];continue}
  let hit=null;
  for(let n=0;n<4;n++){
    try{
      const r=await fetch('https://itunes.apple.com/search?entity=song&country=de&limit=25&term='+encodeURIComponent(query(s)));
      if(!r.ok){console.log(r.status,k);await wait(30000);continue}
      const res=(await r.json()).results;hit=pick(res,s);
      if(hit){const y=Math.min(...matches(res,s).map(r=>+(r.releaseDate||'').slice(0,4)||9999));if(!s.q&&y!=s.y)year.push(`${k}: Liste ${s.y}, Apple ${y}`)}
      break;
    }catch(e){console.log(String(e),k);await wait(10000)}
  }
  if(hit)out[k]=[hit.previewUrl,hit.trackViewUrl];else miss.push(k);
  await wait(3200);
}
fs.writeFileSync('previews.json',JSON.stringify(out).replace(/\],/g,'],\n'));
console.log(Object.keys(out).length+' von '+SONGS.length+' gefunden');
console.log('Ohne Hörprobe:\n'+miss.join('\n'));console.log('Jahr prüfen:\n'+year.join('\n'));
fs.writeFileSync('pruefung.txt','Ohne Hörprobe:\n'+SONGS.map(s=>s.t+'|'+s.a).filter(k=>!out[k]).join('\n')+'\n\nJahr weicht ab (neue Songs):\n'+year.join('\n')+'\n');
