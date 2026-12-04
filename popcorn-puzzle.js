(() => {
  const panel = document.getElementById('popcorn-puzzle');
  const opener = document.querySelector('.puzzle-open');
  if (!panel || !opener || typeof panel.showModal !== 'function') return;
  const parts = [{"file":"stage.png","kind":"base","left":16.3988,"top":75.9692,"width":69.5798,"height":18.9853},{"file":"catcher-1.png","kind":"figure","left":31.7873,"top":19.0736,"width":12.9142,"height":71.21},{"file":"catcher-2.png","kind":"figure","left":44.792,"top":18.7421,"width":11.1943,"height":71.6319},{"file":"catcher-3.png","kind":"figure","left":56.8614,"top":17.7476,"width":13.1254,"height":73.0181},{"file":"kernel-24.png","kind":"kernel","left":56.107,"top":13.1972,"width":7.0907,"height":5.8764},{"file":"kernel-25.png","kind":"kernel","left":58.7019,"top":14.4026,"width":7.9356,"height":6.6901},{"file":"kernel-26.png","kind":"kernel","left":52.1845,"top":14.8546,"width":8.8408,"height":6.238},{"file":"kernel-27.png","kind":"kernel","left":47.2059,"top":14.4026,"width":7.2718,"height":8.1064},{"file":"kernel-28.png","kind":"kernel","left":37.8823,"top":12.504,"width":7.6942,"height":7.2928},{"file":"kernel-29.png","kind":"kernel","left":43.2833,"top":13.5588,"width":6.1855,"height":8.4078},{"file":"kernel-30.png","kind":"kernel","left":33.0244,"top":12.0822,"width":8.6296,"height":8.1366},{"file":"kernel-31.png","kind":"kernel","left":27.3216,"top":14.1012,"width":7.8451,"height":4.6409},{"file":"kernel-32.png","kind":"kernel","left":29.7355,"top":16.7833,"width":6.5175,"height":5.7257},{"file":"kernel-33.png","kind":"miss","left":74.0602,"top":84.5578,"width":6.5175,"height":5.7257},{"file":"kernel-34.png","kind":"kernel","left":51.7319,"top":12.0822,"width":6.9701,"height":7.1722},{"file":"kernel-35.png","kind":"kernel","left":27.3216,"top":87.4207,"width":4.526,"height":4.671},{"file":"kernel-36.png","kind":"kernel","left":74.0602,"top":16.6627,"width":3.5001,"height":3.1341},{"file":"kernel-37.png","kind":"kernel","left":23.2482,"top":3.4032,"width":6.2459,"height":5.0326},{"file":"kernel-38.png","kind":"kernel","left":74.9956,"top":56.2607,"width":6.0045,"height":7.4133},{"file":"kernel-39.png","kind":"kernel","left":57.0122,"top":12.0822,"width":8.9615,"height":9.4625},{"file":"kernel-40.png","kind":"kernel","left":25.6621,"top":16.271,"width":7.2718,"height":4.9723},{"file":"kernel-41.png","kind":"kernel","left":63.4392,"top":4.699,"width":5.5821,"height":4.7614},{"file":"kernel-42.png","kind":"kernel","left":66.2453,"top":25.7034,"width":4.9786,"height":3.8875},{"file":"kernel-43.png","kind":"kernel","left":22.1016,"top":15.6683,"width":11.6771,"height":7.8051},{"file":"kernel-44.png","kind":"kernel","left":41.835,"top":11.389,"width":7.6339,"height":7.0818},{"file":"kernel-47.png","kind":"kernel","left":22.1016,"top":47.22,"width":5.0993,"height":6.6599},{"file":"kernel-48.png","kind":"kernel","left":64.4349,"top":43.4832,"width":4.4355,"height":5.786},{"file":"kernel-4.png","kind":"kernel","left":40.2358,"top":34.8344,"width":3.6812,"height":5.1532}];
  const groups = [
    { key: 'ground', name: 'Основание', thumb: 'stage.png', match: (p) => p.kind === 'base' },
    { key: 'left', name: 'Левый ловец', thumb: 'catcher-1.png', match: (p) => p.file === 'catcher-1.png' },
    { key: 'center', name: 'Средний ловец', thumb: 'catcher-2.png', match: (p) => p.file === 'catcher-2.png' },
    { key: 'right', name: 'Правый ловец', thumb: 'catcher-3.png', match: (p) => p.file === 'catcher-3.png' },
    { key: 'popcorn', name: 'Попкорн', thumb: 'kernel-41.png', match: (p) => p.kind === 'kernel' || p.kind === 'miss' }
  ];

  const find = (selector) => panel.querySelector(selector);
  const close = find('.puzzle-close'), board = find('.puzzle-board');
  const layers = find('.puzzle-layers'), target = find('.puzzle-target');
  const tray = find('.puzzle-tray'), place = find('.puzzle-place'), reset = find('.puzzle-reset');
  const front = find('.puzzle-front'), remove = find('.puzzle-remove'), status = find('.puzzle-progress');
  const items = new Map(), positions = new Map();
  let selected = null, drag = null, suppress = 0, ready = false;
  function img(name, className) {
    const node = document.createElement('img');
    node.alt = '';
    node.draggable = false;
    node.className = className;
    node.src = 'popcorn-motion/' + name;
    return node;
  }
  function announce(detail='') {
    status.textContent = (detail ? detail + ' ' : '') + 'На холсте: ' + positions.size + ' из ' + groups.length + '.';
  }
  function update() {
    for (const [key, item] of items) {
      item.button.toggleAttribute('data-placed', positions.has(key));
      item.button.setAttribute('aria-pressed', String(selected === key));
    }
    const position = positions.get(selected), spot = items.get(selected)?.spot;
    target.hidden = !position;
    if (position) {
      for (const dim of ['width','height']) target.style[dim] = spot[dim] + '%';
      target.style.left = spot.left + position.x + '%';
      target.style.top = spot.top + position.y + '%';
    }
    board.classList.toggle('has-selection', !!selected);
    place.disabled = !selected;
    front.disabled = remove.disabled = !position;
    reset.disabled = !selected && !positions.size;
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
    const pos = {x:cap(midX+x)-midX, y:cap(midY+y)-midY};
    const fresh = !positions.has(key);
    positions.set(key,pos);
    node.hidden = false;
    node.style.transform = 'translate(' + pos.x + '%, ' + pos.y + '%)';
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
    return {x:(e.clientX-q.left)/q.width*100,y:(e.clientY-q.top)/q.height*100};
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
    if (!e.isPrimary || e.button !== 0 || drag || !items.has(key)) return;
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
          g.append(img(items.get(drag.key).group.thumb,''));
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
      if (fromBoard && !d.moved && !selected) { choose(d.key); suppress=performance.now()+240; }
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
      b.append(img(group.thumb,'puzzle-thumb'),label);
      tray.append(b);
      const subset=parts.filter(group.match);
      const node=document.createElement('span');
      node.className='puzzle-layer';
      node.hidden=true;
      node.dataset.layer=key;
      for (const part of subset) {
        const image=img(part.file,'puzzle-piece');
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
  bindPointer(board,(e)=>e.target.closest('.puzzle-layer')?.dataset.layer,true);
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
    finishDrag(true);
    selected=null; positions.clear();
    for(const item of items.values()) {
      item.node.hidden=true; item.node.classList.remove('just-placed');
      layers.append(item.node);
    }
    update(); announce(); close.focus({preventScroll:true});
  });
  opener.addEventListener('click',()=>{init();panel.showModal();close.focus({preventScroll:true});});
  close.addEventListener('click',()=>panel.close());
  panel.addEventListener('close',()=>{finishDrag(true);opener.focus({preventScroll:true});});
  opener.hidden=false;
  document.querySelector('.collage-help').textContent='Разложите пять деталей по-своему.';
})();
