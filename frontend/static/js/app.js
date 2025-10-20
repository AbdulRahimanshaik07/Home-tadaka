// Mobile nav toggle
const mobileBtn = document.getElementById('nav-mobile');
const mobileMenu = document.getElementById('mobile-menu');
if (mobileBtn && mobileMenu) {
  mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
}

// Generic modal open/close handlers
document.querySelectorAll('[data-open]').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-open');
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
    if (el) el.classList.add('flex');
  });
});
document.querySelectorAll('[data-close]').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-close');
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
    if (el) el.classList.remove('flex');
  });
});

// Customer page logic
const tabBtns = document.querySelectorAll('.tab-btn');
if (tabBtns.length) {
  tabBtns.forEach(b => b.addEventListener('click', () => {
    tabBtns.forEach(x => x.classList.remove('active', 'border-b-2', 'border-brand-600'));
    b.classList.add('active', 'border-b-2', 'border-brand-600');
    const showId = b.getAttribute('data-tab') === 'one' ? 'tab-one' : 'tab-sub';
    document.getElementById('tab-one').classList.toggle('hidden', showId !== 'tab-one');
    document.getElementById('tab-sub').classList.toggle('hidden', showId !== 'tab-sub');
  }));

  // Load meals
  fetch('/api/meals').then(r => r.json()).then(meals => {
    const grid = document.getElementById('tab-one');
    grid.innerHTML = '';
    meals.forEach(m => {
      const card = document.createElement('div');
      card.className = 'p-4 rounded-xl border border-emerald-100 bg-white flex flex-col';
      card.innerHTML = `
        <img class="rounded-lg h-40 w-full object-cover" src="${m.photo || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop'}"/>
        <div class="mt-3 font-semibold">${m.meal_name}</div>
        <div class="text-sm text-gray-600">Calories: ${m.nutrition_info?.calories || 500}</div>
        <button class="mt-3 px-4 py-2 rounded-lg bg-brand-600 text-white self-start order-btn" data-id="${m._id}">Order</button>
      `;
      grid.appendChild(card);
    });
    document.querySelectorAll('.order-btn').forEach(btn => btn.addEventListener('click', async () => {
      const meal_id = btn.getAttribute('data-id');
      const res = await fetch('/api/order', {method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({customer_name: 'Guest', email: 'guest@example.com', meal_id, quantity: 1})});
      const data = await res.json();
      alert('Order placed! ID: ' + data.order_id);
    }));
  });

  // AI suggestions form
  const aiForm = document.getElementById('aiForm');
  if (aiForm) {
    aiForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(aiForm);
      const payload = { goal: formData.get('goal'), allergies: formData.get('allergies') };
      const res = await fetch('/api/ai/suggest-meals', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload)});
      const data = await res.json();
      const list = document.getElementById('aiResults');
      list.innerHTML = '';
      data.suggestions.forEach(s => {
        const row = document.createElement('div');
        row.className = 'p-3 rounded-md bg-emerald-50 border border-emerald-100';
        row.textContent = `${s.title} • ${s.calories} kcal • ${s.protein}g protein`;
        list.appendChild(row);
      });
    });
  }

  // Trial form
  const trialForm = document.getElementById('trialForm');
  if (trialForm) {
    trialForm.addEventListener('submit', (e) => {
      e.preventDefault();
      document.getElementById('trialModal').classList.add('hidden');
      alert('Trial started! Check your email.');
    });
  }

  // Charts
  if (window.Chart) {
    const calCtx = document.getElementById('calChart');
    if (calCtx) new Chart(calCtx, { type: 'line', data: { labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], datasets: [{ label: 'Calories', data: [500, 620, 540, 580, 600, 650, 560], borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.2)' }]}, options: { plugins: { legend: { display: false }}}});
    const pCtx = document.getElementById('proteinChart');
    if (pCtx) new Chart(pCtx, { type: 'bar', data: { labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], datasets: [{ label: 'Protein', data: [45, 60, 50, 55, 62, 70, 48], backgroundColor: '#34d399' }]}, options: { plugins: { legend: { display: false }}}});
    const mh = document.getElementById('mealHistory');
    if (mh) ['Veggie Bowl','Dal & Rice','Tofu Stir Fry'].forEach(x => { const li = document.createElement('li'); li.textContent = x; mh.appendChild(li); });
  }

  const aiPlan = document.getElementById('aiPlan');
  if (aiPlan) aiPlan.addEventListener('click', () => alert('AI Plan: Balanced meals with greens, lean proteins, and whole grains.'));
}

// Chef page logic
const menuForm = document.getElementById('menuForm');
if (menuForm) {
  menuForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = new FormData(menuForm).get('menu');
    const res = await fetch('/api/chef/ai-feedback', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ menu: text?.split(';').map(x=>x.trim()).filter(Boolean) || [] }) });
    const data = await res.json();
    const box = document.getElementById('menuFeedback');
    box.innerHTML = data.feedback.map(t => `<div class='p-2 bg-emerald-50 rounded border border-emerald-100 mb-2'>${t}</div>`).join('');
  });
}

