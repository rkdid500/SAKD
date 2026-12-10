// 차량리스 전용 글꼴 줄이기: index.html에 쓰인 글자만 남김. 문구를 바꾸면 다시 실행
// 사용: npm i subset-font@2 후  node fonts/make-subset.js index.html ../../fonts fonts (corp 폴더에서 실행)
const fs=require("fs"),path=require("path"),subsetFont=require("subset-font");
const [html,srcDir,outDir]=process.argv.slice(2);
const txt=fs.readFileSync(html,"utf8");
let chars=new Set(txt);
for(let c=0x20;c<0x7f;c++)chars.add(String.fromCharCode(c));
for(const c of "·…“”‘’₩–—→←↑↓★☆✓%※ⓒ©")chars.add(c);
const text=[...chars].filter(c=>c.codePointAt(0)>=0x20).join("");
fs.mkdirSync(outDir,{recursive:true});
(async()=>{for(const w of ["Regular","Medium","SemiBold","Bold","ExtraBold","Black"]){
  const buf=fs.readFileSync(path.join(srcDir,`Pretendard-${w}.woff2`));
  const out=await subsetFont(buf,text,{targetFormat:"woff2"});
  fs.writeFileSync(path.join(outDir,`Pretendard-${w}.sub.woff2`),out);
  console.log(w,buf.length,"->",out.length);
}})();
