/* 화면 동작: 넘기기, 끌기, 자세히 보기, 자동 넘겨 보기 */
(function(){
  var W=WORKS;   // data.js 에서 가져온다
  var row=document.getElementById('row');

  /* 족자를 data.js 내용으로 만들어 건다 */
  W.forEach(function(w,i){
    var b=document.createElement('button');
    b.type='button'; b.className='scroll'; b.style.setProperty('--i',i);
    b.innerHTML='<span class="mount"><span class="pic">'+
      '<img src="'+w.src+'" alt="'+w.name+' 수묵화">'+
      '</span></span><span class="cap"><b>'+w.name+'</b><i>'+
      (w.sym.split('.')[0])+'</i></span>';
    row.appendChild(b);
  });
  var items=[].slice.call(row.querySelectorAll('.scroll'));

  /* 자세히 보기 */
  var view=document.getElementById('view'),vpic=document.getElementById('vpic'),idx=0,opener=null;
  var F={no:'vno',name:'vname',yr:'vyr',hanja:'vhanja',eum:'veum',mean:'vmean',sym:'vsym',set:'vset'};
  var el={}; for(var k in F) el[k]=document.getElementById(F[k]);
  function show(i){
    idx=(i+W.length)%W.length; var w=W[idx];
    vpic.innerHTML='';
    var img=document.createElement('img'); img.src=w.src; img.alt=w.name+' 수묵화';
    vpic.appendChild(img);
    el.no.textContent=w.no; el.name.textContent=w.name;
    el.yr.textContent=w.yr+'  '+w.ce+'   ·   '+w.season; el.hanja.textContent=w.hanja;
    el.eum.textContent=w.eum; el.mean.textContent=w.mean; el.sym.textContent=w.sym;
    el.set.textContent=w.setnote||'';
    document.getElementById('vcount').textContent=(idx+1)+' / '+W.length;
  }
  function open(i,from){opener=from;view.hidden=false;document.body.style.overflow='hidden';show(i);document.getElementById('vx').focus();}
  function close(){view.hidden=true;vpic.innerHTML='';document.body.style.overflow='';if(opener)opener.focus();}
  items.forEach(function(b,i){b.onclick=function(){open(i,b);};});

  /* 넘겨 보기 */
  var aprev=document.getElementById('aprev'),anext=document.getElementById('anext'),
      count=document.getElementById('count');
  function cur(){
    if(row.scrollLeft<6)return 0;
    if(row.scrollLeft+row.clientWidth>=row.scrollWidth-6)return items.length-1;
    var c=row.scrollLeft+row.clientWidth/2,best=0,d=1e9;
    items.forEach(function(it,i){var m=it.offsetLeft+it.offsetWidth/2,x=Math.abs(m-c);if(x<d){d=x;best=i;}});
    return best;
  }
  function goTo(i){
    i=Math.max(0,Math.min(items.length-1,i));
    items[i].scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});
  }
  function sync(){
    var i=cur();
    count.textContent=(i+1)+' / '+items.length;
    aprev.disabled=(i===0); anext.disabled=(i===items.length-1);
  }
  aprev.onclick=function(){goTo(cur()-1);};
  anext.onclick=function(){goTo(cur()+1);};

  /* 가운데 것이 커 보이게 */
  function focusScale(){
    var r=row.getBoundingClientRect(),c=r.left+r.width/2,span=Math.max(1,r.width*0.40);
    items.forEach(function(it){
      var b=it.getBoundingClientRect(),m=b.left+b.width/2;
      var d=Math.min(1,Math.abs(m-c)/span);
      it.style.setProperty('--o',(1-0.12*d).toFixed(3));
      it.classList.toggle('on',d<0.25);
    });
  }
  function padRow(){
    var w=row.clientWidth;
    row.style.paddingLeft=Math.max(16,(w-items[0].offsetWidth)/2)+'px';
    row.style.paddingRight=Math.max(16,(w-items[items.length-1].offsetWidth)/2)+'px';
  }
  var ticking=false;
  function onScroll(){
    if(ticking)return; ticking=true;
    window.requestAnimationFrame(function(){ sync(); focusScale(); ticking=false; });
  }
  row.addEventListener('scroll',onScroll);
  window.addEventListener('resize',function(){padRow();sync();focusScale();});

  /* 잡고 끌어서 넘기기 */
  var down=false,sx=0,sl=0,moved=0,dragged=false;
  row.addEventListener('pointerdown',function(e){
    if(e.pointerType==='touch')return;
    down=true;moved=0;dragged=false;sx=e.clientX;sl=row.scrollLeft;
    row.classList.add('grabbing');
  });
  document.addEventListener('pointermove',function(e){
    if(!down)return;
    var dx=e.clientX-sx;
    if(Math.abs(dx)>moved)moved=Math.abs(dx);
    if(moved>8)dragged=true;
    row.scrollLeft=sl-dx;
    focusScale();
  });
  function release(){
    if(!down)return; down=false;
    row.classList.remove('grabbing');
    if(dragged)goTo(cur());
  }
  document.addEventListener('pointerup',release);
  document.addEventListener('pointercancel',release);
  /* 끌고 나서 놓았을 때는 작품이 열리지 않게 */
  row.addEventListener('click',function(e){
    if(dragged){e.preventDefault();e.stopPropagation();dragged=false;}
  },true);
  row.addEventListener('dragstart',function(e){e.preventDefault();});

  function layout(){padRow();sync();focusScale();}
  layout();
  window.addEventListener('load',layout);
  setTimeout(layout,250);
  document.getElementById('vx').onclick=close;
  document.getElementById('vp').onclick=function(){show(idx-1);};
  document.getElementById('vn').onclick=function(){show(idx+1);};

  /* 자동으로 넘겨 보기 */
  var ss=document.getElementById('ss'),slide=document.getElementById('slide'),prog=document.getElementById('prog'),
      spp=document.getElementById('spp'),si=0,total=W.length+1,paused=false,t1=0,t3=0;
  function mk(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e;}
  function render(){
    clearTimeout(t1); slide.innerHTML='';
    var s=mk('div','slide');
    if(si===0){
      s.classList.add('cover');
      s.appendChild(mk('h2','','구순 기념 작품전'));
      s.appendChild(mk('p','','운봉 이상연'));
    }else{
      var w=W[si-1],p=mk('div','pic2');
      var a=mk('img'); a.src=w.src; a.alt=w.name; p.appendChild(a);
      var t=mk('div','txt2');
      t.appendChild(mk('p','no',w.no));
      t.appendChild(mk('h2','',w.name));
      t.appendChild(mk('p','hanja',w.hanja));
      t.appendChild(mk('p','mean',w.mean));
      t.appendChild(mk('p','sym',w.sym));
      if(w.setnote)t.appendChild(mk('p','sym',w.setnote));
      s.appendChild(p); s.appendChild(t);
    }
    slide.appendChild(s);
    var dur=si===0?5600:12000;
    prog.classList.remove('run');void prog.offsetWidth;prog.style.setProperty('--d',dur+'ms');
    if(!paused){prog.classList.add('run');t1=setTimeout(function(){step(1);},dur);}
  }
  function step(n){si=(si+n+total)%total;render();}
  function act(){ss.classList.add('active');ss.classList.remove('idle');clearTimeout(t3);
    t3=setTimeout(function(){ss.classList.remove('active');ss.classList.add('idle');},3200);}
  function start(){
    ss.hidden=false;document.body.style.overflow='hidden';si=0;paused=false;spp.innerHTML='&#10074;&#10074;';
    try{if(ss.requestFullscreen){var p=ss.requestFullscreen();if(p&&p.catch)p.catch(function(){});}}catch(e){}
    render();act();document.getElementById('sx').focus();
  }
  function end(){
    clearTimeout(t1);clearTimeout(t3);ss.hidden=true;slide.innerHTML='';document.body.style.overflow='';
    try{if(document.fullscreenElement&&document.exitFullscreen){var p=document.exitFullscreen();if(p&&p.catch)p.catch(function(){});}}catch(e){}
    document.getElementById('play').focus();
  }
  document.getElementById('play').onclick=start;
  document.getElementById('sx').onclick=end;
  document.getElementById('sp').onclick=function(){step(-1);};
  document.getElementById('sn').onclick=function(){step(1);};
  spp.onclick=function(){
    paused=!paused;
    if(paused){clearTimeout(t1);prog.classList.remove('run');spp.innerHTML='&#9654;';}
    else{spp.innerHTML='&#10074;&#10074;';step(1);}
  };
  ss.addEventListener('mousemove',act);
  ss.addEventListener('touchstart',act,{passive:true});
  ss.addEventListener('click',function(e){if(!e.target.closest('.ctl'))act();});
  document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement&&!ss.hidden)end();});
  document.addEventListener('keydown',function(e){
    if(!ss.hidden){
      if(e.key==='Escape')end(); else if(e.key==='ArrowRight')step(1);
      else if(e.key==='ArrowLeft')step(-1); else if(e.key===' '){e.preventDefault();spp.click();}
      act();return;
    }
    if(!view.hidden){
      if(e.key==='Escape')close(); if(e.key==='ArrowLeft')show(idx-1); if(e.key==='ArrowRight')show(idx+1);
      return;
    }
    if(e.key==='ArrowLeft'){e.preventDefault();goTo(cur()-1);}
    if(e.key==='ArrowRight'){e.preventDefault();goTo(cur()+1);}
  });
})();
