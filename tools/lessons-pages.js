/* Сторінки уроків для пошуку Google: збирає lesson/*.html і sitemap.xml з матеріалів курсу.
   Після зміни уроків запусти в теці репозиторію:  node tools/lessons-pages.js
   Розв'язки й підказки на ці сторінки навмисно не потрапляють. */
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.join(__dirname,'..');
const SITE='https://whyuxavier.github.io/';
const read=f=>fs.readFileSync(path.join(ROOT,f),'utf8');
const WEB=!fs.existsSync(path.join(ROOT,'lessons.js'));

/* ---------- матеріали курсу ---------- */
function load(){
 const ctx=vm.createContext({});
 if(WEB){const s=read('script.js'),a=s.indexOf('const D='),b=s.indexOf('\n];',s.indexOf('const LESSONS=['))+3;
  vm.runInContext(s.slice(a,b)+';this.O={LESSONS,SLUGS}',ctx);return ctx.O}
 vm.runInContext(read('lessons.js')+';this.O={LESSONS,COURSE,SLUGS}',ctx);return ctx.O;
}
const O=load(),G=WEB?0:O.COURSE.g;
const C=WEB?{repo:'learn-web',name:'Веб-програмування',tail:'HTML, CSS, JavaScript',course:'курсу веб-програмування для школярів',
  ac:['#7a6cc6','#a99df0'],list:'Уроки веб-програмування: HTML, CSS і JavaScript',
  desc:'Теорія всіх уроків курсу веб-програмування: HTML, CSS і JavaScript українською, з прикладами коду.'}
 :{repo:'learn-python-'+G,name:'Python з нуля · '+G+' клас',tail:'Python, '+G+' клас',course:'курсу «Python з нуля», '+G+' клас',
  ac:['#4f6cc4','#8fa6ee'],list:'Уроки Python для '+G+' класу',
  desc:'Теорія всіх уроків Python для '+G+' класу українською: пояснення, приклади коду й часті помилки.'};
const BASE=SITE+C.repo+'/';

/* номер уроку → заголовок для пошуку; уроку немає в списку — сторінки немає.
   Назва в адресі береться зі SLUGS у lessons.js */
const TITLES={0:'Що таке програма, мова програмування і транслятор',1:'Середовище IDLE для Python: оболонка і редактор коду',
 2:'Команда print() у Python: виведення даних і коментарі',3:'Змінні в Python і присвоєння',
 4:'Типи даних у Python: int, float, str, bool',5:'Команда input() у Python: введення даних',
 6:'f-рядки, sep і end у Python: форматоване виведення',7:'Арифметичні операції в Python: // і %',
 8:'Порівняння в Python: True і False',9:'Розгалуження в Python: if та if…else',
 10:'if…elif…else у Python і вкладені умови',11:'Підпрограми в Python: def і виклик',
 12:'Параметри й return у Python: підпрограми з параметрами',13:'Практична робота з Python: проєкт з підпрограмами',
 14:'Перше вікно на tkinter: написи Label',15:'Кнопки й поля введення tkinter: Button і Entry',
 16:'Події та обробники подій у tkinter',17:'Вікна повідомлень у Python: messagebox',
 18:'Практична робота: проєкт з вікнами tkinter',19:'Полотно Canvas у tkinter: малюємо фігури',
 20:'Підсумковий проєкт з Python: малюнок, підпрограми й події'};
const MAP=Object.fromEntries(Object.entries(TITLES).map(([i,t])=>[i,[i+'-'+O.SLUGS[i],t]]));

