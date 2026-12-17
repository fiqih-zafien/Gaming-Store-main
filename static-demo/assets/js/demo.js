(function () {
  function toast(msg) {
    var el = document.getElementById('demo-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'demo-toast';
      el.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(20px);background:#2d1b4e;color:#fff;padding:14px 18px;border:1px solid rgba(138,43,226,.5);border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.35);z-index:99999;max-width:min(92vw,560px);font:500 14px/1.4 Jost, sans-serif;opacity:0;transition:all .25s ease;pointer-events:none;text-align:center';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.opacity = '1';
    el.style.transform = 'translateX(-50%) translateY(0)';
    clearTimeout(window.__demoToastT);
    window.__demoToastT = setTimeout(function(){ el.style.opacity='0'; el.style.transform='translateX(-50%) translateY(20px)'; }, 2600);
  }
  window.demoToast = toast;

  document.addEventListener('DOMContentLoaded', function () {
    // Mobile menu
    var toggle = document.getElementById('mobile-menu-toggle');
    var menu = document.getElementById('mobile-menu');
    if (toggle && menu) {
      toggle.addEventListener('click', function (e) { e.preventDefault(); menu.classList.toggle('hidden'); });
    }

    // Active navbar indicator (based on ?type=)
    var activeType = new URLSearchParams(window.location.search).get('type');
    document.querySelectorAll('a[href*="/pages/products/index.html?type="]').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      var m = href.match(/[?&]type=([^&]+)/);
      var t = m ? decodeURIComponent(m[1]) : '';
      var isActive = !!(activeType && t && t.toLowerCase() === activeType.toLowerCase());
      if (isActive) {
        a.style.color = '#fdba74';
        a.style.fontWeight = '600';
        a.style.borderBottomColor = '#fdba74';
        a.style.backgroundColor = 'rgba(168, 85, 247, 0.12)';
        a.setAttribute('aria-current', 'page');
        // add a small active dot if not already present
        if (!a.querySelector('.nav-active-dot')) {
          var dot = document.createElement('span');
          dot.className = 'nav-active-dot';
          dot.style.cssText = 'display:inline-block;width:6px;height:6px;border-radius:9999px;background:#fdba74;margin-left:8px;vertical-align:middle;box-shadow:0 0 0 3px rgba(253,186,116,0.18);';
          a.appendChild(dot);
        }
      }
    });

    // Demo forms (login/register/search that needs no backend) 
    document.querySelectorAll('form[data-demo="auth"]').forEach(function(form){
      form.addEventListener('submit', function(e){
        e.preventDefault();
        toast('Demo statis: autentikasi tidak terhubung ke backend. Gunakan halaman ini sebagai preview UI.');
      });
    });

    // Search forms: keep working if action points to search.html
    document.querySelectorAll('form[data-demo="search"]').forEach(function(form){
      // allow normal GET navigation
    });

    // Demo action buttons/links
    document.querySelectorAll('[data-demo-action]').forEach(function(el){
      el.addEventListener('click', function(e){
        var msg = el.getAttribute('data-demo-action') || 'Fitur ini dinonaktifkan pada demo statis.';
        e.preventDefault();
        toast(msg);
      });
    });

    // Load product pages by query mode (static data)
    const params = new URLSearchParams(window.location.search);
    const wantsProducts = params.has('type') || params.has('category') || params.has('q');
    const wantsDetail = params.has('slug');
    if (wantsProducts && window.DemoRender) window.DemoRender.initProducts();
    if (wantsDetail && window.DemoRender) window.DemoRender.initDetail();

    // Simple query param helper (only for pages without the product renderer)
    var params2 = new URLSearchParams(window.location.search);
    var q = params2.get('q');
    if (q) {
      document.querySelectorAll('input[name="q"]').forEach(function(i){ if(!i.value) i.value = q; });
      if (!document.getElementById('productsGridDesktop')) {
        var out = document.getElementById('searchQueryText');
        if (out) out.textContent = q;
        var cards = document.querySelectorAll('[data-search-text]');
        var visible = 0;
        cards.forEach(function(card){
          var text = (card.getAttribute('data-search-text') || '').toLowerCase();
          var match = text.indexOf(q.toLowerCase()) !== -1;
          card.style.display = match ? '' : 'none';
          if (match) visible++;
        });
        var count = document.getElementById('resultsCount');
        if (count) count.textContent = visible;
        var empty = document.getElementById('noResults');
        if (empty) empty.style.display = visible ? 'none' : '';
      }
    }
  });
})();
