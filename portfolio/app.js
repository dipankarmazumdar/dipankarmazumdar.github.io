const $=s=>document.querySelector(s),root=document.documentElement
if(localStorage.theme==='dark')root.classList.add('dark')
$('#mode').onclick=()=>{localStorage.theme=root.classList.toggle('dark')?'dark':'light'}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'))
const kinds=['All','Writing','Speaking','Books','Research']
function art(i){
let a=''
for(let j=0;j<4;j++){
let y=10+j*10
a+='<path d="M26 '+(y+18)+'l40 -18 40 18 -40 18Z" fill="var(--pale)"/>'
for(let k=1;k<9;k++)a+='<path d="M'+(26+k*5)+' '+(y+18+k*2.25)+'l40 -18" stroke-width=".65"/>'
}
return '<svg viewBox="0 0 132 88">'+[a,Array.from({length:12},(_,k)=>'<ellipse cx="66" cy="44" rx="36" ry="15" transform="rotate('+k*15+' 66 44)"/>').join(''),'<path d="M33 26l33 -16 33 16v36L66 78 33 62ZM33 26l33 16 33 -16M66 42v36M33 62l33 -16 33 16M66 46V10" /><path d="M59 31v26l21 -13Z" fill="currentColor"/>',Array.from({length:14},(_,k)=>'<ellipse cx="66" cy="'+(18+k*4)+'" rx="33" ry="12"/>').join('')][i%4]+'</svg>'
}
let kind='All'
function render(){
$('.filters').innerHTML=kinds.map(k=>'<button aria-pressed="'+(k===kind)+'">'+k+'</button>').join('')
$('.filters').querySelectorAll('button').forEach(b=>b.onclick=()=>{kind=b.textContent;history.replaceState(null,"","#"+kind.toLowerCase());render();$('.filters [aria-pressed=true]').focus({preventScroll:true})})
const labels={Writing:'Article',Books:'Book',Speaking:'Talk',Research:'Paper'}
$('#list').innerHTML=work.filter(([k])=>kind==='All'||kind===k).map(([k,title,url,source,summary,action,visual])=>{
 const thumb=typeof visual==='string'?'<img src="'+visual+'" alt="">':art(visual)
 return '<a class="row" href="'+url+'"><div class="thumb" aria-hidden="true">'+thumb+'</div><div class="copy"><small><span>'+labels[k]+'</span> · '+source+'</small><h3>'+title+'</h3><p>'+summary+'</p><span class="action">'+action+'</span></div></a>'
}).join('')
}
$('#nav').onclick=e=>{if(e.target.tagName!=='A')return;$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');if(e.target.hash!=='#about'){e.preventDefault();history.pushState(null,'',e.target.hash);jump()}}
function jump(){
let match=kinds.find(k=>'#'+k.toLowerCase()===location.hash)
if(match){kind=match;render();$('#work').scrollIntoView()}
}
window.onpopstate=jump;render();jump()

// Coordinates follow the 640 × 520 viewBox of both illustrations.
const topics=[
 [326,59,2,'AI agents and access','An agent needs context to answer a question. It also needs clear limits on which data it can read and which actions it can take.','Read AI Agents in Data Platforms'],
 [218,85,3,'Data quality agents','How would you investigate an unexpected drop in row count? I built a workflow where agents inspect Iceberg metadata and run SQL to investigate data quality issues.','Explore the multi-agent workflow'],
 [486,143,4,'Table interoperability','Apache XTable translates table metadata so engines that support different formats can work with the same underlying data files.','Watch my XTable talk'],
 [236,220,0,'Iceberg performance','A slow query might spend more time finding files than reading them. At AWS re:Invent, I explained how to tell the difference and what to optimize.','Watch my AWS re:Invent talk'],
 [398,286,5,'Concurrent writes','What happens when two jobs update the same records? I explored how Apache Hudi handles conflicting writes.','Read about concurrency in Hudi'],
 [154,365,1,'Open table formats','How do you turn a collection of files into a table that supports reliable updates? My book compares how Iceberg, Hudi, and Delta Lake approach that problem.','Explore Engineering Lakehouses'],
 [342,439,6,'Lakehouse architecture','What does it take to bring warehouse capabilities to a data lake? My coauthors and I trace the design decisions behind the lakehouse.','Read the research paper']
]
const terrain=$('.terrain'),detail=$('#detail'),note=$('.explore-note')
let current=-1
function selectTopic(i){
 current=current===i?-1:i
 points.forEach((b,j)=>b.setAttribute('aria-expanded',j===current))
 detail.hidden=current<0
 note.hidden=current>=0
 if(current<0)return
 const [,,ref,title,body,label]=topics[current]
 $('#detail h3').textContent=title
 $('#detail p').textContent=body
 $('#detail a').textContent=label
 $('#detail a').href=work[ref][2]
 if(detail.getBoundingClientRect().bottom>window.innerHeight)detail.scrollIntoView({block:'nearest'})
}
const points=topics.map(([x,y,,title],i)=>{
 const b=document.createElement('button')
 b.className='point'
 b.style.left=x/640*100+'%'
 b.style.top=y/520*100+'%'
 b.title=title
 b.setAttribute('aria-label',title)
 b.setAttribute('aria-controls','detail')
 b.setAttribute('aria-expanded','false')
 b.onclick=()=>selectTopic(i)
 terrain.append(b)
 return b
})
terrain.onclick=e=>{
 if(e.target!==terrain)return
 const rect=terrain.getBoundingClientRect()
 const distances=topics.map(([x,y])=>Math.hypot(x/640*rect.width-e.offsetX,y/520*rect.height-e.offsetY))
 const nearest=distances.indexOf(Math.min(...distances))
 points[nearest].focus({preventScroll:true})
 selectTopic(nearest)
}
function closeTopic(){
 if(current<0)return
 const active=points[current]
 selectTopic(current)
 active.focus()
}
$('#dismiss').onclick=closeTopic
$('.systems').addEventListener('keydown',e=>{if(e.key==='Escape')closeTopic()})
