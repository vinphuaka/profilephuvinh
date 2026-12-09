(function(){
  var nav=document.getElementById("nav"),menu=document.getElementById("menu");
  if(menu)menu.onclick=function(){nav.classList.toggle("open")};

  // Thanh kỹ năng
  document.querySelectorAll(".fill").forEach(function(f){setTimeout(function(){f.style.width=f.dataset.w+"%"},80)});

  // Đếm số
  document.querySelectorAll("[data-n]").forEach(function(el){
    var t=+el.dataset.n,i=0,step=Math.max(1,Math.ceil(t/20));
    var id=setInterval(function(){i=Math.min(t,i+step);el.textContent=i+(t>=10?"+":"");if(i>=t)clearInterval(id)},45);
  });

  // Lọc sở thích
  var filters=document.getElementById("filters");
  if(filters)filters.addEventListener("click",function(e){
    var b=e.target.closest(".chip");if(!b)return;
    document.querySelectorAll(".chip").forEach(function(c){c.classList.toggle("on",c===b)});
    document.querySelectorAll("#gal .ph").forEach(function(p){
      p.classList.toggle("hide",b.dataset.f!=="all"&&p.dataset.c!==b.dataset.f);
    });
  });

  // Phát nhạc Lofi ở trang sở thích
  var musicBtn=document.getElementById("musicBtn"),lofi=document.getElementById("lofiAudio"),musicVol=document.getElementById("musicVol");
  if(musicBtn&&lofi){
    var syncMusic=function(playing){
      musicBtn.classList.toggle("playing",playing);
      musicBtn.setAttribute("aria-pressed",playing?"true":"false");
    };
    var toggleMusic=function(){
      if(lofi.paused){
        var p=lofi.play();
        if(p&&p.catch)p.catch(function(){syncMusic(false)});
      }else{
        lofi.pause();
      }
    };
    musicBtn.addEventListener("click",toggleMusic);
    musicBtn.addEventListener("keydown",function(e){
      if(e.target===musicVol)return;
      if(e.key==="Enter"||e.key===" "){e.preventDefault();toggleMusic()}
    });
    if(musicVol){
      lofi.volume=parseFloat(musicVol.value);
      musicVol.addEventListener("click",function(e){e.stopPropagation()});
      musicVol.addEventListener("input",function(e){e.stopPropagation();lofi.volume=parseFloat(musicVol.value)});
    }
    lofi.addEventListener("play",function(){syncMusic(true)});
    lofi.addEventListener("pause",function(){syncMusic(false)});
  }

  // Form liên hệ (chỉ hiển thị thông báo, chưa gửi đi đâu)
  var form=document.getElementById("form");
  if(form)form.addEventListener("submit",function(e){
    e.preventDefault();
    var ok=document.getElementById("ok");
    if(!form.n.value.trim()||!form.m.value.trim()||!/^\S+@\S+\.\S+$/.test(form.e.value)){
      ok.textContent="Hãy nhập đủ họ tên, email hợp lệ và lời nhắn.";return;
    }
    ok.textContent="Đã gửi! Cảm ơn "+form.n.value.trim()+".";form.reset();
  });
})();
