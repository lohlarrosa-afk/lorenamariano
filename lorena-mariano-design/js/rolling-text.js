/* Rolling Text Hover (pedido dela, 23/12/2026 — evolução das animações do
   site, referência larablazquez.com): componente reutilizável pros botões
   e links principais (Menu, Orçamento, Fechar, Continuar, Cases etc).
   Marque o texto de um botão/link com <span class="rt">Texto</span> — este
   script troca o conteúdo por duas cópias de cada caractere, uma em cima
   da outra dentro de uma máscara (overflow:hidden); no hover/focus (ver
   CSS) as duas sobem juntas, criando a troca "rolando". Mantém o texto
   original pra leitor de tela (.visually-hidden) e esconde as cópias
   decorativas (aria-hidden) — tudo calculado uma vez só, no carregamento,
   sem depender de nenhuma outra biblioteca. */
(function(){
  'use strict';

  var STAGGER = 0.018;

  function splitOne(el){
    var text = el.textContent;
    if (!text) return;

    var visual = document.createElement('span');
    visual.className = 'rt-visual';
    visual.setAttribute('aria-hidden', 'true');

    for (var i = 0; i < text.length; i++){
      var ch = text.charAt(i) === ' ' ? ' ' : text.charAt(i);
      var delay = (i * STAGGER).toFixed(3) + 's';

      var mask = document.createElement('span');
      mask.className = 'rt-mask';

      var l1 = document.createElement('span');
      l1.className = 'rt-line rt-line-1';
      l1.style.transitionDelay = delay;
      l1.textContent = ch;

      var l2 = document.createElement('span');
      l2.className = 'rt-line rt-line-2';
      l2.style.transitionDelay = delay;
      l2.textContent = ch;

      mask.appendChild(l1);
      mask.appendChild(l2);
      visual.appendChild(mask);
    }

    var srText = document.createElement('span');
    srText.className = 'visually-hidden';
    srText.textContent = text;

    el.textContent = '';
    el.appendChild(visual);
    el.appendChild(srText);
  }

  var targets = document.querySelectorAll('.rt');
  for (var i = 0; i < targets.length; i++) splitOne(targets[i]);
})();