/* ---------- розмітка ---------- */
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const code=s=>'<pre><code>'+esc(s.replace(/\s+$/,''))+'</code></pre>';
const num=i=>WEB?i+1:i;
const json=o=>JSON.stringify(o).replace(/</g,'\\u003c');
const me={'@type':'Person',name:'Олександр Мрочко',url:'https://github.com/whyuxavier'};
const CSS=`:root{--bg:#f4f5fa;--sf:#fff;--sf2:#fbfcff;--tx:#23242e;--mu:#5f6276;--bd:rgba(60,64,100,.16);--ac:${C.ac[0]};--on:#fff;--ac2:#a87c16;--ok:#2f8a71;--er:#c0455a;--ed:#f7f8fc;--cn:#f7f8fc;--mint:#8fd1bd;--gold:#f0c75e;--c-b:#16897f;--c-s:#2a8450;--c-k:#7a4fd0}
@media(prefers-color-scheme:dark){:root{--bg:#1b1d23;--sf:#24272f;--sf2:#2a2d36;--tx:#e6e7ef;--mu:#a3a5b7;--bd:rgba(255,255,255,.12);--ac:${C.ac[1]};--on:#1b1d23;--ac2:#f0c96a;--ok:#6fcbb8;--er:#ff8a9a;--ed:#181a1f;--cn:#181a1f;--c-b:#5ed4c8;--c-s:#8fd9a8;--c-k:#c4a7ff}}
:root{color-scheme:light dark}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--tx);font:17px/1.65 "Fixel Display",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.w{max-width:780px;margin:0 auto;padding:0 18px}a{color:var(--ac)}:focus-visible{outline:2px solid var(--ac);outline-offset:2px}
.top{display:flex;align-items:center;gap:8px 18px;flex-wrap:wrap;padding:16px 0}.top a{text-decoration:none}.top .b{font-weight:700;color:var(--tx);flex:1}
h1{font-size:clamp(27px,5vw,38px);line-height:1.18;letter-spacing:-.015em;margin:18px 0 6px}h2{font-size:23px;line-height:1.3;margin:38px 0 10px}h3{font-size:18px;margin:24px 0 6px}
.n{color:var(--mu);margin:0 0 20px}code,kbd{font-family:ui-monospace,"Cascadia Mono",Consolas,Menlo,monospace;font-size:.9em;background:var(--bd);border-radius:5px;padding:1px 5px}
pre{margin:10px 0 18px;padding:14px;background:var(--ed);border:1px solid var(--bd);border-radius:12px;overflow:auto;font-size:15px;line-height:1.55;tab-size:4}pre code{background:none;padding:0}
table{border-collapse:collapse;margin:14px 0;width:100%;font-size:16px}th,td{border:1px solid var(--bd);padding:7px 11px;text-align:left;vertical-align:top}th{background:var(--bd)}td code{white-space:normal;overflow-wrap:anywhere}.tw{overflow-x:auto}
.gd{display:grid;grid-template-columns:150px 1fr;gap:16px;align-items:center;margin:16px 0}.gd svg{width:100%;height:auto;display:block;fill:none}.gd p{margin:0}
.ide{margin:14px 0;padding:11px 15px;border-radius:12px;border:1px dashed var(--mu);background:var(--sf2)}
.go{margin:38px 0 0;padding:20px;border:1px solid var(--bd);border-radius:16px;background:var(--sf)}.go h2{margin:0 0 6px}.go p{margin:0 0 16px}
.btn{display:inline-block;padding:11px 20px;border-radius:12px;background:var(--ac);color:var(--on);font-weight:700;text-decoration:none}.btn:hover{filter:brightness(1.07)}
.pn{display:flex;justify-content:space-between;gap:20px;margin:26px 0 48px}.pn a:last-child{text-align:right;margin-left:auto}
ol.l{padding:0;margin:20px 0 34px;list-style:none}ol.l li{border-top:1px solid var(--bd)}ol.l a{display:flex;gap:14px;padding:11px 4px;color:var(--tx);text-decoration:none}ol.l a:hover{color:var(--ac)}ol.l b{color:var(--ac);min-width:1.6em}
@media(max-width:520px){body{font-size:16px}.gd{grid-template-columns:1fr}.gd svg{max-width:190px}}`;
const ICON=(/<link rel="icon"[^>]*>/.exec(read('index.html'))||[''])[0];
const page=(o)=>`<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.desc)}">
<link rel="canonical" href="${o.url}">
<meta property="og:type" content="article">
<meta property="og:locale" content="uk_UA">
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(o.desc)}">
<meta property="og:url" content="${o.url}">
<meta property="og:site_name" content="ІТ-Майстерня">
<meta property="og:image" content="https://whyuxavier.github.io/learn-python-7/og.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Python з нуля, 7 клас">
<meta name="twitter:card" content="summary_large_image">
${ICON}
<link href="https://fonts.cdnfonts.com/css/fixel-display" rel="stylesheet">
<style>${CSS}</style>
<script type="application/ld+json">${json(o.ld)}</script>
</head>
<body><div class="w">
<header class="top"><a class="b" href="../">${esc(C.name)}</a>${o.list?'':'<a href="./">Усі уроки</a>'}<a href="../">Відкрити курс</a></header>
<main>
${o.body}
</main>
</div></body>
</html>
`;
const crumbs=(...a)=>({'@type':'BreadcrumbList',itemListElement:a.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))});
const table=(a,raw)=>'<div class="tw"><table><tbody>'+a.map(c=>'<tr><td><code>'+esc(c[0])+'</code></td><td>'+(raw?c[1]:esc(c[1]))+'</td></tr>').join('\n')+'</tbody></table></div>';