const chefForm = document.getElementById('chefForm');
if (chefForm) {
  chefForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = new FormData(chefForm);
    const payload = Object.fromEntries(form.entries());
    const res = await fetch('/api/chef/register', { method:'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload) });
    const data = await res.json();
    if (data.ok) document.getElementById('chefSuccess').classList.remove('hidden');
  });
}

// Mart page
const catBtns = document.querySelectorAll('.mart-tab');
const martGrid = document.getElementById('martGrid');
const cartList = document.getElementById('cartList');
const cartTotal = document.getElementById('cartTotal');
let selectedItem = null;
let cart = [];

// Simple image mapper based on category or item name
function productImageFor(item){
  if (item.image) return item.image;
  const lower = (item.name || '').toLowerCase();
  // Tomatoes (incl. common misspellings)
  if (lower.includes('tomato') || lower.includes('tamato') || lower.includes('tomatoe'))
    return 'https://images.unsplash.com/photo-1546470427-ea3b28d8aa27?q=80&w=800&auto=format&fit=crop';
  // Banana
  if (lower.includes('olive')) return 'https://images.unsplash.com/photo-1517260739337-6799d2b44e4f?q=80&w=800&auto=format&fit=crop';
  if (lower.includes('rice')) return 'https://images.unsplash.com/photo-1604908177074-0086f7b1b91e?q=80&w=800&auto=format&fit=crop';
  if (lower.includes('spice') || lower.includes('masala')) return 'https://images.unsplash.com/photo-1505575972945-2804a5fe3da5?q=80&w=800&auto=format&fit=crop';
  if (lower.includes('bundle')) return 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop';
  if (lower.includes('banana')) return 'https://images.unsplash.com/photo-1571772805064-207c8435df79?q=80&w=800&auto=format&fit=crop';
  // Spinach (incl. misspelling "spainch")
  if (lower.includes('spinach') || lower.includes('spainch')) return 'https://images.unsplash.com/photo-1604908554027-0ac1f0b8f359?q=80&w=800&auto=format&fit=crop';
  if (item.category === 'Fresh Produce') return 'https://images.unsplash.com/photo-1506806732259-39c2d0268443?q=80&w=800&auto=format&fit=crop';
  if (item.category === 'Manufactured Goods') return 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop';
  if (item.category === 'Bundles') return 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=800&auto=format&fit=crop';
  return 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?q=80&w=800&auto=format&fit=crop';
}

