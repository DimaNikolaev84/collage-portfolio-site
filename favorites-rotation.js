(() => {
  const section=document.getElementById('works');
  const gallery=section?.querySelector('.gallery');
  const pause=section?.querySelector('.favorites-pause');
  const cards=[...(gallery?.querySelectorAll('.work') || [])];
  if (!cards.length || !pause || !('IntersectionObserver' in window)) return;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const canHover=matchMedia('(hover: hover)');
  const visible=new Set();
  let deck=[], queued=null, paused=false, timer=0, busy=false, cursor=0;
  const dialogs=[...document.querySelectorAll('dialog')];
  const works=[{"src":"images/archive/popcorn.jpg","full":"images/popcorn.jpg","alt":"Трое людей с коробками на головах ловят попкорн длинными вёслами","width":480,"height":480},{"src":"images/archive/lost2.jpg","full":"images/lost2.jpg","alt":"Красные футболисты во дворе панельного дома","width":480,"height":480},{"src":"images/archive/Instagram post - 27.jpg","full":"images/Instagram post - 27.jpg","alt":"Телевизор с ухмылкой на экране на фоне синего круга","width":480,"height":480},{"src":"images/archive/Лестница.jpg","full":"images/Лестница.jpg","alt":"Длинная лестница на фоне синего здания, люди с зонтами и дети","width":339,"height":480},{"src":"images/archive/Trees.jpg","full":"images/Trees.jpg","alt":"Люди среди берёз на берегу на фоне зелёного круга","width":480,"height":480},{"src":"images/archive/tiger.jpg","full":"images/tiger.jpg","alt":"Тигр у кинотеатра среди фрагментов японской графики","width":480,"height":480},{"src":"images/archive/Jelly2.jpg","full":"images/Jelly2.jpg","alt":"Огромное красное желе на сером берегу","width":480,"height":480},{"src":"images/archive/freeze.jpg","full":"images/freeze.jpg","alt":"Руки складываются в сердце над зимним двором, по которому ведут свинью","width":480,"height":480},{"src":"images/archive/neighbourhood.jpg","full":"images/neighbourhood.jpg","alt":"Фрагменты домов вокруг деревянной веранды","width":480,"height":480},{"src":"images/archive/stuck.jpg","full":"images/stuck.jpg","alt":"Телевизор с мужским лицом среди накренившихся панельных домов","width":480,"height":480},{"src":"images/archive/Instagram post - 28 (1).jpg","full":"images/Instagram post - 28 (1).jpg","alt":"Многоэтажный дом из чёрно-белых фрагментов на жёлтом фоне","width":480,"height":480},{"src":"images/archive/Ножницы.jpg","full":"images/Ножницы.jpg","alt":"Ножницы из цветных бумажных фрагментов","width":480,"height":229},{"src":"images/archive/dice.jpg","full":"images/dice.jpg","alt":"Фигуры людей рядом с большой игральной костью","width":480,"height":480},{"src":"images/archive/Heavy.jpg","full":"images/Heavy.jpg","alt":"Большое лицо в центре гоночной трассы","width":480,"height":480},{"src":"images/archive/dive.jpg","full":"images/dive.jpg","alt":"Фигуры на лестницах и ныряльщик над отражением в воде","width":480,"height":480},{"src":"images/archive/tapestry.jpg","full":"images/tapestry.jpg","alt":"Фигуры со старинного гобелена рядом с красным автомобилем","width":480,"height":480},{"src":"images/archive/Instagram post - 11.jpg","full":"images/Instagram post - 11.jpg","alt":"Красная фигура на лестнице среди рук и архитектурных фрагментов","width":480,"height":480},{"src":"images/archive/Instagram post - 12.jpg","full":"images/Instagram post - 12.jpg","alt":"Бегущий человек и увеличенный фрагмент ног в кроссовках","width":480,"height":480},{"src":"images/archive/Instagram post - 13.jpg","full":"images/Instagram post - 13.jpg","alt":"Человек в очках для плавания на фоне красного круга","width":480,"height":480},{"src":"images/archive/Instagram post - 14.jpg","full":"images/Instagram post - 14.jpg","alt":"Девочка и маленькие фигуры внутри чайной чашки","width":480,"height":480},{"src":"images/archive/Instagram post - 15 (1).jpg","full":"images/Instagram post - 15 (1).jpg","alt":"Фигуры людей на фоне зелёного круга и воды","width":480,"height":480},{"src":"images/archive/Instagram post - 17.jpg","full":"images/Instagram post - 17.jpg","alt":"Люди и фотоаппарат вокруг сиреневого сердца","width":480,"height":480},{"src":"images/archive/Instagram post - 20.jpg","full":"images/Instagram post - 20.jpg","alt":"Человек с лопатой и изгиб дороги на фоне красного круга","width":480,"height":480},{"src":"images/archive/НЕЧТО1.jpg","full":"images/НЕЧТО1.jpg","alt":"Синий круг с водопадом на фоне каменной фактуры","width":360,"height":480},{"src":"images/archive/Instagram post - 22.jpg","full":"images/Instagram post - 22.jpg","alt":"Люди за столом под облаком зелёного дыма","width":480,"height":480},{"src":"images/archive/Instagram post - 23.jpg","full":"images/Instagram post - 23.jpg","alt":"Две фигуры на травяном островке над водой","width":480,"height":480},{"src":"images/archive/Instagram post - 24.jpg","full":"images/Instagram post - 24.jpg","alt":"Чёрно-белая фигура рядом с полем и фрагментом нотной страницы","width":480,"height":480},{"src":"images/archive/Instagram post - 26.jpg","full":"images/Instagram post - 26.jpg","alt":"Мужчина на чёрно-белом зигзаге между двумя портретами","width":480,"height":480},{"src":"images/archive/Instagram post - 3.jpg","full":"images/Instagram post - 3.jpg","alt":"Сжатые руки, толпа и красные полосы с надписями","width":480,"height":480},{"src":"images/archive/Instagram post - 5 (1).jpg","full":"images/Instagram post - 5 (1).jpg","alt":"Сине-белый силуэт в дверном проёме","width":480,"height":480},{"src":"images/archive/Instagram post - 6 (2).jpg","full":"images/Instagram post - 6 (2).jpg","alt":"Человек и холодильник среди гор и воды","width":480,"height":480},{"src":"images/archive/Instagram post - 7.jpg","full":"images/Instagram post - 7.jpg","alt":"Фигура с розовым шаром перед домом у воды","width":480,"height":480},{"src":"images/archive/Instagram post - 8.jpg","full":"images/Instagram post - 8.jpg","alt":"Фигура в узорчатой одежде на фоне красного зонта","width":480,"height":480},{"src":"images/archive/Jelly1.jpg","full":"images/Jelly1.jpg","alt":"Зелёное желе на берегу и маяк на фоне","width":480,"height":480},{"src":"images/archive/Polaroid.jpg","full":"images/Polaroid.jpg","alt":"Фрагменты зимней улицы, разбитые на фотокарточки","width":480,"height":480},{"src":"images/archive/Shell 2.jpg","full":"images/Shell 2.jpg","alt":"Большая синяя раковина на фоне геометрических фигур","width":480,"height":480},{"src":"images/archive/Shell.jpg","full":"images/Shell.jpg","alt":"Тёмная раковина среди пейзажей и оранжевых фигур","width":480,"height":480},{"src":"images/archive/cartoon.jpg","full":"images/cartoon.jpg","alt":"Ряд танцовщиц на фоне мультперсонажа и кадров плёнки","width":480,"height":480},{"src":"images/archive/cartoon2.jpg","full":"images/cartoon2.jpg","alt":"Женщина на синем фоне с тенью мультперсонажа","width":480,"height":480},{"src":"images/archive/chaos.jpg","full":"images/chaos.jpg","alt":"Человек с несколькими руками за стиральной машиной","width":480,"height":480},{"src":"images/archive/crown.jpg","full":"images/crown.jpg","alt":"Мужчина в бумажной короне на фоне красного круга","width":480,"height":480},{"src":"images/archive/dots.jpg","full":"images/dots.jpg","alt":"Группа людей за сеткой зелёных кругов","width":480,"height":480},{"src":"images/archive/dots2.jpg","full":"images/dots2.jpg","alt":"Футболист у камней на фоне зелёных кругов","width":480,"height":480},{"src":"images/archive/doubt.jpg","full":"images/doubt.jpg","alt":"Человек смотрит в видоискатель на фигуру и оранжевый шар","width":480,"height":480},{"src":"images/archive/doubt2.jpg","full":"images/doubt2.jpg","alt":"Человек с видоискателем и красный шар на синем фоне","width":480,"height":480},{"src":"images/archive/drawing.jpg","full":"images/drawing.jpg","alt":"Люди рисуют среди пейзажей и фигур с розовыми деталями","width":480,"height":480},{"src":"images/archive/freeze2.jpg","full":"images/freeze2.jpg","alt":"Прыгающая спортсменка в рамке фотоплёнки","width":480,"height":480},{"src":"images/archive/horizon.jpg","full":"images/horizon.jpg","alt":"Парус над водой среди красных и чёрно-белых кадров","width":480,"height":480},{"src":"images/archive/metal.jpg","full":"images/metal.jpg","alt":"Металлическая решётка, револьвер и силуэты ног","width":480,"height":480},{"src":"images/archive/metal2.jpg","full":"images/metal2.jpg","alt":"Спортсмен с большой ложкой на фоне красного квадрата","width":480,"height":480},{"src":"images/archive/old.jpg","full":"images/old.jpg","alt":"Тёмный силуэт среди потёртых бумажных фрагментов","width":480,"height":480},{"src":"images/archive/online.jpg","full":"images/online.jpg","alt":"Человек в противогазе перед экраном и значками уведомлений","width":480,"height":480},{"src":"images/archive/romance 1.jpg","full":"images/romance 1.jpg","alt":"Женское лицо из фрагментов над холмом и велосипедистом","width":480,"height":480},{"src":"images/archive/romance 2.jpg","full":"images/romance 2.jpg","alt":"Пары и портреты, разрезанные на горизонтальные полосы","width":480,"height":475},{"src":"images/archive/school 2.jpg","full":"images/school 2.jpg","alt":"Гитарист перед школьным зданием и красными фигурами","width":480,"height":480},{"src":"images/archive/school.jpg","full":"images/school.jpg","alt":"Школьники на синем фоне под часами","width":480,"height":480},{"src":"images/archive/suitcase.jpg","full":"images/suitcase.jpg","alt":"Портрет из фрагментов в раскрытом чемодане","width":480,"height":480},{"src":"images/archive/tape-roll.jpg","full":"images/tape-roll.jpg","alt":"Телевизор с синим крестом рядом с наклонным столбом","width":480,"height":480},{"src":"images/archive/tiger2.jpg","full":"images/tiger2.jpg","alt":"Тигр с фиолетовой головой у кинотеатра","width":480,"height":480},{"src":"images/archive/скульптура.jpg","full":"images/скульптура.jpg","alt":"Красные фигуры людей перед чёрно-белой скульптурой","width":480,"height":480}];
  const current=()=>new Set(cards.map(card=>card.querySelector('img').dataset.fullSrc));
  const animate=()=>!motion.matches && !paused && !document.hidden && visible.size &&
    !dialogs.some(d=>d.open) && !gallery.querySelector('.work:focus-visible') &&
    !(canHover.matches && gallery.querySelector('.work:hover'));

  function shuffle(entries) {
    for(let i=entries.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [entries[i],entries[j]]=[entries[j],entries[i]];
    }
    return entries;
  }
  function prime() {
    if (queued) return queued;
    if (!deck.length) {
      const occupied=current();
      deck=shuffle(works.filter(w=>!occupied.has(w.full)));
    }
    const next=deck.shift();
    if (!next) return null;
    const image=new Image();
    image.src=next.src;
    const pending=image.decode().then(()=>true,()=>false);
    return queued={work:next,pending};
  }

  function reconcile() {
    clearTimeout(timer);
    timer=0;
    pause.hidden=motion.matches;
    pause.textContent=paused?'Продолжить смену работ':'Пауза';
    if (!animate() || busy) return;
    prime();
    timer=setTimeout(rotate,2000);
  }

  async function rotate() {
    timer=0;
    if (!animate()) return;
    const next=prime();
    if (!next) return;
    busy=true;
    try {
      if (!(await next.pending)) { queued=null; return; }
      if (!animate()) return;
      let card;
      for(let i=0;i<cards.length;i++) {
        const candidate=cards[(cursor+i)%cards.length];
        if (visible.has(candidate)) {
          card=candidate;
          cursor=(cursor+i+1)%cards.length;
          break;
        }
      }
      if (!card || current().has(next.work.full)) { queued=null; return; }
      const main=card.querySelector('img');
      const old=main.cloneNode(false);
      old.className='favorites-previous';
      old.alt='';
      old.setAttribute('aria-hidden','true');
      card.append(old);
      const {src,full,alt,width,height}=next.work;
      main.src=src;
      main.dataset.fullSrc=full;
      main.alt=alt;
      main.width=width;
      main.height=height;
      card.setAttribute('aria-label','Открыть коллаж: '+alt);
      if (typeof old.animate==='function') {
        main.animate(
          [{transform:'translateY(5px)'},{transform:'translateY(0)'}],
          {duration:260,easing:'cubic-bezier(.2,.7,.25,1)'}
        );
        old.animate([{opacity:1},{opacity:0}],{duration:260,easing:'ease-in-out',fill:'forwards'}).finished.then(()=>old.remove(),()=>old.remove());
      } else old.remove();
      queued=null;
    } finally { busy=false; reconcile(); }
  }

  const observer=new IntersectionObserver((entries)=>{
    for (const entry of entries) {
      if (entry.isIntersecting && entry.intersectionRatio>=.15) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    if (!timer || !animate()) reconcile();
  },{threshold:.15});
  cards.forEach(card=>{
    observer.observe(card);
    card.addEventListener('pointerenter',reconcile);
    card.addEventListener('pointerleave',()=>queueMicrotask(reconcile));
  });
  pause.addEventListener('click',()=>{paused=!paused;reconcile();});
  gallery.addEventListener('pointermove',()=>{if (!timer && !busy && animate()) reconcile();},{passive:true});
  window.addEventListener('scroll',()=>{if (!timer && !busy && animate()) reconcile();},{passive:true});
  gallery.addEventListener('focusin',reconcile);
  gallery.addEventListener('focusout',()=>queueMicrotask(reconcile));
  gallery.addEventListener('click',reconcile);
  dialogs.forEach(dialog=>dialog.addEventListener('close',reconcile));
  document.addEventListener('visibilitychange',reconcile);
  window.addEventListener('pageshow',reconcile);
  motion.addEventListener?.('change',reconcile);
  reconcile();
})();