const OUT=path.join(ROOT,'lesson');fs.mkdirSync(OUT,{recursive:true});
for(const f of fs.readdirSync(OUT))if(f.endsWith('.html'))fs.unlinkSync(path.join(OUT,f));
const ids=Object.keys(MAP).map(Number).filter(i=>O.LESSONS[i]);
const url=i=>BASE+'lesson/'+MAP[i][0];
ids.forEach((i,k)=>{
 const l=O.LESSONS[i],[,h]=MAP[i],title=h+(WEB?' — урок для школярів':' — '+C.tail);
 const th=l.th.split('<h3>Як працювати з курсом')[0];
 const exs=(l.exs||[{c:l.ex||''}]).filter(e=>e.c);
 const desc=h+': пояснення українською, приклади коду'+(l.err?', часті помилки':'')+' і практичне завдання. Урок '+num(i)+' безкоштовного '+C.course+'.';
 const p=ids[k-1],n=ids[k+1];
 const body=`<h1>${esc(h)}</h1>
<p class="n">Урок ${num(i)}. ${esc(l.t)}</p>
${th}
${l.cm&&l.cm.length?'<h2>'+(WEB?'Теги й команди':'Команди')+'</h2>\n'+table(l.cm,!WEB):''}
${exs.length?'<h2>'+(exs.length>1?'Приклади коду':'Приклад коду')+'</h2>\n'+exs.map(e=>(e.t?'<h3>'+esc(e.t)+'</h3>':'')+(e.d?'<p>'+e.d+'</p>':'')+code(e.c)).join('\n'):''}
${l.how&&l.how.length?'<h2>Розбір прикладів</h2>\n'+table(l.how,true):''}
${l.err&&l.err.length?'<h2>Часті помилки</h2>\n<ul>'+l.err.map(x=>'<li>'+x+'</li>').join('\n')+'</ul>':''}
<section class="go"><h2>Завдання</h2><p>${WEB?esc(l.task):l.sit||esc(l.t)}</p><a class="btn" href="../#lesson-${MAP[i][0]}">Відкрити завдання</a></section>
<nav class="pn" aria-label="Сусідні уроки">${p===undefined?'':`<a href="${MAP[p][0]}" rel="prev">← ${esc(MAP[p][1])}</a>`}${n===undefined?'':`<a href="${MAP[n][0]}" rel="next">${esc(MAP[n][1])} →</a>`}</nav>`;
 fs.writeFileSync(path.join(OUT,MAP[i][0]+'.html'),page({title,desc,url:url(i),body,ld:{'@context':'https://schema.org','@graph':[
  {'@type':'LearningResource',name:h,description:desc,url:url(i),inLanguage:'uk',isAccessibleForFree:true,learningResourceType:'Урок',author:me,isPartOf:{'@type':'Course',name:C.name,url:BASE,description:C.desc,provider:me}},
  crumbs([C.name,BASE],['Усі уроки',BASE+'lesson/'],[h,url(i)])]}}));
});
fs.writeFileSync(path.join(OUT,'index.html'),page({list:1,title:C.list+' — теорія й приклади',desc:C.desc,url:BASE+'lesson/',
 body:`<h1>${esc(C.list)}</h1>
<p class="n">Теорія й приклади до кожного уроку.</p>
<ol class="l">${ids.map(i=>`<li><a href="${MAP[i][0]}"><b>${num(i)}</b><span>${esc(MAP[i][1])}</span></a></li>`).join('\n')}</ol>`,
 ld:{'@context':'https://schema.org','@graph':[{'@type':'ItemList',name:C.list,itemListElement:ids.map((i,k)=>({'@type':'ListItem',position:k+1,name:MAP[i][1],url:url(i)}))},crumbs([C.name,BASE],['Усі уроки',BASE+'lesson/'])]}}));
const day=new Date().toISOString().slice(0,10);
fs.writeFileSync(path.join(ROOT,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
 [BASE,BASE+'lesson/',...ids.map(url)].map(u=>`  <url><loc>${u}</loc><lastmod>${day}</lastmod></url>`).join('\n')+'\n</urlset>\n');
console.log(C.repo+': '+ids.length+' уроків; без сторінки: '+(O.LESSONS.map((l,i)=>i).filter(i=>!MAP[i]).join(', ')||'немає'));