// Static fallback catalog with real-food representative images
function staticCatalog(){
  return [
    { _id: 'p1', name: 'Tomato', category: 'Fresh Produce', price: 25, stock: 120, nutrition: { vitaminC: 20 }, image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcS3DRPxLp5XH4U1fUPLQwkWQn7fUd368gb2lUCx9qEKuUb5LhktbVpEcMTg_3EP_rx99pWkU_cdJ_ZETZlfswgCjwu5DhipxhHqNXYkPJ0' },
    { _id: 'p2', name: 'Banana', category: 'Fresh Produce', price: 40, stock: 80, nutrition: { calories: 89 }, image: 'https://blog-images-1.pharmeasy.in/blog/production/wp-content/uploads/2021/01/30152155/shutterstock_518328943-1.jpg' },
    { _id: 'p3', name: 'Spinach', category: 'Fresh Produce', price: 30, stock: 60, nutrition: { iron: 2.7 }, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGcHEu0jm7k5yGnyo9_hsdWH7KC6rtZKSiMA&s' },
    { _id: 'p4', name: 'Basmati Rice', category: 'Manufactured Goods', price: 120, stock: 200, nutrition: { carbs: 77 }, image: 'https://organicindia.com/cdn/shop/files/organic-basmati-rice-price.jpg?v=1734506851' },
    { _id: 'p5', name: 'Whole Wheat Flour', category: 'Manufactured Goods', price: 70, stock: 150, nutrition: { fiber: 12 }, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsKzjmUTnPlKeB_Orl4mS4PmDwJFJGHr69dA&s' },
    { _id: 'p6', name: 'Turmeric Powder', category: 'Manufactured Goods', price: 90, stock: 90, nutrition: { curcumin: 3 }, image: 'https://rukminim2.flixcart.com/image/480/640/xif0q/spice-masala/t/d/s/500-turmeric-powder-sun-dried-chemical-free-haldi-powder-pouch-1-original-imah5pfknwetwwac.jpeg?q=90' },
    { _id: 'p7', name: 'Garam Masala (Spices)', category: 'Manufactured Goods', price: 110, stock: 70, nutrition: { spices: 100 }, image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?q=80&w=800&auto=format&fit=crop' },
    { _id: 'p8', name: 'Extra Virgin Olive Oil', category: 'Manufactured Goods', price: 450, stock: 40, nutrition: { fat: 14 }, image: 'https://www.tatasimplybetter.com/cdn/shop/files/03_2048x.jpg?v=1734608321' },
    { _id: 'p9', name: 'Cold-Pressed Coconut Oil', category: 'Manufactured Goods', price: 380, stock: 35, nutrition: { fat: 14 }, image: 'https://www.tatasimplybetter.com/cdn/shop/files/DSC05518.jpg?v=1725440991' },
    { _id: 'p10', name: 'Weekly Veggie Bundle', category: 'Bundles', price: 499, stock: 25, nutrition: { variety: 6 }, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPi210lJmZQuWnD6hLA9qEOpFsDFFKbVwszQ&s' }
  ];
}

async function loadIngredients() {
  let items = [];
  try {
    items = await fetch('/api/ingredients').then(r => r.json());
  } catch (_) {
    items = [];
  }
  if (!Array.isArray(items) || items.length === 0) {
    items = staticCatalog();
  }
  renderMart(items.filter(i => i.category === 'Fresh Produce'));
  if (catBtns.length) catBtns.forEach(b => b.addEventListener('click', () => {
    catBtns.forEach(x => x.classList.remove('active','bg-brand-600','text-white'));
    b.classList.add('active','bg-brand-600','text-white');
    const cat = b.getAttribute('data-cat');
    renderMart(items.filter(i => i.category === cat));
  }));
}

function renderMart(items) {
  if (!martGrid) return;
  martGrid.innerHTML = '';
  items.forEach(it => {
    const card = document.createElement('div');
    const badge = it.category === 'Fresh Produce'
      ? 'from-green-400 to-emerald-600'
      : it.category === 'Manufactured Goods'
      ? 'from-amber-400 to-orange-600'
      : 'from-fuchsia-400 to-pink-600';
    const glow = it.category === 'Fresh Produce'
      ? 'shadow-green-200'
      : it.category === 'Manufactured Goods'
      ? 'shadow-amber-200'
      : 'shadow-pink-200';
    card.className = `group relative overflow-hidden p-4 rounded-2xl border border-emerald-100 bg-white hover:-translate-y-1 transition transform ${glow}`;
    const img = productImageFor(it);
    card.innerHTML = `
      <div class="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${badge} opacity-20 group-hover:opacity-30 blur-2xl"></div>
      <img class="w-full h-32 object-cover rounded-xl border border-emerald-100" src="${img}" alt="${it.name}"/>
      <div class="inline-flex items-center gap-2 text-xs px-2 py-1 rounded-full bg-gradient-to-r ${badge} text-white shadow">
        <span class="h-1.5 w-1.5 rounded-full bg-white/90"></span>
        ${it.category}
      </div>
      <div class="mt-3 font-semibold text-brand-800">${it.name}</div>
      <div class="text-sm text-gray-600">₹${it.price} • Stock: ${it.stock}</div>
      <div class="mt-3 flex items-center gap-2">
        <button class="px-3 py-2 rounded-md border border-emerald-200 hover:bg-emerald-50 transition open-item" data-id="${it._id}">Nutrition</button>
        <button class="px-3 py-2 rounded-md bg-brand-600 text-white shadow hover:bg-brand-700 active:scale-95 transition quick-add" data-id="${it._id}">Quick Add</button>
      </div>
    `;
    martGrid.appendChild(card);
  });
  document.querySelectorAll('.open-item').forEach(btn => btn.addEventListener('click', () => {
    selectedItem = items.find(i => i._id === btn.getAttribute('data-id'));
    document.getElementById('itemTitle').textContent = selectedItem.name;
    document.getElementById('itemNutrition').textContent = JSON.stringify(selectedItem.nutrition || { calories: 50, protein: 2 });
    document.getElementById('itemImage').src = productImageFor(selectedItem);
    const modal = document.getElementById('itemModal'); modal.classList.remove('hidden'); modal.classList.add('flex');
  }));
  document.querySelectorAll('.quick-add').forEach(btn => btn.addEventListener('click', () => {
    const it = items.find(i => i._id === btn.getAttribute('data-id'));
    if (!it) return;
    const existing = cart.find(c => c._id === it._id);
    if (existing) existing.qty += 1; else cart.push({ ...it, qty: 1 });
    renderCart();
  }));
}

const addToCart = document.getElementById('addToCart');
if (addToCart) addToCart.addEventListener('click', () => {
  if (!selectedItem) return;
  const existing = cart.find(c => c._id === selectedItem._id);
  if (existing) existing.qty += 1; else cart.push({ ...selectedItem, qty: 1 });
  renderCart();
  document.getElementById('itemModal').classList.add('hidden');
});

function renderCart(){
  if (!cartList) return;
  cartList.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    const row = document.createElement('div');
    row.className = 'flex items-center justify-between';
    row.innerHTML = `
      <span>${item.name} × ${item.qty}</span>
      <div>
        <button class="px-2" data-action="dec" data-id="${item._id}">-</button>
        <button class="px-2" data-action="inc" data-id="${item._id}">+</button>
      </div>
    `;
    cartList.appendChild(row);
  });
  if (cartTotal) cartTotal.textContent = total.toFixed(2);
  cartList.querySelectorAll('button').forEach(b => b.addEventListener('click', (e) => {
    const id = b.getAttribute('data-id');
    const act = b.getAttribute('data-action');
    const it = cart.find(x => x._id === id);
    if (!it) return;
    if (act === 'inc') it.qty += 1; else it.qty = Math.max(0, it.qty - 1);
    cart = cart.filter(x => x.qty > 0);
    renderCart();
  }));
  fetch('/api/cart', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ user:'guest', cart })});
}

