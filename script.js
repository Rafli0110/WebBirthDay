const scenes = ['flowers','cake','gifts','memories','letter','final'];
let current = 0;
const $ = (s) => document.querySelector(s);
function showScene(name){
  document.querySelectorAll('.scene').forEach(el=>el.classList.remove('active'));
  const target = document.getElementById(`scene-${name}`);
  target.classList.add('active');
  current = scenes.indexOf(name);
  $('#progress-bar').style.width = `${((current+1)/scenes.length)*100}%`;
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('[data-next]').forEach(btn=>btn.addEventListener('click',()=>showScene(btn.dataset.next)));
function blowCandle(){
  if($('#flame').classList.contains('off')) return;
  $('#flame').classList.add('off');
  $('#cake-hint').textContent='Semoga semua harapan baikmu menemukan jalannya. ♡';
  $('#after-cake').classList.remove('hidden');
}
$('#candle').addEventListener('click',blowCandle);
$('#candle').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();blowCandle();}});
document.querySelectorAll('.gift').forEach(gift=>gift.addEventListener('click',()=>{
  document.querySelectorAll('.gift').forEach(g=>g.classList.remove('opened'));
  gift.classList.add('opened');
  $('#gift-message').textContent=gift.dataset.message;
}));
$('#restart').addEventListener('click',()=>{
  $('#flame').classList.remove('off');
  $('#cake-hint').textContent='Sentuh lilinnya untuk meniupnya ✧';
  $('#after-cake').classList.add('hidden');
  document.querySelectorAll('.gift').forEach(g=>g.classList.remove('opened'));
  $('#gift-message').textContent='Sentuh salah satu hadiah untuk membukanya.';
  showScene('flowers');
});
showScene('flowers');
