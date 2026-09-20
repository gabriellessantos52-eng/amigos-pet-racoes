// =========================================================
// AMIGOS PET RAÇÕES — Interações (versão integrada)
//
// 1. Link único do WhatsApp (com mensagem padrão)
// 2. Menu responsivo
// 3. Cabeçalho compacto ao rolar
// 4. Botão flutuante some perto do rodapé
// 5. Link ativo conforme a seção visível
// 6. Aviso de loja aberta / fechada
// ---------- 7. Ano do rodapé ----------
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  // ---------- 8. Voltar ao topo ----------
  // #topo é o header sticky, então a âncora não funciona: rolamos direto para 0.
  document.querySelectorAll('a[href="#topo"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
// =========================================================

document.addEventListener('DOMContentLoaded', function () {

  // ---------- 1. WhatsApp ----------
  // O número fica em um lugar só; todos os links com [data-whats]
  // recebem a mesma URL, evitando duplicar o dado pelo código.
  var NUMERO_WHATSAPP = '5514999059368';
  var MENSAGEM_PADRAO = 'Olá! Vim pelo site e gostaria de mais informações.';

  var linkWhatsApp = 'https://wa.me/' + NUMERO_WHATSAPP +
    '?text=' + encodeURIComponent(MENSAGEM_PADRAO);

  document.querySelectorAll('[data-whats]').forEach(function (el) {
    el.setAttribute('href', linkWhatsApp);
  });

  var btnHeader = document.getElementById('btnWhatsHeader');
  if (btnHeader) {
    btnHeader.addEventListener('click', function () {
      window.open(linkWhatsApp, '_blank', 'noopener');
    });
  }

  // ---------- 2. Menu responsivo ----------
  var botaoMenu = document.getElementById('menuBotao');
  var menu = document.getElementById('menu');

  function fecharMenu() {
    if (!menu || !botaoMenu) return;
    menu.classList.remove('aberto');
    botaoMenu.setAttribute('aria-expanded', 'false');
  }

  if (botaoMenu && menu) {
    botaoMenu.addEventListener('click', function () {
      var aberto = menu.classList.toggle('aberto');
      botaoMenu.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', fecharMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') fecharMenu();
    });

    // A partir de 768px o menu volta a ser horizontal e não pode ficar "aberto"
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 768) fecharMenu();
    });
  }

  // ---------- 3. Cabeçalho compacto ao rolar ----------
  var header = document.getElementById('topo');

  window.addEventListener('scroll', function () {
    if (header) {
      header.classList.toggle('header--compacto', window.scrollY > 40);
    }
  }, { passive: true });

  // ---------- 4. Botão flutuante perto do rodapé ----------
  // Evita que o botão fique sobreposto ao rodapé no fim da página.
  var fab = document.getElementById('fabWhats');
  var footer = document.getElementById('contato');

  if (fab && footer && 'IntersectionObserver' in window) {
    fab.style.transition = 'opacity 0.2s ease, transform 0.2s ease, background 0.2s ease';

    var observadorRodape = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        fab.style.opacity = entrada.isIntersecting ? '0' : '1';
        fab.style.pointerEvents = entrada.isIntersecting ? 'none' : 'auto';
      });
    }, { threshold: 0.1 });

    observadorRodape.observe(footer);
  }

  // ---------- 5. Link ativo ----------
  var links = Array.prototype.slice.call(document.querySelectorAll('.menu__lista a'));
  var secoes = links
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && secoes.length) {
    var observadorSecoes = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        links.forEach(function (link) {
          link.classList.toggle('ativo', link.getAttribute('href') === '#' + entrada.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    secoes.forEach(function (secao) { observadorSecoes.observe(secao); });
  }

  // ---------- 6. Loja aberta ou fechada ----------
  // Horário informado pela loja: segunda a sábado, das 09:00 às 19:00.
  var status = document.getElementById('statusLoja');

  if (status) {
    var agora = new Date();
    var dia = agora.getDay();               // 0 = domingo
    var hora = agora.getHours() + agora.getMinutes() / 60;
    var aberto = dia >= 1 && dia <= 6 && hora >= 9 && hora < 19;

    status.textContent = aberto
      ? 'Aberto agora — fechamos às 19:00'
      : 'Fechado agora — abrimos de segunda a sábado, às 09:00';
    status.classList.add(aberto ? 'status--aberto' : 'status--fechado');
  }

  // ---------- 7. Ano do rodapé ----------
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

});