const checkoutBtn = document.getElementById('checkoutBtn');
if (checkoutBtn) checkoutBtn.addEventListener('click', async () => {
  const address = prompt('Enter delivery address');
  const res = await fetch('/api/checkout', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ user:'guest', address, cart }) });
  const data = await res.json();
  alert('Order placed! ID: ' + data.order_id);
  cart = []; renderCart();
});

if (martGrid) loadIngredients();

// Contact form
const contactForm = document.getElementById('contactForm');
if (contactForm) contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('contactSuccess').classList.remove('hidden');
});

// Subscription page logic
(function subscriptionFlow(){
  const startBtn = document.getElementById('startSurvey');
  const survey = document.getElementById('survey');
  if (!startBtn || !survey) return;

  const steps = [
    document.getElementById('step1'),
    document.getElementById('step2'),
    document.getElementById('step3'),
    document.getElementById('step4')
  ];
  const progressBar = document.getElementById('progressBar');
  const state = JSON.parse(localStorage.getItem('subscriptionState') || '{}');

  function showStep(n){
    steps.forEach((s, i) => s.classList.toggle('hidden', i !== n-1));
    progressBar.style.width = (n*25) + '%';
  }

  function collectStep1(){
    state.ageGroup = document.getElementById('ageGroup').value;
    state.gender = document.getElementById('gender').value;
    state.activity = document.getElementById('activity').value;
    state.meals = ['Breakfast','Lunch','Dinner'].filter((label, idx) => {
      return [document.getElementById('prefBreakfast').checked, document.getElementById('prefLunch').checked, document.getElementById('prefDinner').checked][idx];
    });
  }
  function collectStep2(){
    state.goal = document.getElementById('goal').value;
    const ft = document.querySelector('input[name="foodType"]:checked');
    state.foodType = ft ? ft.value : '';
    state.allergies = document.getElementById('allergies').value;
  }
  function collectStep3(){
    state.water = document.getElementById('water').value;
    state.sleep = document.getElementById('sleep').value;
    const st = document.querySelector('input[name="stress"]:checked');
    state.stress = st ? st.value : '';
  }

  function renderSummary(){
    const box = document.getElementById('summary');
    box.innerHTML = `<div class='grid md:grid-cols-2 gap-2 text-sm'>
      <div><strong>Age Group:</strong> ${state.ageGroup || '-'}</div>
      <div><strong>Gender:</strong> ${state.gender || '-'}</div>
      <div><strong>Activity:</strong> ${state.activity || '-'}</div>
      <div><strong>Meals:</strong> ${(state.meals||[]).join(', ') || '-'}</div>
      <div><strong>Goal:</strong> ${state.goal || '-'}</div>
      <div><strong>Food Type:</strong> ${state.foodType || '-'}</div>
      <div class='md:col-span-2'><strong>Allergies:</strong> ${state.allergies || 'None'}</div>
      <div><strong>Water:</strong> ${state.water || '-'}</div>
      <div><strong>Sleep:</strong> ${state.sleep || '-'}</div>
      <div><strong>Stress:</strong> ${state.stress || '-'}</div>
    </div>`;
  }

  startBtn.addEventListener('click', () => { survey.classList.remove('hidden'); showStep(1); });

  survey.querySelectorAll('button[data-next]').forEach(btn => btn.addEventListener('click', (e) => {
    const next = Number(btn.getAttribute('data-next'));
    if (next === 2) collectStep1();
    if (next === 3) collectStep2();
    if (next === 4) { collectStep3(); renderSummary(); }
    localStorage.setItem('subscriptionState', JSON.stringify(state));
    showStep(next);
  }));

  const viewPlan = document.getElementById('viewPlan');
  const planCard = document.getElementById('planCard');
  const startTrial = document.getElementById('startTrial');
  const trialModal = document.getElementById('trialSubModal');
  const finalMsg = document.getElementById('finalMsg');

  if (viewPlan) viewPlan.addEventListener('click', () => {
    // Simple mock plan name/chef selection
    const plans = [
      {name: 'Balanced Lite', chef: 'Chef Aisha'},
      {name: 'Balanced Active', chef: 'Chef Rohit'},
      {name: 'Balanced Family', chef: 'Chef Neha'}
    ];
    const pick = plans[Math.floor(Math.random()*plans.length)];
    document.getElementById('planName').textContent = pick.name;
    document.getElementById('chefName').textContent = pick.chef;
    planCard.classList.remove('hidden');
  });

  if (startTrial) startTrial.addEventListener('click', () => { trialModal.classList.remove('hidden'); trialModal.classList.add('flex'); });
  document.querySelectorAll('[data-close="trialSubModal"]').forEach(b => b.addEventListener('click', () => { trialModal.classList.add('hidden'); trialModal.classList.remove('flex'); }));

  const trialForm = document.getElementById('trialSubForm');
  if (trialForm) trialForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = new FormData(trialForm);
    const payload = { ...state, name: form.get('name'), email: form.get('email') };
    try {
      const res = await fetch('/api/subscription', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)});
      const data = await res.json();
      if (data.ok) { finalMsg.classList.remove('hidden'); trialModal.classList.add('hidden'); }
    } catch (_) {
      finalMsg.classList.remove('hidden');
    }
  });
})();

