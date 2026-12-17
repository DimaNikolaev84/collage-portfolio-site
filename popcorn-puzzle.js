(() => {
  const panel=document.querySelector('#popcorn-puzzle');
  const opener=document.querySelector('.puzzle-open');
  if (!panel || !opener || !window.Konva) return;
  const find=s=>panel.querySelector(s);
  const board=find('#canvas'), desk=find('.studio-desk'), status=find('output');
  const format=find('#format'), file=find('input[type=file]');
  let exportAssets;
  const parts = [{"file":"stage.png","kind":"base","left":16.3988,"top":75.9692,"width":69.5798,"height":18.9853},{"file":"catcher-1.png","kind":"figure","left":31.7873,"top":19.0736,"width":12.9142,"height":71.21},{"file":"catcher-2.png","kind":"figure","left":44.792,"top":18.7421,"width":11.1943,"height":71.6319},{"file":"catcher-3.png","kind":"figure","left":56.8614,"top":17.7476,"width":13.1254,"height":73.0181},{"file":"kernel-24.png","kind":"kernel","left":56.107,"top":13.1972,"width":7.0907,"height":5.8764},{"file":"kernel-25.png","kind":"kernel","left":58.7019,"top":14.4026,"width":7.9356,"height":6.6901},{"file":"kernel-26.png","kind":"kernel","left":52.1845,"top":14.8546,"width":8.8408,"height":6.238},{"file":"kernel-27.png","kind":"kernel","left":47.2059,"top":14.4026,"width":7.2718,"height":8.1064},{"file":"kernel-28.png","kind":"kernel","left":37.8823,"top":12.504,"width":7.6942,"height":7.2928},{"file":"kernel-29.png","kind":"kernel","left":43.2833,"top":13.5588,"width":6.1855,"height":8.4078},{"file":"kernel-30.png","kind":"kernel","left":33.0244,"top":12.0822,"width":8.6296,"height":8.1366},{"file":"kernel-31.png","kind":"kernel","left":27.3216,"top":14.1012,"width":7.8451,"height":4.6409},{"file":"kernel-32.png","kind":"kernel","left":29.7355,"top":16.7833,"width":6.5175,"height":5.7257},{"file":"kernel-33.png","kind":"miss","left":74.0602,"top":84.5578,"width":6.5175,"height":5.7257},{"file":"kernel-34.png","kind":"kernel","left":51.7319,"top":12.0822,"width":6.9701,"height":7.1722},{"file":"kernel-35.png","kind":"kernel","left":27.3216,"top":87.4207,"width":4.526,"height":4.671},{"file":"kernel-36.png","kind":"kernel","left":74.0602,"top":16.6627,"width":3.5001,"height":3.1341},{"file":"kernel-37.png","kind":"kernel","left":23.2482,"top":3.4032,"width":6.2459,"height":5.0326},{"file":"kernel-38.png","kind":"kernel","left":74.9956,"top":56.2607,"width":6.0045,"height":7.4133},{"file":"kernel-39.png","kind":"kernel","left":57.0122,"top":12.0822,"width":8.9615,"height":9.4625},{"file":"kernel-40.png","kind":"kernel","left":25.6621,"top":16.271,"width":7.2718,"height":4.9723},{"file":"kernel-41.png","kind":"kernel","left":63.4392,"top":4.699,"width":5.5821,"height":4.7614},{"file":"kernel-42.png","kind":"kernel","left":66.2453,"top":25.7034,"width":4.9786,"height":3.8875},{"file":"kernel-43.png","kind":"kernel","left":22.1016,"top":15.6683,"width":11.6771,"height":7.8051},{"file":"kernel-44.png","kind":"kernel","left":41.835,"top":11.389,"width":7.6339,"height":7.0818},{"file":"kernel-47.png","kind":"kernel","left":22.1016,"top":47.22,"width":5.0993,"height":6.6599},{"file":"kernel-48.png","kind":"kernel","left":64.4349,"top":43.4832,"width":4.4355,"height":5.786},{"file":"kernel-4.png","kind":"kernel","left":40.2358,"top":34.8344,"width":3.6812,"height":5.1532}];
  const cutouts = [{"key":"magnet","name":"Магнит","file":"magnet.webp","left":36.9904,"top":35.0,"width":26.0192,"height":30.0},{"key":"skater","name":"Фигуристка","file":"skater.webp","left":32.1904,"top":29.0,"width":35.6192,"height":42.0},{"key":"diagram","name":"Чертёж","file":"diagram.webp","left":37.4808,"top":36.0,"width":25.0385,"height":28.0},{"key":"sign","name":"Дорожный знак","file":"sign.webp","left":37.0,"top":38.2145,"width":26.0,"height":23.5709}];
  for (const cutout of cutouts) parts.push({...cutout, kind: cutout.key, assetDir: "febrollage-pieces/"});
  const geometric = [{"key":"ochre-disc","name":"Охристый круг","file":"ochre-disc.svg","left":38.0,"top":38.0,"width":24,"height":24},{"key":"blue-arch","name":"Синяя арка","file":"blue-arch.svg","left":34.5,"top":37.91,"width":31,"height":24.18},{"key":"sage-bar","name":"Зелёная полоса","file":"sage-bar.svg","left":32.0,"top":43.7,"width":36,"height":12.6},{"key":"ink-ring","name":"Графитовое кольцо","file":"ink-ring.svg","left":36.0,"top":36.0,"width":28,"height":28}];
  for (const shape of geometric) parts.push({...shape,kind:shape.key,assetDir:"puzzle-geometry/"});
  const decode = async (source) => {
    const image = new Image();
    image.src = source;
    await image.decode();
    return image;
  };

  function localAssetMap() {
    if (!exportAssets) {
      exportAssets = new Promise((resolve, reject) => {
        const bundle = document.createElement('script');
        bundle.src = 'popcorn-export-assets.js?v=2';
        bundle.onload = () => {
          const loaded = window.workshopExportAssets;
          delete window.workshopExportAssets;
          bundle.remove();
          if (loaded) resolve(loaded);
          else reject(new Error('Missing local image assets'));
        };
        bundle.onerror = () => { bundle.remove(); reject(new Error('Missing local image assets')); };
        document.head.append(bundle);
      }).catch((error) => { exportAssets = null; throw error; });
    }
    return exportAssets;
  }

  const library=new Map(), papers=new Map();
  const names=['Основание','Левый ловец','Средний ловец','Правый ловец'];
  const paperNames=['Белая','Старая','Мятая','Газета','Миллиметровка','Крафт','Растр'];
  let state={height:1080,paper:0,items:[]};
  const past=[], future=[];
  let stage,layer,controls,transformer,selected=null,serial=0,ready=false;
  const action=name=>find('[data-act="'+name+'"]');
  const current=()=>state.items.find(i=>i.id===selected);
  const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
  const random=list=>list[Math.floor(Math.random()*list.length)];
  const canvas=(w,h)=>{
    const el=document.createElement('canvas');
    el.width=w; el.height=h;
    return el;
  };

  // Generate each paper once so the preview and downloaded print share its texture.
  function paper(index) {
    if(papers.has(index)) return papers.get(index);
    const el=canvas(1080,1920), c=el.getContext('2d');
    c.fillStyle=['#fff','#f2e3bf','#f8f6f1','#ece8dd','#f3f9fa','#cfac79','#faf9f5'][index];
    c.fillRect(0,0,1080,1920);
    if([1,2,3,5].includes(index)) {
      const px=c.getImageData(0,0,1080,1920);
      for(let i=0;i<px.data.length;i+=4) {
        const d=(Math.random()-.5)*(index===5?38:22);
        for(let j=0;j<3;j++) px.data[i+j]+=d;
      }
      c.putImageData(px,0,0);
    }
    if(index===1) {
      const fade=c.createRadialGradient(540,730,250,540,730,1080);
      fade.addColorStop(0,'#fff4'); fade.addColorStop(1,'#97522042');
      c.fillStyle=fade; c.fillRect(0,0,1080,1920);
    }
    if(index===2) for(let i=0;i<220;i++) {
      c.save(); c.translate(Math.random()*1080,Math.random()*1920); c.rotate(Math.random()*6.28);
      const g=c.createLinearGradient(0,-38,0,38);
      ['#0000','#453f311f','#ffffff88','#fff0'].forEach((col,j)=>g.addColorStop([0,.48,.51,1][j],col));
      c.fillStyle=g; c.beginPath(); c.moveTo(-145,0); c.lineTo(0,-38); c.lineTo(145,0); c.lineTo(15,38); c.fill(); c.restore();
    }
    if(index===3) {
      c.fillStyle='#322e2660';
      const words='город на берегу с утра в мастерской художника открылась выставка фотографий новая серия работ из архива лето площадь улицы дома из окна видны деревья'.split(' ');
      for(let x=14;x<1080;x+=214) for(let y=16;y<1930;y+=16) {
        if(y%320===0) continue;
        c.font=y%320===16?'bold 15px Georgia':'13px Georgia';
        c.fillText(Array.from({length:6},()=>random(words)).join(' '),x,y,199);
      }
    }
    if(index===4) for(let n=0;n<1920;n+=12) {
      c.fillStyle=n%60?'#5288aa35':'#5288aa80';
      c.fillRect(n,0,1,1920); c.fillRect(0,n,1080,1);
    }
    if(index===6) {
      c.fillStyle='#4444';
      for(let x=0;x<1080;x+=12) for(let y=0;y<1920;y+=12) c.fillRect(x,y,3,3);
    }
    papers.set(index,el);
    return el;
  }

  const catalog=[
    ["runner","Бегун","Люди"], // 32.psd · 24
    ["bag","Человек с пакетом","Люди"], // Без имени-2.psd · 11
    ["ears","Мужчина с заячьими ушами","Люди"], // Волк и заяц.psd · 19
    ["writer","Ленин за столом","Люди"], // ленин гриб.psd · 9
    ["museum","Зрители у скульптуры","Люди"], // скульптура.psd · 9
    ["shoes","Ноги в кроссовках","Детали"], // 32.psd · 28
    ["eye","Глаз на клочке бумаги","Детали"], // 5.psd · 4
    ["hands","Сложенные руки","Детали"], // Без имени-2.psd · 15
    ["iris","Глаз с гравюры","Детали"], // дз1.psd · 7
    ["balcony","Эркер","Архитектура"], // дз2.psd · 46
    ["window","Панорамное окно","Архитектура"], // дз2.psd · 48
    ["tower","Телебашня","Архитектура"], // ленин гриб.psd · 6
    ["facade","Полосатый фасад","Архитектура"], // дз2.psd · 18
    ["steps","Ступенчатый дом","Архитектура"], // дз2.psd · 21
    ["red-window","Окно с наличником","Архитектура"], // дз2.psd · 23
    ["brick","Красный фасад","Архитектура"], // дз2.psd · 26
    ["roof","Угол здания","Архитектура"], // дз2.psd · 29
    ["pair","Два окна","Архитектура"], // дз2.psd · 38
    ["glass","Стеклянная стена","Архитектура"], // дз2.psd · 43
    ["wolf","Волк","Природа"], // Волк и заяц.psd · 28
    ["mushroom","Шляпка мухомора","Природа"], // ленин гриб.psd · 10
    ["trees","Лес в круге","Природа"], // ленин гриб.psd · 14
    ["sky","Полоска неба","Природа"], // дз1.psd · 11
    ["hills","Зелёные холмы","Природа"], // дз1.psd · 2
    ["mountains","Горы в дымке","Природа"], // дз1.psd · 3
    ["umbrella","Красный зонт","Предметы"], // Без имени-2.psd · 8
    ["glasses","Солнечные очки","Предметы"], // ленин гриб.psd · 12
    ["drone","Квадрокоптер","Предметы"], // Волк и заяц.psd · 13
    ["paper-bag","Бумажный пакет","Предметы"], // Без имени-2.psd · 14
    ["fountain","Скульптура с кувшином","Предметы"], // ленин гриб.psd · 19
    ["statue","Пьета","Предметы"], // скульптура.psd · 5
    ["music","Нотная бумага","Бумага и фактуры"], // дз1.psd · 9
    ["scheme","Схема на листе","Бумага и фактуры"], // 5.psd · 7
    ["ink","Отпечаток туши","Бумага и фактуры"], // Волк и заяц.psd · 2
    ["stamp","Зелёный оттиск","Бумага и фактуры"], // Без имени-2.psd · 4
    ["stone","Каменный треугольник","Бумага и фактуры"], // дз2.psd · 15
    ["brown","Бумажный круг с силуэтом","Бумага и фактуры"], // ленин гриб.psd · 21
    ["shadow","Силуэт бегуна","Геометрия"], // 32.psd · 15
    ["blue","Синий круг","Геометрия"], // Волк и заяц.psd · 5
    ["yellow","Жёлтый ромб","Геометрия"], // дз2.psd · 9
    ["green","Зелёный круг","Геометрия"], // ленин гриб.psd · 13
  ];
  const tabs=find('.studio-filters'), tray=find('.studio-tray');
  let activeGroup='';
  function selectGroup(tab) {
    activeGroup=tab.dataset.group;
    for(const entry of tabs.children) {
      entry.setAttribute('aria-selected',entry===tab);
      entry.tabIndex=entry===tab?0:-1;
    }
    tray.setAttribute('aria-labelledby',tab.id);
    for(const button of tray.children) {
      button.hidden=!!activeGroup && library.get(button.dataset.key).group!==activeGroup;
    }
    tray.scrollTo(0,0);
  }
  tabs.addEventListener('keydown',e=>{
    const list=[...tabs.children], index=list.indexOf(e.target);
    const next={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:list.length-1}[e.key];
    if(next===undefined || index<0) return;
    e.preventDefault();
    const tab=list[(next+list.length)%list.length];
    selectGroup(tab);
    tab.focus();
  });
  function updateCategories(value=activeGroup) {
    const counts=new Map([['',library.size]]);
    for(const {group} of library.values()) counts.set(group,(counts.get(group)||0)+1);
    tabs.replaceChildren();
    for(const [name,count] of counts) {
      const tab=document.createElement('button');
      tab.type='button';
      tab.id='category-'+tabs.childElementCount;
      tab.dataset.group=name;
      tab.setAttribute('role','tab');
      tab.setAttribute('aria-controls',tray.id);
      const number=document.createElement('span');
      number.textContent=count;
      tab.append((name||'Все')+' ',number);
      tab.onclick=()=>selectGroup(tab);
      tabs.append(tab);
    }
    selectGroup([...tabs.children].find(tab=>tab.dataset.group===value)||tabs.firstElementChild);
  }

  function register(key,name,image,width,ratio=image.height/image.width,group="Предметы") {
    library.set(key,{name,image,width,ratio,group});
    const button=document.createElement('button');
    button.title=name; button.dataset.key=key;
    const thumb=new Image();
    thumb.src=image.src || image.toDataURL(); thumb.alt=name; thumb.draggable=false;
    button.append(thumb);
    button.onclick=()=>add(key);
    find('.studio-tray').append(button);
  }

  async function loadParts() {
    const assets=await localAssetMap();
    const extras=await Promise.all(catalog.map(([key])=>decode(assets['layers/'+key])));
    const images=await Promise.all(parts.map(p=>decode(assets[(p.assetDir||'popcorn-motion/')+p.file])));
    const kernels=canvas(1080,1080), ctx=kernels.getContext('2d');
    catalog.forEach(([key,name,group],idx)=>{
      const image=extras[idx], ratio=image.height/image.width;
      register(key,name,image,Math.min(520,600/ratio),ratio,group);
    });
    parts.forEach((p,i)=>{
      if(i<4) register(p.file,names[i],images[i],p.width*10.8,p.height/p.width,i===0?"Геометрия":"Люди");
      else if(p.key) register(p.key,p.name,images[i],p.width*10.8,p.height/p.width,p.key==="skater"?"Люди":p.assetDir==="puzzle-geometry/"?"Геометрия":"Предметы");
      else ctx.drawImage(images[i],p.left*10.8,p.top*10.8,p.width*10.8,p.height*10.8);
    });
    register('popcorn','Попкорн',kernels,900);
    register('single','Зерно попкорна',images[4],140);
    updateCategories();
    ready=true;
    refresh();
  }

  function refresh() {
    const index=state.items.findIndex(i=>i.id===selected);
    action('undo').disabled=!past.length;
    action('redo').disabled=!future.length;
    action('clear').disabled=!state.items.length;
    action('random').disabled=!ready;
    action('up').disabled=index<0 || index===state.items.length-1;
    action('down').disabled=index<=0;
    action('flip').disabled=action('delete').disabled=index<0;
    find('.studio-hint').hidden=!!state.items.length;
    format.value=state.height;
    find('.studio-papers').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===state.paper));
  }
  function remember() {
    past.push(structuredClone(state));
    if(past.length>60) past.shift();
    future.length=0;
    status.textContent='';
  }
  function restore(from,to) {
    if(!from.length) return;
    to.push(state); state=from.pop(); selected=null; render();
  }
  function item(key,x=540,y=state.height/2) {
    const asset=library.get(key);
    return {key,id:++serial,x,y,w:asset.width,angle:0,flip:false};
  }
  function add(key,x,y) {
    remember();
    const next=item(key,x,y);
    selected=next.id; state.items.push(next); render();
    board.focus({preventScroll:true});
  }
  function resize() {
    if(!panel.open || !stage) return;
    const scale=Math.min((desk.clientWidth-12)/1080,(desk.clientHeight-12)/state.height);
    if(scale<=0) return;
    stage.size({width:Math.round(1080*scale),height:Math.round(state.height*scale)});
    stage.scale({x:scale,y:scale});
    transformer.anchorSize(14);
    transformer.rotateAnchorOffset(25);
    transformer.forceUpdate();
  }
  function select(id) {
    selected=id;
    const node=layer.findOne('#piece'+id);
    transformer.nodes(node?[node]:[]);
    refresh();
  }
  function render() {
    transformer.nodes([]);
    layer.destroyChildren();
    layer.add(new Konva.Image({image:paper(state.paper),width:1080,height:1920,listening:false}));
    for(const i of state.items) {
      const a=library.get(i.key), h=i.w*a.ratio;
      const group=new Konva.Group({id:'piece'+i.id,x:i.x,y:i.y,rotation:i.angle});
      const image=new Konva.Image({image:a.image,width:i.w,height:h,offsetX:i.w/2,offsetY:h/2,scaleX:i.flip?-1:1});
      // Let clicks through the transparent areas between the kernels and cutouts.
      if(!i.key.startsWith('photo')) {
        image.cache({pixelRatio:Math.min(2,1080/i.w),hitCanvasPixelRatio:.6});
        image.drawHitFromCache(12);
      }
      group.add(image); layer.add(group);
    }
    resize(); select(selected); layer.draw();
  }
  function init() {
    stage=new Konva.Stage({container:board});
    layer=new Konva.Layer(); controls=new Konva.Layer();
    transformer=new Konva.Transformer({
      enabledAnchors:['top-left','top-right','bottom-left','bottom-right'],
      flipEnabled:false,keepRatio:true,anchorCornerRadius:50,anchorStroke:'#bd3428',borderStroke:'#bd3428',
      boundBoxFunc:(old,b)=>Math.abs(b.width)<20 || Math.abs(b.width)>stage.width()*3?old:b
    });
    stage.add(layer,controls); controls.add(transformer);
    transformer.on('transformstart',remember);
    transformer.on('transformend',()=>{
      const i=current(), node=transformer.nodes()[0];
      if(!i || !node) return;
      i.w*=node.scaleX(); i.angle=node.rotation();
      i.x=clamp(node.x(),0,1080); i.y=clamp(node.y(),0,state.height);
      render();
    });
    paperNames.forEach((name,index)=>{
      const b=document.createElement('button');
      b.textContent=name;
      b.onclick=()=>{if(state.paper!==index){remember();state.paper=index;render()}};
      find('.studio-papers').append(b);
    });
    new ResizeObserver(resize).observe(desk);
    render();
  }
  // Track one or two pointers in print coordinates, independent of screen size.
  const pointers=new Map();
  let start, moved=false;
  function point(e) {
    const rect=board.getBoundingClientRect();
    return {x:(e.clientX-rect.left)/stage.scaleX(),y:(e.clientY-rect.top)/stage.scaleY()};
  }
  function metrics() {
    const [a,b]=pointers.values();
    if(!b) return {...a,d:1,r:0};
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(b.x-a.x,b.y-a.y)),r:Math.atan2(b.y-a.y,b.x-a.x)};
  }
  board.addEventListener('pointerdown',e=>{
    if(e.button || pointers.size>=2 || transformer.isTransforming()) return;
    if(!pointers.size) {
      const hit=stage.getIntersection({x:e.clientX-board.getBoundingClientRect().left,y:e.clientY-board.getBoundingClientRect().top});
      if(hit?.getLayer()===controls) return;
      select(hit?Number(hit.getParent().id().slice(5)):null);
      if(!hit) return;
      moved=false;
    }
    board.focus({preventScroll:true});
    board.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,point(e));
    start={...metrics(),item:{...current()}};
  });
  board.addEventListener('pointermove',e=>{
    if(!pointers.has(e.pointerId) || !current()) return;
    pointers.set(e.pointerId,point(e));
    const m=metrics(), prev=start.item, i=current();
    if(!moved) { remember(); moved=true; }
    i.w=clamp(prev.w*m.d/start.d,42,3240);
    const k=i.w/prev.w, r=m.r-start.r, dx=prev.x-start.x, dy=prev.y-start.y;
    i.x=clamp(m.x+k*(dx*Math.cos(r)-dy*Math.sin(r)),0,1080);
    i.y=clamp(m.y+k*(dx*Math.sin(r)+dy*Math.cos(r)),0,state.height);
    i.angle=prev.angle+r*180/Math.PI;
    const node=transformer.nodes()[0];
    node.position({x:i.x,y:i.y}); node.rotation(i.angle);
    const scale=i.w/node.getChildren()[0].width();
    node.scale({x:scale,y:scale});
  });
  function release(e) {
    if(!pointers.delete(e.pointerId)) return;
    if(pointers.size) start={...metrics(),item:{...current()}};
    else if(moved) render();
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture']) board.addEventListener(name,release);

  // Drag from the palette with a mouse or tap any thumbnail to place it centrally.
  let drag;
  find('.studio-tray').addEventListener('pointerdown',e=>{
    const button=e.target.closest('button');
    if(!button || e.pointerType!=='mouse') return;
    button.setPointerCapture(e.pointerId);
    drag={button,x:e.clientX,y:e.clientY};
  });
  find('.studio-tray').addEventListener('pointermove',e=>{
    if(!drag || Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6) return;
    if(!drag.ghost) {
      drag.ghost=drag.button.firstChild.cloneNode();
      drag.ghost.style.cssText='position:fixed;pointer-events:none;width:80px;height:80px;object-fit:contain;opacity:.7;transform:translate(-50%,-50%)';
      panel.append(drag.ghost);
    }
    drag.ghost.style.left=e.clientX+'px'; drag.ghost.style.top=e.clientY+'px';
  });
  function drop(e) {
    if(drag?.ghost) {
      drag.ghost.remove();
      const button=drag.button, cancel=ev=>ev.stopImmediatePropagation();
      button.addEventListener('click',cancel,true);
      setTimeout(()=>button.removeEventListener('click',cancel,true),0);
      const {x,y}=point(e);
      if(e.type==='pointerup' && x>=0 && x<=1080 && y>=0 && y<=state.height) add(drag.button.dataset.key,x,y);
    }
    drag=null;
  }
  find('.studio-tray').addEventListener('pointerup',drop);
  find('.studio-tray').addEventListener('pointercancel',drop);

  function shuffle() {
    remember();
    const h=state.height;
    const pick=group=>random([...library].filter(([,a])=>a.group===group))[0];
    state.paper=random([0,0,1,2,4,5,6]);
    state.items=[
      item(random(geometric).key,350+Math.random()*380,h*.38),
      item(random(['stage.png','balcony','window','facade','music','hills']),540,h*.78),
      item(pick('Люди'),350+Math.random()*380,h*.78-355),
      item(pick(random(['Природа','Предметы'])),random([245,835]),h*.53),
      item(random(['single','ink-ring','ochre-disc','eye','glasses','mushroom']),200+Math.random()*680,h*.15)
    ];
    state.items[0].w=550;
    const hero=state.items[2], accent=state.items[3], top=state.items[4];
    hero.w=Math.min(620,710/library.get(hero.key).ratio);
    hero.y=h*.78-hero.w*library.get(hero.key).ratio/2;
    accent.w=Math.min(340,400/library.get(accent.key).ratio);
    top.w=Math.min(240,260/library.get(top.key).ratio);
    state.items[3].angle=Math.random()*80-40;
    selected=null; render();
  }
  function modify(act) {
    const i=current(), idx=state.items.indexOf(i);
    if(!i && act!=='clear') return;
    remember();
    if(act==='clear') {state.items=[];selected=null}
    if(act==='delete') {state.items.splice(idx,1);selected=null}
    if(act==='flip') i.flip=!i.flip;
    if(act==='up'||act==='down') {
      state.items.splice(idx,1);
      state.items.splice(idx+(act==='up'?1:-1),0,i);
    }
    render();
  }
  async function save() {
    action('save').disabled=true;
    try {
      // Render at full resolution, excluding the transform handles.
      const print=canvas(1080,state.height), ctx=print.getContext('2d');
      ctx.drawImage(paper(state.paper),0,0);
      for(const i of state.items) {
        const a=library.get(i.key), h=i.w*a.ratio;
        ctx.save();ctx.translate(i.x,i.y);ctx.rotate(i.angle*Math.PI/180);
        if(i.flip) ctx.scale(-1,1);
        ctx.drawImage(a.image,-i.w/2,-h/2,i.w,h);ctx.restore();
      }
      const blob=await new Promise(resolve=>print.toBlob(resolve,'image/png'));
      const link=document.createElement('a');
      link.href=URL.createObjectURL(blob); link.download='collage-'+state.height+'.png';
      panel.append(link);link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    } catch { status.textContent='Не удалось сохранить PNG. Попробуйте ещё раз.' }
    finally {action('save').disabled=false}
  }
  panel.addEventListener('click',e=>{
    const act=e.target.dataset.act;
    if(!act) return;
    if(act==='undo') restore(past,future);
    else if(act==='redo') restore(future,past);
    else if(act==='random') shuffle();
    else if(act==='save') save();
    else modify(act);
  });
  format.onchange=()=>{
    remember();
    const h=Number(format.value);
    for(const i of state.items) i.y*=h/state.height;
    state.height=h; render();
  };
  find('.upload').onclick=()=>file.click();
  file.onchange=async()=>{
    const photo=file.files[0];
    if(!photo) return;
    const url=URL.createObjectURL(photo);
    try {
      if(!/^image\/(jpeg|png|webp|avif)$/.test(photo.type)) throw Error();
      const image=await decode(url);
      const s=Math.min(1,2048/Math.max(image.width,image.height));
      const scaled=canvas(Math.round(image.width*s),Math.round(image.height*s));
      scaled.getContext('2d').drawImage(image,0,0,scaled.width,scaled.height);
      const key='photo'+(++serial);
      register(key,photo.name,scaled,Math.min(720,840*scaled.width/scaled.height),undefined,'Мои фото');
      updateCategories('Мои фото');
      add(key);
    } catch { status.textContent='Выберите фото в JPEG, PNG, WebP или AVIF.' }
    finally { URL.revokeObjectURL(url); file.value='' }
  };
  panel.addEventListener('keydown',e=>{
    if(e.target instanceof HTMLSelectElement || pointers.size) return;
    if((e.ctrlKey||e.metaKey) && e.code==='KeyZ') {
      e.preventDefault();action(e.shiftKey?'redo':'undo').click();return;
    }
    const i=current();
    if(!i || e.target!==board) return;
    const d=e.shiftKey?30:5;
    const keys={
      ArrowLeft:()=>i.x=Math.max(0,i.x-d),ArrowRight:()=>i.x=Math.min(1080,i.x+d),
      ArrowUp:()=>i.y=Math.max(0,i.y-d),ArrowDown:()=>i.y=Math.min(state.height,i.y+d),
      BracketLeft:()=>i.angle-=5,BracketRight:()=>i.angle+=5,
      Equal:()=>i.w=Math.min(3240,i.w*1.1),Minus:()=>i.w=Math.max(42,i.w/1.1)
    };
    if(['Delete','Backspace'].includes(e.key)) {e.preventDefault();modify('delete')}
    else if(keys[e.code]) {e.preventDefault();remember();keys[e.code]();render()}
  });
  let loading=false;
  opener.hidden=false;
  opener.onclick=async()=>{
    panel.showModal();
    if(!stage) init();
    resize();
    if(!ready && !loading) {
      loading=true;
      try {await loadParts()}
      catch {status.textContent='Вырезки не загрузились. Откройте мастерскую ещё раз.'}
      finally {loading=false}
    }
  };
  find('.puzzle-close').onclick=()=>panel.close();
  panel.onclose=()=>{pointers.clear();opener.focus({preventScroll:true})};
})();
