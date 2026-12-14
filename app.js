const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem('np_'+k))??d}catch(e){return d}},set(k,v){localStorage.setItem('np_'+k,JSON.stringify(v))}};
const money=n=>n===0?'Free':'$'+n.toFixed(2);
function toast(msg){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),3400)}
async function hashPw(pw,salt){const s=salt+':'+pw;if(crypto?.subtle){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return 'h'+h}
const user=()=>store.get('session',null);
function cart(){return store.get('cart',[])} function wishlist(){return store.get('wish',[])} function library(){return store.get('library',[])}
function updateBadges(){const c=$('#cartBadge');if(c){c.textContent=cart().length;c.style.display=cart().length?'flex':'none'}}
function addCart(id){const g=GAMES.find(x=>x.id===id);if(library().includes(id)){toast('Already in your library — find it under Library.');return}let c=cart();if(c.includes(id)){toast(g.title+' is already in your cart.');return}c.push(id);store.set('cart',c);updateBadges();toast('🛒 '+g.title+' added to cart')}
function toggleWish(id,btn){let w=wishlist();const g=GAMES.find(x=>x.id===id);if(w.includes(id)){w=w.filter(x=>x!==id);toast('Removed '+g.title+' from wishlist')}else{w.push(id);toast('♥ '+g.title+' added to wishlist')}store.set('wish',w);if(btn)btn.classList.toggle('on',w.includes(id))}
function gameCard(g){const off=g.was?Math.round((1-g.price/g.was)*100):0;const owned=library().includes(g.id);
 return `<article class="card"><a href="game.html?id=${g.id}"><img class="thumb" src="${g.img}" alt="${g.title} key art" loading="lazy"></a><div class="body">
 <span class="genre">${g.genre}</span><h3><a href="game.html?id=${g.id}">${g.title}</a></h3><p>${g.desc}</p>
 <div class="meta"><span>★ ${g.rating}</span><span>👥 ${(g.players/1000).toFixed(0)}k players</span><span>${g.year}</span></div>
 <div class="price-row">${g.price===0?'<span class="free">Free to Play</span>':`<span class="price">${money(g.price)}</span><span class="was">${money(g.was)}</span><span class="off">-${off}%</span>`}</div>
 <div class="actions">${owned?`<a class="btn cyan" href="library.html">▶ In Library</a>`:g.price===0?`<button class="btn cyan" onclick="claimFree('${g.id}')">▶ Play Free</button>`:`<button class="btn" onclick="addCart('${g.id}')">Add to Cart</button>`}
 <button class="wish ${wishlist().includes(g.id)?'on':''}" aria-label="Wishlist" onclick="toggleWish('${g.id}',this)">♥</button></div></div></article>`}
function claimFree(id){if(!user()){toast('Create a free account to claim this game.');setTimeout(()=>location.href='signup.html',900);return}let l=library();if(!l.includes(id))l.push(id);store.set('library',l);addXP(50);toast('🎉 Added to your library. Happy gaming!');setTimeout(()=>location.reload(),900)}
function addXP(n){store.set('xp',store.get('xp',1250)+n)}
function header(active){const u=user();return `<header><div class="wrap nav"><a class="logo" href="index.html">NEXUS<span>PLAY</span></a>
 <nav class="navlinks" id="navlinks">${[['index.html','Home'],['store.html','Store'],['library.html','Library'],['tournaments.html','Tournaments'],['leaderboard.html','Leaderboard'],['community.html','Community'],['arcade.html','Arcade']].map(([h,t])=>`<a href="${h}" class="${active===t?'active':''}">${t}</a>`).join('')}</nav>
 <div class="navright"><button class="iconbtn" onclick="toggleTheme()" aria-label="Theme">◐</button>
 <a class="iconbtn" href="cart.html" aria-label="Cart" style="display:flex;align-items:center;justify-content:center">🛒<span class="badge" id="cartBadge"></span></a>
 ${u?`<a class="btn small" href="dashboard.html">👤 ${u.name.split(' ')[0]}</a>`:`<a class="btn ghost small" href="login.html">Log In</a><a class="btn small" href="signup.html">Join Free</a>`}
 <button class="iconbtn burger" onclick="document.getElementById('navlinks').classList.toggle('open')" aria-label="Menu">☰</button></div></div></header>`}
function footer(){return `<footer><div class="wrap"><div class="footgrid">
 <div><a class="logo" href="index.html">NEXUS<span>PLAY</span></a><p class="muted" style="margin-top:12px">The home of great games. 2,400+ titles, 18 million players, one library that follows you everywhere.</p></div>
 <div><h4>Play</h4><a href="store.html">Game Store</a><a href="library.html">My Library</a><a href="arcade.html">Free Arcade</a><a href="tournaments.html">Tournaments</a></div>
 <div><h4>Community</h4><a href="community.html">Player Feed</a><a href="leaderboard.html">Leaderboard</a><a href="news.html">News</a><a href="about.html">About NexusPlay</a></div>
 <div><h4>Support</h4><a href="faq.html">FAQ</a><a href="contact.html">Contact Us</a><a href="forgot.html">Reset Password</a><a href="dashboard.html">My Account</a></div></div>
 <form id="newsForm" style="display:flex;gap:10px;margin-top:34px;flex-wrap:wrap"><input type="email" required placeholder="Email for weekly drops & free games" style="flex:1;min-width:240px"><button class="btn">Subscribe</button></form>
 <p class="copy">© 2025 NexusPlay Interactive. All game titles are original NexusPlay catalogue works. Play fair, play together.</p></div></footer>`}
function toggleTheme(){document.body.classList.toggle('light');store.set('theme',document.body.classList.contains('light')?'light':'dark')}
function mount(active){document.body.insertAdjacentHTML('afterbegin',header(active));document.body.insertAdjacentHTML('beforeend',footer());
 if(store.get('theme','dark')==='light')document.body.classList.add('light');updateBadges();
 const nf=$('#newsForm');if(nf)nf.addEventListener('submit',e=>{e.preventDefault();toast('✅ Subscribed! Your first drop lands this Friday.');nf.reset()})}