// Healthy Bites cart logic
(function healthyBites(){
  const root = document.getElementById('hb-root');
  if (!root) return;
  const cartBtn = document.getElementById('hb-cart-btn');
  const cartCount = document.getElementById('hb-cart-count');
  const modal = document.getElementById('hb-cart-modal');
  const list = document.getElementById('hb-cart-list');
  const totalEl = document.getElementById('hb-total');

  let cart = JSON.parse(localStorage.getItem('hb_cart') || '[]');

  function save(){ localStorage.setItem('hb_cart', JSON.stringify(cart)); }
  function render(){
    cartCount.textContent = cart.reduce((a,b)=>a+b.qty,0);
    list.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
      total += item.price * item.qty;
      const row = document.createElement('div');
      row.className = 'flex items-center justify-between';
      row.innerHTML = `<span>${item.name} × ${item.qty}</span>
        <div>
          <button class='px-2' data-act='dec' data-id='${item.id}'>-</button>
          <button class='px-2' data-act='inc' data-id='${item.id}'>+</button>
        </div>`;
      list.appendChild(row);
    });
    totalEl.textContent = total.toFixed(0);
    list.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      const id = b.getAttribute('data-id');
      const act = b.getAttribute('data-act');
      const it = cart.find(x => x.id === id);
      if (!it) return;
      if (act === 'inc') it.qty += 1; else it.qty = Math.max(0, it.qty - 1);
      cart = cart.filter(x => x.qty > 0); save(); render();
    }));
  }

  document.querySelectorAll('#hb-grid .hb-add').forEach(btn => btn.addEventListener('click', () => {
    const item = JSON.parse(btn.closest('[data-item]').getAttribute('data-item'));
    const existing = cart.find(x => x.id === item.id);
    if (existing) existing.qty += 1; else cart.push({ ...item, qty: 1 });
    save(); render();
  }));

  if (cartBtn) cartBtn.addEventListener('click', () => { modal.classList.remove('hidden'); modal.classList.add('flex'); });
  document.querySelectorAll('[data-close="hb-cart-modal"]').forEach(b => b.addEventListener('click', () => { modal.classList.add('hidden'); modal.classList.remove('flex'); }));

  render();
})();

