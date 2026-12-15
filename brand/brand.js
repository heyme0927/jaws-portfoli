const $ = selector => document.querySelector(selector);
const official = 'https://www.jawsfood.co.kr/';
const dishes = [
  ['jaws','죠스떡볶이','즐겁게 매운','깔끔한 매운맛','한입에 쏙 들어오는 쫄깃한 떡에','고춧가루로 낸 깔끔한 매운맛!',1,'surprised'],
  ['cheese','치즈떡볶이','고소함이 쭉','트리플 치즈','떡볶이 위에 사르르 녹은','세 가지 치즈를 쭉 늘려 보세요!',2,'wink'],
  ['rose','로제크림떡볶이','부드러운','크림치즈의 풍미','알싸한 떡볶이 소스에','부드러운 크림치즈를 더했어요.',16,'heart'],
  ['broth','국물떡볶이','국물까지 쏙','쫄깃한 밀떡','밀떡과 국물을 한 숟갈에 담아','순한맛과 매운맛으로 즐겨요.',17,'fire']
];
const photo = dish => '../food/' + dish[0] + '.webp';
let current = 0;
function showDish(step) {
  current = (current + step + dishes.length) % dishes.length;
  const d = dishes[current];
  $('h1 span').textContent = d[2];
  $('h1 em').textContent = d[1];
  $('h1').classList.toggle('long',current === 2);
  $('#intro').replaceChildren(d[4],document.createElement('br'),d[5]);
  $('#mascot').src='../assets/extracted/shark-'+d[7]+'.png';
  $('#bowl').src=photo(d);
  $('#bowl').alt=d[1];
  $('#num').textContent='0'+(current+1);
  $('.line i').style.width=(current+1)*25+'%';
  $('.talk').textContent='';
  play($('.buddy'),reactions[current],450);
  play($('.taste'),{opacity:[.65,1],scale:[.92,1.03,1]},360);
}
$('#prev').onclick=()=>showDish(-1);
$('#next').onclick=()=>showDish(1);
let start;
$('.art').ontouchstart=e=>{start=e.touches[0]};
$('.art').ontouchend=e=>{
  if(!start)return;
  const end=e.changedTouches[0],dx=end.clientX-start.clientX;
  if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(end.clientY-start.clientY))showDish(dx<0?1:-1);
  start=null;
};
const modal=$('dialog');
for(const d of dishes){
  const button=document.createElement('button');
  button.innerHTML='<img alt="" loading="lazy" width="680" height="680" src="'+photo(d)+'"><strong>'+d[1]+'</strong><span>'+d[3]+'</span>';
  button.setAttribute('aria-haspopup','dialog');
  button.onclick=()=>{
    $('dialog img').src=photo(d);
    $('#dishTitle').textContent=d[1];
    $('dialog p').textContent=d[4]+' '+d[5]+' 판매 가격은 이용할 매장에 문의해 주세요.';
    $('dialog .more').href=official+'menu/view.html?seq='+d[6];
    modal.showModal();
  };
  $('.dishes').append(button);
}
$('#close').onclick=()=>modal.close();
$('dialog .btn').onclick=()=>modal.close();
modal.onclick=e=>{const r=modal.getBoundingClientRect();if(e.target===modal && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()};
const burger=$('.burger');
function toggle(open){
  burger.setAttribute('aria-expanded',String(open));
  burger.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');
  $('#nav').classList.toggle('open',open);
}
burger.onclick=()=>toggle(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!burger.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&$('#nav').classList.contains('open')){toggle(false);burger.focus()}
});
matchMedia('(max-width:760px)').addEventListener('change',()=>toggle(false));
const input=$('input');
let limit=3;
function normalize(s){return s.toLowerCase().replace(/\s+/g,'')}
function renderStores(){
  const q=normalize(input.value);
  const found=locations.filter(([name,address])=>normalize(name+' '+address).includes(q));
  $('.count span').textContent=(q?'검색 결과 ':'등록 매장 ')+found.length+'곳';
  $('#results').replaceChildren();
  if(!found.length)$('#results').textContent='일치하는 매장이 없어요. 다른 동네 이름으로 검색하거나 공식 매장 찾기를 이용해 주세요.';
  for(const [name,address] of found.slice(0,limit)){
    const el=document.createElement('div');
    el.className='store';
    const title=document.createElement('strong'),addr=document.createElement('span'),link=document.createElement('a');
    title.textContent=name;
    addr.textContent=address;
    link.href='https://map.naver.com/p/search/'+encodeURIComponent('죠스떡볶이 '+name);
    link.target='_blank';link.rel='noopener';
    link.textContent='지도 보기 ↗';
    link.setAttribute('aria-label',name+' 네이버 지도 보기');
    el.append(title,addr,link);
    $('#results').append(el);
  }
  $('#moreStores').hidden=found.length<=limit;
}
input.oninput=()=>{limit=3;renderStores()};
$('form').onsubmit=e=>{e.preventDefault();input.blur();renderStores();$('#stores').scrollIntoView()};
$('#moreStores').onclick=()=>{limit+=6;renderStores()};
renderStores();

