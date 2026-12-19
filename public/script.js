(function(){
  var c=document.querySelector('.clock');
  function tick(){if(!c)return;c.textContent=new Date().toLocaleString('id-ID',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Jakarta'})+' WIB'}
  tick();setInterval(tick,30000);
  var f=document.getElementById('chat-form');
  if(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    var i=f.querySelector('input'),t=i.value.trim();if(!t)return;
    var b=document.createElement('div');b.className='bubble me';b.textContent=t;
    f.parentNode.insertBefore(b,f);i.value='';
    // GANTI: kirim lewat Formspree / Cloudflare Pages Function. Sementara membuka email.
    location.href='mailto:your@email.com?subject=Pesan dari portfolio&body='+encodeURIComponent(t);
  })}
})();