// AI Chatbot logic with Cohere integration
(function chatbot(){
  const toggle = document.getElementById('chat-toggle');
  const win = document.getElementById('chat-window');
  const closeBtn = document.getElementById('chat-close');
  const body = document.getElementById('chat-body');
  const input = document.getElementById('chat-input');
  const send = document.getElementById('chat-send');
  if (!toggle || !win) return;

  function showTypingIndicator() {
    const wrap = document.createElement('div');
    wrap.className = 'flex justify-start typing-indicator';
    const bubble = document.createElement('div');
    bubble.className = 'max-w-[85%] rounded-xl bg-white p-3 shadow-md border border-emerald-100';
    bubble.innerHTML = `
      <div class="flex space-x-2">
        <div class="w-2 h-2 bg-brand-400 rounded-full animate-bounce"></div>
        <div class="w-2 h-2 bg-brand-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
        <div class="w-2 h-2 bg-brand-400 rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
      </div>
    `;
    wrap.appendChild(bubble);
    body.appendChild(wrap);
    body.scrollTop = body.scrollHeight;
  }

  function removeTypingIndicator() {
    const typingIndicator = body.querySelector('.typing-indicator');
    if (typingIndicator) {
      typingIndicator.remove();
    }
  }

  function open(){ 
    win.classList.remove('hidden'); 
    input.focus(); 
    if (body.children.length===0) seedGreeting(); 
  }
  
  function close(){ 
    win.classList.add('hidden'); 
  }

  toggle.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);

  function addMsg(text, role, suggestions = []) {
    const wrap = document.createElement('div');
    wrap.className = role === 'user' ? 'flex justify-end' : 'flex justify-start';
    
    const bubble = document.createElement('div');
    bubble.className = role === 'user' 
      ? 'max-w-[85%] rounded-xl bg-brand-600 text-white p-3 shadow-md' 
      : 'max-w-[85%] rounded-xl bg-white p-3 shadow-md border border-emerald-100';

    const msgText = document.createElement('p');
    msgText.className = role === 'user' ? 'text-sm text-white' : 'text-sm text-gray-800';
    msgText.textContent = text;
    bubble.appendChild(msgText);

    // Add suggestions if available
    if (suggestions && suggestions.length > 0 && role === 'bot') {
      const suggestionsDiv = document.createElement('div');
      suggestionsDiv.className = 'mt-2 flex flex-wrap gap-2';
      
      suggestions.forEach(suggestion => {
        const suggestionBtn = document.createElement('button');
        suggestionBtn.className = 'text-xs bg-white px-2 py-1 rounded-full text-brand-600 hover:bg-brand-50 border border-brand-200 transition-colors';
        suggestionBtn.textContent = suggestion;
        suggestionBtn.onclick = () => {
          input.value = suggestion;
          input.focus();
        };
        suggestionsDiv.appendChild(suggestionBtn);
      });
      
      bubble.appendChild(suggestionsDiv);
    }

    wrap.appendChild(bubble);
    body.appendChild(wrap);
    body.scrollTop = body.scrollHeight;
  }

  function seedGreeting(){
    const commonQueries = [
      "I have a peanut allergy",
      "Looking for high-protein meals",
      "Recommend diabetic-friendly dishes",
      "What meals are good for heart health?",
      "Show vegetarian options"
    ];
    addMsg("Hi! I'm your Home Tadaka health assistant. I can help you with meal recommendations based on your dietary needs and preferences. What would you like to know?", 'bot', commonQueries);
  }

  async function ask(){
    const text = input.value.trim();
    if (!text) return;
    
    addMsg(text, 'user');
    input.value = '';
    input.setAttribute('disabled', 'disabled');
    send.setAttribute('disabled', 'disabled');
    
    showTypingIndicator();
    
    try {
      console.log('Sending message:', text);
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: text })
      });
      
      console.log('Response status:', res.status);
      const data = await res.json();
      console.log('Response data:', data);
      removeTypingIndicator();
      
      if (data.status === 'success') {
        addMsg(data.message, 'bot', data.suggestions);
      } else {
        console.log('API returned error status:', data.status);
        addMsg("I'm sorry, I'm having trouble understanding. Could you rephrase that?", 'bot');
      }
    } catch (error) {
      console.error('Fetch error:', error);
      removeTypingIndicator();
      addMsg("I apologize, but I'm having technical difficulties. Please try again later.", 'bot');
    }
    
    input.removeAttribute('disabled');
    send.removeAttribute('disabled');
    input.focus();
  }

  if (send) send.addEventListener('click', ask);
  if (input) input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      ask();
    }
  });
})();