// Playful Jaws
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function play(el, frames, duration=320) {
  if (!reduced.matches) return el.animate(frames,{duration,easing:'ease-out'});
}
document.addEventListener('click', e=>{
  const btn=e.target.closest('button:not(.buddy,.pepper),.btn,.hunt a');
  if(btn) play(btn,{scale:[1,.94,1.03,1]},250);
});
const phrases=[
  ['떡볶이 한 입 할래?','앗! 매워!','매콤한 하루 보내!','숨은 고추를 찾아봐!','Take a Spicy Bite!'],
  ['치즈가 쭈욱!','치즈 한 입 어때?','고소함이 세 배!'],
  ['오늘은 부드럽게!','로제에 푹 빠졌어!','크림 한 입 더!'],
  ['국물까지 한입!','밀떡이 쫄깃해!','한 숟갈 더 줄까?']
];
const reactions=[
  {translate:['0','0 -6%','0 2%','0']},
  {rotate:['0deg','-8deg','5deg','0deg']},
  {scale:[1,.93,1.04,1],rotate:['0deg','5deg','0deg','0deg']},
  {translate:['0','-3% -3%','3% 0','0'],rotate:['0deg','-4deg','4deg','0deg']}
];
const pick=list=>list[Math.floor(Math.random()*list.length)];
let timer,last;
$('.buddy').onclick=()=>{
  const talk=$('.talk');
  talk.textContent=pick(phrases[current].filter(t=>t!==talk.textContent && (foundCount<3 || !t.includes('고추'))));
  last=pick(reactions.filter(r=>r!==last));
  play($('.buddy'),last,480);
  play(talk,{opacity:[0,1],translate:['0 6px','0']},180);
  clearTimeout(timer);
  timer=setTimeout(()=>talk.textContent='',2800);
};
$('.dishes span').insertAdjacentHTML('beforeend','<svg class="heat" viewBox="0 0 24 30" aria-hidden="true"><path fill="#ed2024" d="M12 1Q23 11 22 19A10 10 0 0 1 2 19Q2 14 7 9L8 15Q13 11 12 1"/><path fill="#ffe477" d="M13 14Q22 26 12 28Q4 26 13 14"/></svg>');
const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(entry.target.matches('.hero')) document.body.classList.toggle('away',!entry.isIntersecting);
    else if(entry.target.matches('.bye')) entry.target.classList.toggle('visible',entry.isIntersecting);
    else if(entry.isIntersecting){
      $('.peek').classList.add('visible');
      observer.unobserve(entry.target);
    }
  }
});
document.querySelectorAll('.hero,.bye,#stores,#news').forEach(el=>observer.observe(el));
$('.peek').onanimationend=()=>$('.peek').classList.remove('visible');

let foundCount=0;
const win=$('#win');
$('#win button').onclick=()=>win.close();
function celebrate(){
  win.showModal();
  play($('#win img'),reactions[1],650);
  if(reduced.matches)return;
  for(let i=0;i<22;i++){
    const piece=document.createElement('i');
    piece.className='confetti';
    piece.style.background=['var(--red)','var(--sun)','var(--blue)'][i%3];
    win.append(piece);
    const x=Math.cos(i*2.4)*win.clientWidth*.43;
    const y=Math.sin(i*2.4)*win.clientHeight*.37;
    play(piece,{transform:['scale(0)','translate('+x+'px,'+y+'px) rotate(280deg)','translate('+x+'px,'+(y+48)+'px) rotate(440deg)'],opacity:[1,1,0]},800+i*19).onfinish=()=>piece.remove();
  }
}
for(const id of ['menu','story','news']){
  const pepper=document.createElement('button');
  pepper.className='pepper';
  pepper.setAttribute('aria-label','숨은 고추 발견');
  pepper.innerHTML='<svg aria-hidden="true"><use href="#chili"/></svg>';
  $('#'+id).append(pepper);
  pepper.onclick=async()=>{
    if(pepper.getAttribute('aria-disabled'))return;
    pepper.setAttribute('aria-disabled','true');
    $('.hunt output b').textContent=++foundCount+'/3';
    const complete=foundCount===3;
    play($('.hunt output'),{scale:[1,1.12,1]});
    const pop=play(pepper,{scale:[1,1.5,.4],translate:['0','0 -8px','0 -26px'],opacity:[1,1,0]},380);
    if(pop)await pop.finished;
    pepper.disabled=true;
    if(complete)celebrate();
  };
}

$('.taste').onclick=()=>$('.dishes button:nth-child('+(current+1)+')').click();
const reel=$('.reel');
for(const amount of [2400,2300,2100,2000,2100,2300,2400,2500]){
  const amountLine=document.createElement('span');
  amountLine.textContent=amount.toLocaleString('ko-KR')+'원';
  reel.append(amountLine);
}
function roll(){
  reel.getAnimations().forEach(animation=>animation.cancel());
  if(!reduced.matches)reel.animate(
    {transform:['translateY(0)','translateY(-'+(reel.childElementCount*1.2)+'em)']},
    {duration:720,easing:'cubic-bezier(.25,.55,.28,1)'}
  );
}
$('.coupon').onclick=roll;
const couponObserver=new IntersectionObserver(([entry])=>{
  if(entry.isIntersecting){
    roll();
    couponObserver.disconnect();
  }
},{threshold:.65});
couponObserver.observe($('.coupon'));
