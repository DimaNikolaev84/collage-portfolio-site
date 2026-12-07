(() => {
  const panel = document.getElementById('popcorn-puzzle');
  const opener = document.querySelector('.puzzle-open');
  if (!panel || !opener || typeof panel.showModal !== 'function') return;
  const parts = [{"file":"stage.png","kind":"base","left":16.3988,"top":75.9692,"width":69.5798,"height":18.9853},{"file":"catcher-1.png","kind":"figure","left":31.7873,"top":19.0736,"width":12.9142,"height":71.21},{"file":"catcher-2.png","kind":"figure","left":44.792,"top":18.7421,"width":11.1943,"height":71.6319},{"file":"catcher-3.png","kind":"figure","left":56.8614,"top":17.7476,"width":13.1254,"height":73.0181},{"file":"kernel-24.png","kind":"kernel","left":56.107,"top":13.1972,"width":7.0907,"height":5.8764},{"file":"kernel-25.png","kind":"kernel","left":58.7019,"top":14.4026,"width":7.9356,"height":6.6901},{"file":"kernel-26.png","kind":"kernel","left":52.1845,"top":14.8546,"width":8.8408,"height":6.238},{"file":"kernel-27.png","kind":"kernel","left":47.2059,"top":14.4026,"width":7.2718,"height":8.1064},{"file":"kernel-28.png","kind":"kernel","left":37.8823,"top":12.504,"width":7.6942,"height":7.2928},{"file":"kernel-29.png","kind":"kernel","left":43.2833,"top":13.5588,"width":6.1855,"height":8.4078},{"file":"kernel-30.png","kind":"kernel","left":33.0244,"top":12.0822,"width":8.6296,"height":8.1366},{"file":"kernel-31.png","kind":"kernel","left":27.3216,"top":14.1012,"width":7.8451,"height":4.6409},{"file":"kernel-32.png","kind":"kernel","left":29.7355,"top":16.7833,"width":6.5175,"height":5.7257},{"file":"kernel-33.png","kind":"miss","left":74.0602,"top":84.5578,"width":6.5175,"height":5.7257},{"file":"kernel-34.png","kind":"kernel","left":51.7319,"top":12.0822,"width":6.9701,"height":7.1722},{"file":"kernel-35.png","kind":"kernel","left":27.3216,"top":87.4207,"width":4.526,"height":4.671},{"file":"kernel-36.png","kind":"kernel","left":74.0602,"top":16.6627,"width":3.5001,"height":3.1341},{"file":"kernel-37.png","kind":"kernel","left":23.2482,"top":3.4032,"width":6.2459,"height":5.0326},{"file":"kernel-38.png","kind":"kernel","left":74.9956,"top":56.2607,"width":6.0045,"height":7.4133},{"file":"kernel-39.png","kind":"kernel","left":57.0122,"top":12.0822,"width":8.9615,"height":9.4625},{"file":"kernel-40.png","kind":"kernel","left":25.6621,"top":16.271,"width":7.2718,"height":4.9723},{"file":"kernel-41.png","kind":"kernel","left":63.4392,"top":4.699,"width":5.5821,"height":4.7614},{"file":"kernel-42.png","kind":"kernel","left":66.2453,"top":25.7034,"width":4.9786,"height":3.8875},{"file":"kernel-43.png","kind":"kernel","left":22.1016,"top":15.6683,"width":11.6771,"height":7.8051},{"file":"kernel-44.png","kind":"kernel","left":41.835,"top":11.389,"width":7.6339,"height":7.0818},{"file":"kernel-47.png","kind":"kernel","left":22.1016,"top":47.22,"width":5.0993,"height":6.6599},{"file":"kernel-48.png","kind":"kernel","left":64.4349,"top":43.4832,"width":4.4355,"height":5.786},{"file":"kernel-4.png","kind":"kernel","left":40.2358,"top":34.8344,"width":3.6812,"height":5.1532}];
  const cutouts = [{"key":"magnet","name":"Магнит","file":"magnet.webp","left":36.9904,"top":35.0,"width":26.0192,"height":30.0},{"key":"skater","name":"Фигуристка","file":"skater.webp","left":32.1904,"top":29.0,"width":35.6192,"height":42.0},{"key":"diagram","name":"Чертёж","file":"diagram.webp","left":37.4808,"top":36.0,"width":25.0385,"height":28.0},{"key":"sign","name":"Дорожный знак","file":"sign.webp","left":37.0,"top":38.2145,"width":26.0,"height":23.5709}];
  for (const cutout of cutouts) parts.push({...cutout, kind: cutout.key, assetDir: "febrollage-pieces/"});
  const geometric = [{"key":"ochre-disc","name":"Охристый круг","file":"ochre-disc.svg","left":38.0,"top":38.0,"width":24,"height":24},{"key":"blue-arch","name":"Синяя арка","file":"blue-arch.svg","left":34.5,"top":37.91,"width":31,"height":24.18},{"key":"sage-bar","name":"Зелёная полоса","file":"sage-bar.svg","left":32.0,"top":43.7,"width":36,"height":12.6},{"key":"ink-ring","name":"Графитовое кольцо","file":"ink-ring.svg","left":36.0,"top":36.0,"width":28,"height":28}];
  for (const shape of geometric) parts.push({...shape,kind:shape.key,assetDir:"puzzle-geometry/"});
  const groups = [
    { key: 'ground', name: 'Основание', thumb: 'stage.png', match: (p) => p.kind === 'base' },
    { key: 'left', name: 'Левый ловец', thumb: 'catcher-1.png', match: (p) => p.file === 'catcher-1.png' },
    { key: 'center', name: 'Средний ловец', thumb: 'catcher-2.png', match: (p) => p.file === 'catcher-2.png' },
    { key: 'right', name: 'Правый ловец', thumb: 'catcher-3.png', match: (p) => p.file === 'catcher-3.png' },
    { key: 'popcorn', name: 'Попкорн', thumb: 'kernel-41.png', match: (p) => p.kind === 'kernel' || p.kind === 'miss' },
    ...cutouts.map(({key,name,file}) => ({key,name,thumb:file,assetDir:'febrollage-pieces/',match:(p)=>p.kind===key})),
    ...geometric.map(({key,name,file}) => ({key,name,thumb:file,assetDir:'puzzle-geometry/',geometry:true,match:(p)=>p.kind===key}))
  ];

  const find = (selector) => panel.querySelector(selector);
  const close = find('.puzzle-close'), board = find('.puzzle-board');
  const layers = find('.puzzle-layers'), target = find('.puzzle-target');
  const hoverTarget = find('.puzzle-hover-target'), frame = find('.puzzle-frame');
  const handles = Array.from(frame.querySelectorAll('.puzzle-handle'));
  const tray = find('.puzzle-tray'), geometryTray = find('.puzzle-geometry-tray'), place = find('.puzzle-place'), reset = find('.puzzle-reset');
  const front = find('.puzzle-front'), remove = find('.puzzle-remove'), status = find('.puzzle-progress');
  const download = find('.puzzle-download');
  const items = new Map(), positions = new Map();
  let downloading = false, exportAssets;
  let selected = null, hovered = null, drag = null, gesture = null, suppress = 0, ready = false;
  function img(name, className, assetDir = "popcorn-motion/") {
    const node = document.createElement('img');
    node.alt = '';
    node.draggable = false;
    node.className = className;
    node.src = assetDir + name;
    return node;
  }
  function announce(detail='') {
    status.textContent = (detail ? detail + ' ' : '') + 'На холсте: ' + positions.size + ' из ' + groups.length + '.';
  }
  const pivot = ({left,top,width,height}) => ({x:left+width/2,y:top+height/2});
  const radians = (angle) => angle * Math.PI / 180;
  const clamp = (n,min,max) => Math.min(max,Math.max(min,n));
  function outline(mark,key) {
    const pos = positions.get(key);
    mark.hidden = !pos;
    if (!pos) return;
    const {spot} = items.get(key), center = pivot(spot);
    mark.style.left = (center.x + pos.x) + '%';
    mark.style.top = (center.y + pos.y) + '%';
    mark.style.width = spot.width * pos.scale + '%';
    mark.style.height = spot.height * pos.scale + '%';
    mark.style.transform = 'translate(-50%, -50%) rotate(' + pos.angle + 'deg)';
  }
  function updateSelection() {
    const pos = positions.get(selected);
    outline(target,selected);
    outline(hoverTarget, hoverTargetKey());
    for (const handle of handles) handle.hidden = !pos;
    if (!pos) return;
    const {spot} = items.get(selected), center = pivot(spot);
    const w=board.clientWidth, h=board.clientHeight, a=radians(pos.angle);
    const cx=board.clientLeft+(center.x+pos.x)*w/100, cy=board.clientTop+(center.y+pos.y)*h/100;
    const controls=[
      [spot.width*pos.scale*w/200+12,-spot.height*pos.scale*h/200-12],
      [spot.width*pos.scale*w/200+12,spot.height*pos.scale*h/200+12]
    ];
    const locations=controls.map(([x,y])=>[
      clamp(cx+x*Math.cos(a)-y*Math.sin(a),20,w-18),
      clamp(cy+x*Math.sin(a)+y*Math.cos(a),20,h-18)
    ]);
    if (Math.hypot(locations[0][0]-locations[1][0],locations[0][1]-locations[1][1]) < 40) {
      const [x,y]=locations[0];
      locations[1]=[x < w/2 ? x+43 : x-43,y];
    }
    for (const [i, handle] of handles.entries()) {
      handle.style.left=locations[i][0]+'px';
      handle.style.top=locations[i][1]+'px';
    }
  }
  function hoverTargetKey() {
    return hovered !== selected && !drag && !gesture ? hovered : null;
  }
  function showHover(key) {
    if (hovered === key) return;
    hovered = key;
    outline(hoverTarget,hoverTargetKey());
  }
  function paintLayer(key) {
    const {node,spot}=items.get(key), pos=positions.get(key), center=pivot(spot);
    node.style.transformOrigin=center.x+'% '+center.y+'%';
    node.style.transform='translate('+pos.x+'%, '+pos.y+'%) rotate('+pos.angle+'deg) scale('+pos.scale+')';
  }
  function update() {
    for (const [key, item] of items) {
      item.button.toggleAttribute('data-placed', positions.has(key));
      item.button.setAttribute('aria-pressed', String(selected === key));
    }
    const position = positions.get(selected);
    updateSelection();
    board.classList.toggle('has-selection', !!selected);
    place.disabled = !selected;
    front.disabled = remove.disabled = !position;
    reset.disabled = !selected && !positions.size;
    download.disabled = downloading || !positions.size;
  }
  function choose(key) {
    if (!items.has(key)) return;
    selected = key;
    update();
    announce(items.get(key).group.name + ': выбрано.');
  }
  const cap = (v) => Math.min(98, Math.max(2, v));
  function setOffset(key, x, y, quiet=false) {
    const {node,spot,group} = items.get(key);
    const midX = spot.left + spot.width/2, midY = spot.top + spot.height/2;
    const prev = positions.get(key);
    const pos = {x:cap(midX+x)-midX, y:cap(midY+y)-midY, angle:prev?.angle??0, scale:prev?.scale??1};
    const fresh = !positions.has(key);
    positions.set(key,pos);
    node.hidden = false;
    paintLayer(key);
    if (fresh) node.classList.add('just-placed');
    if (!quiet) {
      update();
      announce(group.name + (fresh ? ': добавлено.' : ': перемещено.'));
    }
  }
  function putAt(key, x, y) {
    const {spot} = items.get(key);
    setOffset(key,x-spot.left-spot.width/2,y-spot.top-spot.height/2);
  }
  function percent(e) {
    const q=board.getBoundingClientRect();
    return {x:(e.clientX-q.left-board.clientLeft)/board.clientWidth*100,
      y:(e.clientY-q.top-board.clientTop)/board.clientHeight*100};
  }
  function inBoard(e) {
    const p=percent(e);
    return p.x>=0&&p.x<=100&&p.y>=0&&p.y<=100;
  }
  function finishDrag(cancel) {
    if (!drag) return;
    const d = drag;
    drag = null;
    d.ghost?.remove();
    items.get(d.key).node.classList.remove('is-grabbed');
    board.classList.remove('is-over');
    if (cancel && d.moved && d.fromBoard) setOffset(d.key,d.start.x,d.start.y,true);
    if (d.moved) suppress=performance.now()+240;
    update();
  }
  function pointerDown(e,key,el,fromBoard) {
    if (!e.isPrimary || e.button !== 0 || drag || gesture || !items.has(key)) return;
    drag={key,id:e.pointerId,x:e.clientX,y:e.clientY,start:positions.get(key),fromBoard,moved:false,ghost:null};
    el.setPointerCapture(e.pointerId);
  }
  function bindPointer(el,keyFor,fromBoard) {
    el.addEventListener('pointerdown',(e)=>pointerDown(e,keyFor(e),el,fromBoard));
    el.addEventListener('pointermove',(e)=>{
      if (!drag || drag.id!==e.pointerId) return;
      if (!drag.moved && Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7) return;
      if (!drag.moved) {
        drag.moved=true;
        choose(drag.key);
        if (fromBoard) items.get(drag.key).node.classList.add('is-grabbed');
        else {
          const g=drag.ghost=document.createElement('span');
          g.className='puzzle-ghost';
          g.setAttribute('aria-hidden','true');
          g.append(img(items.get(drag.key).group.thumb,'',items.get(drag.key).group.assetDir));
          panel.append(g);
        }
      }
      if (fromBoard) {
        const q=board.getBoundingClientRect();
        setOffset(drag.key,drag.start.x+(e.clientX-drag.x)*100/q.width,drag.start.y+(e.clientY-drag.y)*100/q.height,true);
        update();
      } else {
        drag.ghost.style.left=e.clientX-27+'px';
        drag.ghost.style.top=e.clientY-35+'px';
        board.classList.toggle('is-over',inBoard(e));
      }
    });
    el.addEventListener('pointerup',(e)=>{
      if (!drag || drag.id!==e.pointerId) return;
      const d=drag, q=percent(e);
      if (fromBoard && !d.moved) { choose(d.key); suppress=performance.now()+240; }
      finishDrag(false);
      if (!d.moved) return;
      if (!fromBoard && inBoard(e)) putAt(d.key,q.x,q.y);
      if (fromBoard) announce(items.get(d.key).group.name + ': перемещено.');
    });
    el.addEventListener('pointercancel',()=>finishDrag(true));
    el.addEventListener('lostpointercapture',()=>finishDrag(true));
  }
  function init() {
    if (ready) return;
    ready = true;
    for (const group of groups) {
      const key=group.key;
      const b=document.createElement('button');
      b.type='button';
      b.className='puzzle-part';
      b.dataset.piece=key;
      const label=document.createElement('span');
      label.className='puzzle-part-label';
      label.textContent=group.name;
      b.append(img(group.thumb,'puzzle-thumb',group.assetDir),label);
      (group.geometry ? geometryTray : tray).append(b);
      const subset=parts.filter(group.match);
      const node=document.createElement('span');
      node.className='puzzle-layer';
      node.hidden=true;
      node.dataset.layer=key;
      for (const part of subset) {
        const image=img(part.file,'puzzle-piece',part.assetDir);
        for (const prop of ['left','top','width','height']) image.style[prop]=part[prop]+'%';
        node.append(image);
      }
      layers.append(node);
      const left=Math.min(...subset.map(p=>p.left)),top=Math.min(...subset.map(p=>p.top));
      items.set(key,{group,button:b,node,spot:{left,top,
        width:Math.max(...subset.map(p=>p.left+p.width))-left,
        height:Math.max(...subset.map(p=>p.top+p.height))-top}});
      b.addEventListener('click',(e)=>{if (!e.detail || performance.now()>=suppress) choose(key);});
      bindPointer(b,()=>key,false);
    }
    update();
  }
  const hit = (e)=>e.target.closest('.puzzle-layer')?.dataset.layer ?? null;
  bindPointer(board,hit,true);
  board.addEventListener('pointermove',(e)=>{
    if (e.pointerType === 'mouse') showHover(drag || gesture ? null : hit(e));
  });
  board.addEventListener('pointerleave',()=>showHover(null));
  function applyTransform(key,mode,value) {
    const p = positions.get(key);
    if (!p) return;
    if (mode === 'rotate') p.angle = ((value+180)%360+360)%360-180;
    else p.scale = clamp(value,.25,3);
    paintLayer(key);
    updateSelection();
  }
  function sayTransform(key,mode) {
    const p=positions.get(key), {group}=items.get(key);
    if (p) announce(group.name + (mode==='rotate' ? ': угол '+Math.round(p.angle)+'°.' : ': масштаб '+Math.round(p.scale*100)+'%.'));
  }
  function finishGesture(cancel) {
    if (!gesture) return;
    const g=gesture;
    gesture=null;
    if (cancel && g.moved) applyTransform(g.key,g.mode,g.initial);
    if (!cancel && g.moved) sayTransform(g.key,g.mode);
  }
  for (const handle of handles) {
    const mode=handle.dataset.mode;
    let skipClick = false;
    const step=(direction)=>{
      const p=positions.get(selected);
      if (!p) return;
      applyTransform(selected,mode,mode==='rotate' ? p.angle+direction*15 : p.scale+direction*.1);
      sayTransform(selected,mode);
    };
    handle.addEventListener('pointerdown',(e)=>{
      const p=positions.get(selected);
      if (!p || !e.isPrimary || e.button!==0 || drag || gesture) return;
      const rect=board.getBoundingClientRect(), center=pivot(items.get(selected).spot);
      const cx=rect.left+board.clientLeft+(center.x+p.x)*board.clientWidth/100;
      const cy=rect.top+board.clientTop+(center.y+p.y)*board.clientHeight/100;
      skipClick = false;
      gesture={key:selected,id:e.pointerId,mode,cx,cy,dx:e.clientX-cx,dy:e.clientY-cy,
        initial:mode==='rotate'?p.angle:p.scale,moved:false};
      showHover(null);
      handle.setPointerCapture(e.pointerId);
    });
    handle.addEventListener('pointermove',(e)=>{
      const g=gesture;
      if (!g || g.id!==e.pointerId) return;
      const dx=e.clientX-g.cx,dy=e.clientY-g.cy;
      if (!g.moved && Math.hypot(dx-g.dx,dy-g.dy)<3) return;
      g.moved=true;
      if (mode==='rotate') {
        const angle=(Math.atan2(dy,dx)-Math.atan2(g.dy,g.dx))*180/Math.PI;
        applyTransform(g.key,mode,g.initial+angle);
      } else {
        const ratio=Math.max(1,Math.hypot(dx,dy))/Math.max(1,Math.hypot(g.dx,g.dy));
        applyTransform(g.key,mode,g.initial*ratio);
      }
    });
    handle.addEventListener('pointerup',(e)=>{
      if (gesture?.id!==e.pointerId) return;
      skipClick = gesture.moved;
      finishGesture(false);
    });
    for (const type of ['pointercancel','lostpointercapture']) {
      handle.addEventListener(type,(e)=>{ if (gesture?.id===e.pointerId) finishGesture(true); });
    }
    handle.addEventListener('click',(e)=>{ if (!e.detail || !skipClick) step(1); skipClick=false; });
    handle.addEventListener('keydown',(e)=>{
      if (!['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'].includes(e.key)) return;
      e.preventDefault();
      step(e.key==='ArrowLeft'||e.key==='ArrowDown' ? -1 : 1);
    });
  }
  if ('ResizeObserver' in window) new ResizeObserver(updateSelection).observe(board);
  board.addEventListener('click',(e)=>{
    if (performance.now()<suppress || !selected) return;
    if (!e.detail) { if (!positions.has(selected)) putAt(selected,50,50); return; }
    const p=percent(e);
    if (inBoard(e)) putAt(selected,p.x,p.y);
  });
  panel.addEventListener('keydown',(e)=>{
    const step=e.shiftKey?7:2;
    const moves={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]};
    const delta=moves[e.key];
    if (!delta || (e.target!==board && !e.target.matches('.puzzle-part'))) return;
    const key=e.target.dataset.piece || selected;
    if (!key) return;
    e.preventDefault();
    choose(key);
    if (!positions.has(key)) putAt(key,50,50);
    const p=positions.get(key);
    setOffset(key,p.x+delta[0],p.y+delta[1]);
  });
  place.addEventListener('click',()=>{if(selected)putAt(selected,50,50);});
  front.addEventListener('click',()=>{
    const item=items.get(selected);
    if (!item || !positions.has(selected)) return;
    layers.append(item.node);
    announce(item.group.name + ': на переднем плане.');
  });
  remove.addEventListener('click',()=>{
    if (!positions.has(selected)) return;
    const item=items.get(selected);
    positions.delete(selected);
    item.node.hidden=true; item.node.classList.remove('just-placed');
    update(); announce(item.group.name + ': убрано с холста.');
    item.button.focus({preventScroll:true});
  });
  reset.addEventListener('click',()=>{
    finishDrag(true); finishGesture(true); showHover(null);
    selected=null; positions.clear();
    for(const item of items.values()) {
      item.node.hidden=true; item.node.classList.remove('just-placed');
      layers.append(item.node);
    }
    update(); announce(); board.focus({preventScroll:true});
  });
  find('.puzzle-backgrounds').addEventListener('change', (event) => {
    const input = event.target;
    if (!input.matches('input[name="puzzle-background"]') || !input.checked) return;
    board.dataset.background = input.value;
    announce('Фон: ' + input.labels[0].textContent.trim() + '.');
  });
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
        bundle.src = 'popcorn-export-assets.js?v=1';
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

  async function paintBackdrop(ctx, width, height, style, boardWidth, boardHeight) {
    ctx.fillStyle = style.backgroundColor || '#fff';
    ctx.fillRect(0, 0, width, height);
    const sx = width / boardWidth, sy = height / boardHeight;
    if (style.key === 'kraft') {
      const match = style.backgroundImage.match(/^url\(["']?(.*?)["']?\)$/);
      if (match) {
        const grain = await decode(match[1]);
        ctx.save();
        ctx.scale(sx, sy);
        ctx.fillStyle = ctx.createPattern(grain, 'repeat');
        ctx.fillRect(0, 0, boardWidth, boardHeight);
        ctx.restore();
      }
    } else if (style.key === 'blueprint') {
      for (const [stepX, stepY, ink] of [[.04,.04,'#7aafb029'],[.2,.2,'#6f9fa951']]) {
        ctx.fillStyle = ink;
        for (let i=0; i*stepX<1; i++) ctx.fillRect(i*stepX*width,0,sx,height);
        for (let i=0; i*stepY<1; i++) ctx.fillRect(0,i*stepY*height,width,sy);
      }
    } else if (style.key === 'halftone') {
      ctx.save();
      ctx.scale(sx, sy);
      for (const [offset,ink] of [[0,'#62615e55'],[4,'#62615e33']]) {
        ctx.fillStyle = ink;
        ctx.beginPath();
        for (let y=offset+4; y<boardHeight+1; y+=8) {
          for (let x=offset+4; x<boardWidth+1; x+=8) {
            ctx.moveTo(x+.72,y);
            ctx.arc(x,y,.72,0,Math.PI*2);
          }
        }
        ctx.fill();
      }
      ctx.restore();
    }
  }

  download.addEventListener('click', async () => {
    if (downloading || !positions.size) return;
    downloading = true;
    update();
    announce('Готовлю PNG.');
    try {
      const width=1200, height=1200, canvas=document.createElement('canvas');
      canvas.width=width;
      canvas.height=height;
      const ctx=canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');
      ctx.imageSmoothingQuality='high';
      // Snapshot before any asynchronous work. The DOM order is the visible layer order.
      const boardStyle=getComputedStyle(board);
      const backdrop={key:board.dataset.background,backgroundColor:boardStyle.backgroundColor,backgroundImage:boardStyle.backgroundImage};
      const commands=[];
      for (const node of layers.children) {
        const offset=positions.get(node.dataset.layer);
        if (!offset) continue;
        const center=pivot(items.get(node.dataset.layer).spot);
        for (const img of node.querySelectorAll('img')) {
          const n=(property)=>Number.parseFloat(img.style[property]);
          commands.push({source:img.getAttribute('src'), x:(n('left')-center.x)*width/100,
            y:(n('top')-center.y)*height/100, w:n('width')*width/100, h:n('height')*height/100,
            cx:(center.x+offset.x)*width/100,cy:(center.y+offset.y)*height/100,angle:offset.angle,scale:offset.scale});
        }
      }
      const picture=paintBackdrop(ctx,width,height,backdrop,board.clientWidth,board.clientHeight);
      const local=location.protocol==='file:' ? await localAssetMap() : null;
      const images=await Promise.all(commands.map(({source})=>{
        if (local && !local[source]) throw new Error('Missing asset for PNG');
        return decode(local ? local[source] : source);
      }));
      await picture;
      commands.forEach(({x,y,w,h,cx,cy,angle,scale},i)=>{
        ctx.save();
        ctx.translate(cx,cy);
        ctx.rotate(radians(angle));
        ctx.scale(scale,scale);
        ctx.drawImage(images[i],x,y,w,h);
        ctx.restore();
      });
      const blob=await new Promise((resolve,reject)=>canvas.toBlob((result)=>{
        if (result) resolve(result); else reject(new Error('PNG unavailable'));
      },'image/png'));
      const href=URL.createObjectURL(blob), link=document.createElement('a');
      link.download='moi-kollazh.png';
      link.href=href;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(()=>URL.revokeObjectURL(href),30000);
      announce('PNG готов к скачиванию.');
    } catch (error) {
      console.warn('Workshop PNG:',error);
      announce('Не удалось скачать PNG. Попробуйте ещё раз.');
    } finally {
      downloading=false;
      update();
    }
  });

  opener.addEventListener('click',()=>{init();suppress=0;panel.showModal();updateSelection();close.focus({preventScroll:true});});
  const isBackdrop = (event) => {
    if (event.target !== panel || !panel.open) return false;
    const {left,top,right,bottom}=panel.getBoundingClientRect();
    return event.clientX<left || event.clientX>=right || event.clientY<top || event.clientY>=bottom;
  };
  let beganOnBackdrop=false;
  panel.addEventListener('pointerdown',(event)=>{
    if (event.isPrimary && event.button===0) beganOnBackdrop=isBackdrop(event);
  });
  panel.addEventListener('pointercancel',()=>{beganOnBackdrop=false;});
  panel.addEventListener('click',(event)=>{
    if (beganOnBackdrop && isBackdrop(event)) panel.close();
    beganOnBackdrop=false;
  });
  close.addEventListener('click',()=>panel.close());
  panel.addEventListener('close',()=>{finishDrag(true);finishGesture(true);showHover(null);opener.focus({preventScroll:true});});
  opener.hidden=false;

})();
