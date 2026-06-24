// ---------- Data ----------
  const images = [
    { src:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80', category:'nature', tag:'Nature', title:'Misty Pine Ridge' },
    { src:'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900&q=80', category:'nature', tag:'Nature', title:'Golden Valley' },
    { src:'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80', category:'nature', tag:'Nature', title:'Fox in Snow' },
    { src:'https://images.unsplash.com/photo-1431576901776-e539bd916ba2?w=900&q=80', category:'architecture', tag:'Architecture', title:'Concrete Lines' },
    { src:'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900&q=80', category:'architecture', tag:'Architecture', title:'Glass Tower' },
    { src:'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=900&q=80', category:'architecture', tag:'Architecture', title:'Spiral Stair' },
    { src:'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900&q=80', category:'travel', tag:'Travel', title:'Lake at Dawn' },
    { src:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=900&q=80', category:'travel', tag:'Travel', title:'Mountain Pass' },
    { src:'https://images.unsplash.com/photo-1465056836041-7f43ac27dcb5?w=900&q=80', category:'travel', tag:'Travel', title:'Desert Road' },
    { src:'https://images.unsplash.com/photo-1507908708918-778587c9e563?w=900&q=80', category:'abstract', tag:'Abstract', title:'Liquid Gold' },
    { src:'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=900&q=80', category:'abstract', tag:'Abstract', title:'Color Field' },
    { src:'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=900&q=80', category:'abstract', tag:'Abstract', title:'Marble Flow' },
  ];

  const gallery = document.getElementById('gallery');
  let cards = [];

  function buildGallery(){
    gallery.innerHTML = '';
    images.forEach((img, i) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.dataset.category = img.category;
      card.dataset.index = i;
      card.innerHTML = `
        <img src="${img.src}" alt="${img.title}" loading="lazy">
        <div class="expand"><svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></div>
        <div class="overlay">
          <div class="tag">${img.tag}</div>
          <div class="title">${img.title}</div>
        </div>`;
      card.addEventListener('click', () => openLightbox(i));
      gallery.appendChild(card);
    });
    cards = Array.from(document.querySelectorAll('.card'));
    revealCards();
  }

  function revealCards(){
    const visible = cards.filter(c => !c.classList.contains('hide'));
    visible.forEach((c, idx) => {
      c.classList.remove('show');
      setTimeout(() => c.classList.add('show'), idx * 70);
    });
  }

  buildGallery();

  // ---------- Filtering ----------
  document.getElementById('filters').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if(!btn) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    cards.forEach(c => {
      const match = filter === 'all' || c.dataset.category === filter;
      c.classList.toggle('hide', !match);
    });
    revealCards();
  });

  // ---------- Lightbox ----------
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbTag = document.getElementById('lbTag');
  const lbTitle = document.getElementById('lbTitle');
  const counter = document.getElementById('counter');
  let currentIndex = 0;

  function visibleIndices(){
    return cards.filter(c => !c.classList.contains('hide')).map(c => parseInt(c.dataset.index));
  }

  function openLightbox(index){
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add('active');
    counter.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }

  function updateLightbox(){
    const data = images[currentIndex];
    lbImg.style.opacity = 0;
    setTimeout(() => {
      lbImg.src = data.src;
      lbTag.textContent = data.tag;
      lbTitle.textContent = data.title;
      lbImg.style.transition = 'opacity .35s ease';
      lbImg.style.opacity = 1;
    }, 120);
    const vis = visibleIndices();
    document.getElementById('counterCurrent').textContent = vis.indexOf(currentIndex) + 1;
    document.getElementById('counterTotal').textContent = vis.length;
  }

  function closeLightbox(){
    lightbox.classList.remove('active');
    counter.style.display = 'none';
    document.body.style.overflow = '';
  }

  function nav(dir){
    const vis = visibleIndices();
    let pos = vis.indexOf(currentIndex);
    pos = (pos + dir + vis.length) % vis.length;
    currentIndex = vis[pos];
    updateLightbox();
  }

  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbNext').addEventListener('click', () => nav(1));
  document.getElementById('lbPrev').addEventListener('click', () => nav(-1));
  lightbox.addEventListener('click', e => { if(e.target === lightbox) closeLightbox(); });

  document.addEventListener('keydown', e => {
    if(!lightbox.classList.contains('active')) return;
    if(e.key === 'Escape') closeLightbox();
    if(e.key === 'ArrowRight') nav(1);
    if(e.key === 'ArrowLeft') nav(-1);
  });

  // ---------- Particle background ----------
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let particles = [];
  function resize(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();
  for(let i=0;i<50;i++){
    particles.push({
      x: Math.random()*canvas.width,
      y: Math.random()*canvas.height,
      r: Math.random()*1.6+0.4,
      vy: Math.random()*0.25+0.05,
      o: Math.random()*0.4+0.1
    });
  }
  function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p => {
      p.y -= p.vy;
      if(p.y < -5){ p.y = canvas.height+5; p.x = Math.random()*canvas.width; }
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle = `rgba(212,175,55,${p.o})`;
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();