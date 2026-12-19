(function(){
var b=document.getElementById('burger'),n=document.getElementById('nav');
function tog(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Tutup menu':'Buka menu')}
b.addEventListener('click',function(){tog(!n.classList.contains('open'))});
n.addEventListener('click',function(e){if(e.target.closest('a'))tog(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')tog(false)});
var G=window.GJI_GAL||[],lb=document.getElementById('lb'),im=document.getElementById('lbi'),cp=document.getElementById('lbc'),cur=0;
function show(i){cur=(i+G.length)%G.length;var g=G[cur];var ti=document.querySelectorAll('.tile img')[cur];im.src=ti?ti.getAttribute('src'):g.s;im.alt=g.a;cp.textContent=g.c}
document.querySelectorAll('.tile').forEach(function(t){t.addEventListener('click',function(){show(+t.dataset.i);if(lb.showModal)lb.showModal();else lb.setAttribute('open','')})});
document.getElementById('lbx').onclick=function(){lb.close()};
document.getElementById('lbp').onclick=function(){show(cur-1)};
document.getElementById('lbn').onclick=function(){show(cur+1)};
lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
})();
