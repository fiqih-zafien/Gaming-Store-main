(function () {
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
  }

  function idr(n) {
    return 'Rp ' + Number(n || 0).toLocaleString('id-ID');
  }

  function productBySlug(slug) {
    return (window.DEMO_DATA.products || []).find(function (p) { return p.slug === slug; }) || window.DEMO_DATA.products[0];
  }

  function filteredProducts(params) {
    var list = window.DEMO_DATA.products.slice();
    var type = (params.get('type') || '').toLowerCase();
    var category = (params.get('category') || '').toLowerCase();
    var q = (params.get('q') || '').toLowerCase();

    if (type) {
      var map = { account: 'account', ingame: 'ingame-item', 'in-game': 'ingame-item', topup: 'topup' };
      var t = map[type] || type;
      list = list.filter(function (p) { return p.type === t; });
    }
    if (category) {
      list = list.filter(function (p) { return p.category === category; });
    }
    if (q) {
      list = list.filter(function (p) {
        return (p.name + ' ' + p.description + ' ' + p.categoryName).toLowerCase().indexOf(q) !== -1;
      });
    }
    return list;
  }

  function categoryBySlug(slug) {
    return (window.DEMO_DATA.categories || []).find(function (c) { return c.slug === slug; }) || null;
  }

  // Image tag for a product card. Uses the image when available; otherwise
  // falls back to a neutral placeholder so cards never look broken.
  function productImg(p) {
    if (!p.image) {
      return '<div class="w-full h-full flex items-center justify-center text-5xl">🎮</div>';
    }
    return '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" class="object-cover w-full h-full" loading="lazy">';
  }

  function cardHtml(p, mobile) {
    var discount = p.discountPrice && p.discountPrice < p.price
      ? Math.round(((p.price - p.discountPrice) / p.price) * 100) : 0;
    var img = productImg(p);
    var badge = p.rating >= 4.5
      ? '<div class="absolute flex items-center gap-1 px-3 py-1 text-xs rounded-full top-2 right-2 bg-black/70"><i class="text-yellow-400 fas fa-star"></i> Top-rate</div>'
      : '';
    var disc = discount
      ? '<div class="absolute flex items-center justify-center rounded-lg bottom-2 right-2 bg-[#8a2be2]/90 px-2 py-1 text-xs font-bold">-' + discount + '%</div>'
      : '';
    var imgWrap = '<div class="relative flex items-center justify-center ' + (mobile ? 'text-4xl h-32' : 'text-5xl h-44') + ' ' + (p.image ? 'bg-black' : 'bg-linear-to-br from-[#2d1b4e] to-purple-900') + '">' + img + badge + disc + '</div>';
    var body = '<div class="' + (mobile ? 'p-3' : 'p-4') + '">' +
      '<div class="mb-1 ' + (mobile ? 'text-[10px]' : 'text-xs') + ' font-semibold text-[#8a2be2] uppercase">' + esc(p.categoryName) + '</div>' +
      '<div class="' + (mobile ? 'h-8 mb-2 text-xs' : 'h-10 mb-3 text-sm') + ' overflow-hidden leading-tight">' + esc(p.name.length > 45 ? p.name.slice(0, 45) + '…' : p.name) + '</div>' +
      '<div class="mb-3 ' + (mobile ? 'text-base' : 'text-xl') + ' font-bold text-yellow-400">' + idr(p.discountPrice || p.price) +
      (discount ? '<span class="block ' + (mobile ? 'text-[10px]' : 'text-xs') + ' text-gray-400 line-through">' + idr(p.price) + '</span>' : '') + '</div>' +
      '<div class="flex items-center gap-2 ' + (mobile ? 'pt-2' : 'pt-3') + ' border-t border-[#8a2be2]/20">' +
      '<div class="flex items-center justify-center ' + (mobile ? 'w-5 h-5 text-[10px]' : 'w-6 h-6 text-xs') + ' rounded-full bg-linear-to-br from-[#8a2be2] to-[#ff1493]"><i class="fas fa-user"></i></div>' +
      '<div class="flex items-center flex-1 gap-1 ' + (mobile ? 'text-[11px]' : 'text-xs') + '">' +
      '<span class="text-gray-300 truncate">' + esc(p.seller) + '</span>' +
      '<span class="text-yellow-400"><i class="fas fa-star"></i> ' + Number(p.sellerRating).toFixed(1) + '</span>' +
      '</div></div></div>';
    return '<a href="/pages/product/index.html?slug=' + encodeURIComponent(p.slug) + '" class="' +
      (mobile ? 'bg-[#2d1b4e]/90 rounded-xl' : 'bg-[#2d1b4e]/90 rounded-2xl') +
      ' overflow-hidden border border-[#8a2be2]/20 hover:-translate-y-1 hover:border-[#8a2be2] transition-all cursor-pointer" data-price="' +
      (p.discountPrice || p.price) + '" data-created="' + Date.parse(p.createdAt) + '" data-popularity="' + (p.popularity || 0) + '">' +
      imgWrap + body + '</a>';
  }

  function renderProducts() {
    var _pg = document.getElementById('productsGridDesktop'); if (_pg && _pg.dataset.rendered === '1') return; if (_pg) _pg.dataset.rendered = '1';
    var params = new URLSearchParams(window.location.search);
    var list = filteredProducts(params);

    var title = 'All Products';
    var desc = 'Find the best products here!';
    var category = params.get('category');
    var q = params.get('q');
    var type = (params.get('type') || '').toLowerCase();
    var cat = category ? categoryBySlug(category) : null;

    if (cat) {
      title = cat.name;
      desc = 'Find the best ' + cat.name.toLowerCase() + ' here!';
    } else if (type === 'account') {
      title = 'Game Accounts';
      desc = 'Find the best game accounts here!';
    } else if (type === 'ingame') {
      title = 'In-Game Items';
      desc = 'Find the best in-game items here!';
    } else if (type === 'topup') {
      title = 'Top Up';
      desc = 'Find the best top-ups here!';
    }
    if (q) {
      title = 'Search: ' + q;
      desc = 'Results for "' + q + '"';
    }

    var h = document.getElementById('heroTitle');
    if (h) {
      h.textContent = title;
      setTimeout(function () {
        h.classList.remove('opacity-0', 'translate-y-4');
        h.classList.add('transition', 'duration-700', 'ease-out');
      }, 300);
    }
    var hd = document.getElementById('heroDesc');
    if (hd) hd.textContent = desc;
    var st = document.getElementById('sectionTitle');
    if (st) st.textContent = title + ' for Sale';

    var count = document.getElementById('resultsCount');
    if (count) count.textContent = list.length;
    var empty = document.getElementById('noResults');
    if (empty) empty.style.display = list.length ? 'none' : '';

    var desktop = document.getElementById('productsGridDesktop');
    var mobile = document.getElementById('productsGridMobile');
    if (desktop) desktop.innerHTML = list.map(function (p) { return cardHtml(p, false); }).join('');
    if (mobile) mobile.innerHTML = list.map(function (p) { return cardHtml(p, true); }).join('');

    // desktop/mobile modal filter + sort
    var sync = function () {
      var online = document.getElementById('modalOnline');
      var premium = document.getElementById('modalPremium');
      var chkOnline = document.getElementById('chkOnline');
      var chkPremium = document.getElementById('chkPremium');
      if (chkOnline && online) {
        online.checked = chkOnline.checked;
        chkOnline.addEventListener('change', function () { online.checked = chkOnline.checked; });
        online.addEventListener('change', function () { chkOnline.checked = online.checked; });
      }
      if (chkPremium && premium) {
        premium.checked = chkPremium.checked;
        chkPremium.addEventListener('change', function () { premium.checked = chkPremium.checked; });
        premium.addEventListener('change', function () { chkPremium.checked = premium.checked; });
      }
      var sortSelect = document.getElementById('sortPrice');
      if (sortSelect) {
        sortSelect.addEventListener('change', function () { sortCards(sortSelect.value === 'low' ? 'price-low' : (sortSelect.value === 'high' ? 'price-high' : 'newest')); });
      }
      var orderSelect = document.getElementById('sortOrder');
      if (orderSelect) {
        orderSelect.addEventListener('change', function () { sortCards(orderSelect.value === 'oldest' ? 'oldest' : (orderSelect.value === 'popular' ? 'popular' : 'newest')); });
      }
    };

    function sortCards(sortBy) {
      var grids = [document.getElementById('productsGridDesktop'), document.getElementById('productsGridMobile')].filter(Boolean);
      grids.forEach(function (grid) {
        var items = Array.from(grid.querySelectorAll('a[data-price]'));
        items.sort(function (a, b) {
          if (sortBy === 'price-low') return parseFloat(a.dataset.price) - parseFloat(b.dataset.price);
          if (sortBy === 'price-high') return parseFloat(b.dataset.price) - parseFloat(a.dataset.price);
          if (sortBy === 'popular') return parseFloat(b.dataset.popularity) - parseFloat(a.dataset.popularity);
          if (sortBy === 'oldest') return parseFloat(a.dataset.created) - parseFloat(b.dataset.created);
          return parseFloat(b.dataset.created) - parseFloat(a.dataset.created);
        });
        items.forEach(function (item) { grid.appendChild(item); });
      });
    }
    sync();
    window.demoSortProducts = sortCards;
  }

  // Replace a broken category icon with a neutral gradient tile so it never looks empty.
  window.demoCategoryFallback = function (img) {
    if (!img) return;
    var box = img.parentNode;
    if (!box) return;
    var d = document.createElement('div');
    d.className = 'w-full h-full bg-linear-to-br from-[#2d1b4e] to-purple-900 flex items-center justify-center text-2xl';
    d.textContent = '🎮';
    box.replaceChild(d, img);
  };

  function categoryCard(cat, href) {
    return '<a href="' + href + '" class="relative block overflow-hidden rounded-xl group aspect-square border-2 border-[#8a2be2]/20 hover:border-[#8a2be2] transition-all">' +
      (cat.icon
        ? '<img src="' + esc(cat.icon) + '" alt="' + esc(cat.name) + '" class="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105" onerror="window.demoCategoryFallback(this)">'
        : '<div class="w-full h-full bg-linear-to-br from-[#2d1b4e] to-purple-900 flex items-center justify-center text-6xl">🎮</div>') +
      '<div class="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent"></div>' +
      '<div class="absolute bottom-3 left-3 right-3">' +
      '<span class="text-sm font-semibold text-white sm:text-base">' + esc(cat.name) + '</span>' +
      '<span class="block text-xs text-gray-300">' + cat.items + ' items</span></div></a>';
  }

  function renderCategories() {
    var cats = window.DEMO_DATA.categories || [];
    var trending = document.getElementById('trendingGrid');
    if (trending) trending.innerHTML = cats.slice(0, 6).map(function (c) { return categoryCard(c, '/pages/products/index.html?category=' + encodeURIComponent(c.slug)); }).join('');

    var browseDesktop = document.getElementById('browseGridDesktop');
    var browseMobile = document.getElementById('browseGridMobile');
    var html = cats.map(function (c) { return categoryCard(c, '/pages/products/index.html?category=' + encodeURIComponent(c.slug)); }).join('');
    if (browseDesktop) browseDesktop.innerHTML = html;
    if (browseMobile) browseMobile.innerHTML = html;
  }

  function renderDetail() {
    var _dg = document.getElementById('productTitle');
    if (_dg && _dg.dataset.rendered === '1') return;
    var params = new URLSearchParams(window.location.search);
    var slug = params.get('slug') || 'akun-mobile-legends-mythic-200-hero';
    var p = productBySlug(slug);
    if (_dg) _dg.dataset.rendered = '1';

    function setText(id, text) {
      var el = document.getElementById(id);
      if (el) el.textContent = text;
    }

    var img = document.getElementById('productImage');
    if (img) {
      if (p.image) {
        img.src = p.image;
        img.style.display = '';
        img.alt = p.name;
      } else {
        img.style.display = 'none';
      }
    }

    setText('productTitle', p.name);
    setText('productCategory', p.categoryName);
    setText('productPrice', idr(p.discountPrice || p.price));
    setText('productPriceCopy', idr(p.discountPrice || p.price));
    setText('desktopPriceMirror', idr(p.discountPrice || p.price));
    setText('productOldPrice', p.discountPrice ? idr(p.price) : '');
    setText('productDiscount', p.discountPrice ? '-' + Math.round(((p.price - p.discountPrice) / p.price) * 100) + '%' : '');
    setText('productStock', 'In Stock: ' + p.stock + ' items');
    setText('productDescription', p.description);
    setText('sellerName', p.seller);
    setText('sellerRating', Number(p.sellerRating).toFixed(1));
    setText('sellerStatus', p.sellerOnline ? 'Online' : 'Offline');
    setText('desktopTotalPrice', idr(p.discountPrice || p.price));
    setText('mobileTotalPrice', idr(p.discountPrice || p.price));
    setText('stockCount', p.stock + ' Available');
    setText('deliveryTime', p.type === 'topup' ? 'Instant' : 'Instant - 5 mins');
    setText('deliveryMethod', p.type === 'topup' ? 'Auto Process' : 'Email / Chat');
    setText('sellerMemberSince', 'Jan 2026');
    setText('sellerTotalSales', '120+');
    setText('sellerTotalProducts', '12');
    setText('productTypeLabel', p.type === 'account' ? 'Game Account' : (p.type === 'topup' ? 'Top Up' : 'In-Game Item'));

    // specs
    var specWrap = document.getElementById('specGrid');
    if (specWrap) {
      specWrap.innerHTML = (p.specs || []).map(function (s) {
        var green = (s.label === 'Email Status' || s.label === 'Delivery Time') ? ' text-green-400' : '';
        return '<div class="p-3 lg:p-4 rounded-lg bg-white/5"><div class="mb-1 text-xs text-gray-400">' + esc(s.label) + '</div><div class="font-semibold' + green + '">' + esc(s.value) + '</div></div>';
      }).join('');
    }

    // reviews
    var reviews = window.DEMO_DATA.reviews || [];
    var visible = reviews.slice(0, 3);
    var hidden = reviews.slice(3);
    var revWrap = document.getElementById('reviewsContainer');
    if (revWrap) {
      var reviewHtml = function (r) {
        var stars = '';
        for (var i = 1; i <= 5; i++) stars += '<i class="' + (i <= r.rating ? 'text-xs fas fa-star' : 'text-xs far fa-star') + '"></i>';
        return '<div class="p-4 rounded-lg bg-white/5"><div class="flex items-start gap-3">' +
          '<div class="flex items-center justify-center shrink-0 w-10 h-10 text-white rounded-full bg-linear-to-br from-[#8a2be2] to-[#ff1493]"><i class="fas fa-user"></i></div>' +
          '<div class="flex-1"><div class="flex items-center gap-2 mb-1"><span class="font-semibold">' + esc(r.name) + '</span>' +
          '<div class="flex gap-1 text-yellow-400">' + stars + '</div>' +
          '<span class="text-xs text-gray-400">' + esc(r.time) + '</span></div>' +
          '<p class="text-sm text-gray-300">' + esc(r.text) + '</p></div></div></div>';
      };
      revWrap.innerHTML = visible.map(reviewHtml).join('') +
        '<div id="hiddenReviews" class="hidden space-y-4">' + hidden.map(reviewHtml).join('') + '</div>';
    }
    var moreBtn = document.getElementById('showMoreBtn');
    if (moreBtn && hidden.length) {
      moreBtn.style.display = '';
      moreBtn.onclick = function () {
        var hr = document.getElementById('hiddenReviews');
        if (!hr) return;
        var showing = !hr.classList.contains('hidden');
        hr.classList.toggle('hidden', showing);
        moreBtn.textContent = showing ? 'Show More Reviews' : 'Show Less Reviews';
      };
    }

    // related products
    var related = (window.DEMO_DATA.products || []).filter(function (x) { return x.category === p.category && x.slug !== p.slug; }).slice(0, 4);
    var relWrap = document.getElementById('relatedGrid');
    if (relWrap) {
      relWrap.innerHTML = related.map(function (r) {
        return '<a href="/pages/product/index.html?slug=' + encodeURIComponent(r.slug) + '" class="overflow-hidden transition border cursor-pointer rounded-xl bg-[#2d1b4e]/90 border-[#8a2be2]/20 hover:border-[#8a2be2] hover:-translate-y-1">' +
          '<div class="relative h-48 ' + (r.image ? 'bg-black' : 'bg-linear-to-br from-purple-900 to-purple-700') + '">' +
          (r.image ? '<img src="' + esc(r.image) + '" alt="' + esc(r.name) + '" class="object-cover w-full h-full">' : '<div class="flex items-center justify-center w-full h-full text-6xl">🎮</div>') +
          (r.rating >= 4.5 ? '<div class="absolute px-2 py-1 text-xs font-bold rounded top-2 right-2 bg-linear-to-r from-[#8a2be2] to-[#ff1493]">TOP</div>' : '') +
          '</div><div class="p-4"><div class="mb-2 text-xs text-[#8a2be2] font-semibold">' + esc(r.categoryName) + '</div>' +
          '<h3 class="mb-2 text-sm font-medium leading-tight line-clamp-2">' + esc(r.name) + '</h3>' +
          '<div class="mb-2 text-lg font-bold text-yellow-400">' + idr(r.discountPrice || r.price) + '</div>' +
          '<div class="flex items-center justify-between text-xs text-gray-400"><span class="flex items-center gap-1"><i class="text-yellow-400 fas fa-star"></i> ' +
          Number(r.rating).toFixed(1) + '</span><span>' + esc(r.seller) + '</span></div></div></a>';
      }).join('');
    }

    // quantity
    window.__productPrice = p.discountPrice || p.price;
    window.__productStock = p.stock;
    window.__quantity = 1;
    window.demoUpdateQuantity = function () {
      var total = window.__productPrice * window.__quantity;
      setText('quantity', String(window.__quantity));
      setText('desktopTotalPrice', idr(total));
      setText('mobileTotalPrice', idr(total));
      var mq = document.getElementById('mobileQuantity');
      if (mq) mq.value = window.__quantity;
    };
    window.demoIncrease = function () {
      if (window.__quantity < window.__productStock) {
        window.__quantity++;
        window.demoUpdateQuantity();
      } else {
        if (window.demoToast) window.demoToast('Maximum stock is ' + window.__productStock + ' items');
      }
    };
    window.demoDecrease = function () {
      if (window.__quantity > 1) { window.__quantity--; window.demoUpdateQuantity(); }
    };
  }

  window.DemoRender = {
    initProducts: renderProducts,
    initCategories: renderCategories,
    initDetail: renderDetail,
    idr: idr,
    esc: esc
  };
})();
