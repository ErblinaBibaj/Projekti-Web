/* ===== 1. MENUJA NË CELULAR ===== */

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', function () {
  navLinks.classList.toggle('open');
  menuToggle.textContent = navLinks.classList.contains('open') ? '×' : '☰';
});

// Mbyll menunë kur klikohet një lidhje
navLinks.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    navLinks.classList.remove('open');
    menuToggle.textContent = '☰';
  });
});


/* ===== 2. LIDHJA AKTIVE NË MENU ===== */

const links = navLinks.querySelectorAll('a');

// a) Thekson faqen ku ndodhesh (p.sh. "Home" në home.html)
let currentPage = location.pathname.split('/').pop();
if (currentPage === '' || currentPage === 'index.html') {
  currentPage = 'home.html';
}

links.forEach(function (link) {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

// b) Nëse një lidhje shkon te një seksion i kësaj faqeje (p.sh. href="#torta"),
//    thekson seksionin ku ndodhesh gjatë scroll-it.
const sectionLinks = Array.from(links).filter(function (link) {
  return link.getAttribute('href').startsWith('#');
});

function updateActiveSection() {
  if (sectionLinks.length === 0) return;

  let current = null;
  sectionLinks.forEach(function (link) {
    const section = document.querySelector(link.getAttribute('href'));
    if (section && window.scrollY >= section.offsetTop - 120) {
      current = link;
    }
  });

  sectionLinks.forEach(function (link) {
    link.classList.toggle('active', link === current);
  });
}


/* ===== 3. HIJE TE HEADER-I ===== */

const header = document.getElementById('siteHeader');

window.addEventListener('scroll', function () {
  header.classList.toggle('scrolled', window.scrollY > 10);
  updateActiveSection();
});


/* ===== 4. NJOFTIMI I VOGËL ===== */

const toast = document.getElementById('toast');
let toastTimer;

function showToast(text) {
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove('show');
  }, 2200);
}
/* ===== SLIDER I IKONAVE ===== */

const track = document.getElementById('track');
let busy = false;

function next() {
  if (busy) return;
  busy = true;
  const w = track.firstElementChild.offsetWidth;

  // Lëviz majtas me një ikonë
  track.style.transition = 'transform 0.4s';
  track.style.transform = 'translateX(-' + w + 'px)';

  // Pastaj ikonën e parë e çon në fund
  setTimeout(function () {
    track.style.transition = 'none';
    track.appendChild(track.firstElementChild);
    track.style.transform = 'translateX(0)';
    busy = false;
  }, 400);
}

function prev() {
  if (busy) return;
  busy = true;
  const w = track.firstElementChild.offsetWidth;

  // Ikonën e fundit e sjell në fillim
  track.style.transition = 'none';
  track.prepend(track.lastElementChild);
  track.style.transform = 'translateX(-' + w + 'px)';
  track.offsetWidth; // e detyron shfletuesin ta zbatojë menjëherë

  // Pastaj lëviz djathtas
  track.style.transition = 'transform 0.4s';
  track.style.transform = 'translateX(0)';
  setTimeout(function () { busy = false; }, 400);
}

document.getElementById('next').onclick = next;
document.getElementById('prev').onclick = prev;

/* ===== 5. SHPORTA ===== */

const cartBtn = document.getElementById('cartBtn');
const cartPanel = document.getElementById('cartPanel');
const cartClose = document.getElementById('cartClose');
const overlay = document.getElementById('overlay');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const cartOrder = document.getElementById('cartOrder');

// Merr shportën e ruajtur (nëse ka)
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem('bardhasCart')) || [];
} catch (e) {
  cart = [];
}

function saveCart() {
  try {
    localStorage.setItem('bardhasCart', JSON.stringify(cart));
  } catch (e) {
    // Nëse shfletuesi nuk lejon ruajtjen, shporta mbetet vetëm për këtë vizitë
  }
}

function euro(amount) {
  return amount.toFixed(2) + ' €';
}

function renderCart() {
  let count = 0;
  let total = 0;

  cart.forEach(function (item) {
    count += item.qty;
    total += item.qty * item.price;
  });

  cartCount.textContent = count;
  cartTotal.textContent = euro(total);

  if (cart.length === 0) {
    cartItems.innerHTML = '<li class="empty">Shporta është bosh</li>';
    return;
  }

  cartItems.innerHTML = '';
  cart.forEach(function (item, index) {
    const li = document.createElement('li');
    li.innerHTML =
      '<div>' +
        '<div class="item-name"></div>' +
        '<div class="item-price">' + euro(item.price) + ' × ' + item.qty + '</div>' +
      '</div>' +
      '<div class="qty">' +
        '<button data-action="minus" data-index="' + index + '" aria-label="Pakëso">−</button>' +
        '<span>' + item.qty + '</span>' +
        '<button data-action="plus" data-index="' + index + '" aria-label="Shto">+</button>' +
      '</div>';
    li.querySelector('.item-name').textContent = item.name;
    cartItems.appendChild(li);
  });
}

function addToCart(name, price) {
  const existing = cart.find(function (item) {
    return item.name === name;
  });

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name: name, price: price, qty: 1 });
  }

  saveCart();
  renderCart();

  // Animacion i vogël te butoni i shportës
  cartBtn.classList.remove('bump');
  void cartBtn.offsetWidth;
  cartBtn.classList.add('bump');

  showToast(name + ' u shtua në shportë');
}

// Butonat "+" te produktet
document.querySelectorAll('.add-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    addToCart(btn.dataset.name, parseFloat(btn.dataset.price));
  });
});

// Butonat − dhe + brenda shportës
cartItems.addEventListener('click', function (e) {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;

  const index = Number(btn.dataset.index);

  if (btn.dataset.action === 'plus') {
    cart[index].qty++;
  } else {
    cart[index].qty--;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
  }

  saveCart();
  renderCart();
});

// Hap / mbyll shportën
function openCart() {
  cartPanel.classList.add('open');
  overlay.classList.add('show');
}

function closeCart() {
  cartPanel.classList.remove('open');
  overlay.classList.remove('show');
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeCart();
});

// "Vazhdo me porosinë": shkruan produktet te forma dhe shkon aty
cartOrder.addEventListener('click', function () {
  if (cart.length === 0) {
    showToast('Shporta është bosh');
    return;
  }

  const list = cart.map(function (item) {
    return item.qty + ' × ' + item.name;
  }).join(', ');

  document.querySelector('#form textarea').value = 'Porosia: ' + list;
  closeCart();
  document.getElementById('kontakt').scrollIntoView({ behavior: 'smooth' });
});

renderCart();


/* ===== 6. FORMA E KONTAKTIT ===== */

const form = document.getElementById('form');
const formMsg = document.getElementById('formMsg');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  let ok = true;
  form.querySelectorAll('[required]').forEach(function (field) {
    if (field.value.trim() === '') {
      field.classList.add('error');
      ok = false;
    } else {
      field.classList.remove('error');
    }
  });

  if (!ok) {
    formMsg.textContent = 'Ju lutem plotësoni emrin, telefonin dhe datën.';
    return;
  }

  // Këtu lidhet forma me email ose WhatsApp.
  formMsg.textContent = 'Faleminderit! Do t\'ju kontaktojmë së shpejti.';
  form.reset();

  // Pas dërgimit, shporta zbrazet
  cart = [];
  saveCart();
  renderCart();
});