/* ============================================================
   MONTE SEU PROJETO — opções do briefing
   ============================================================
   Reconstruído em 29/10/2026: o "Monte seu projeto" deixou de
   calcular e mostrar preço (planos e valores de referência saíram
   do site inteiro, pedido dela). Virou um briefing guiado — a
   pessoa escolhe quem é, o que precisa e a frequência, e no final
   isso vira uma mensagem pronta pro WhatsApp, onde os valores são
   consultados direto na conversa.

   Pra trocar o texto de uma opção ou acrescentar/remover um
   serviço, mexa só aqui — não precisa tocar no index.html. */
window.PROJETO_CONFIG = {

  /* ETAPA 1 — Quem é você? */
  quemEVoce: [
    { id: 'time',   label: 'Time' },
    { id: 'atleta', label: 'Atleta' },
    { id: 'outro',  label: 'Outro' }
  ],

  /* ETAPA 2 — O que você precisa? (seleção múltipla)
     Reagrupado em 23/12/2026 (pedido dela: "resumir", igual as 3
     categorias de Serviços) — mesmos itens de sempre, só organizados
     em 3 grupos (Design esportivo / Conteúdo & cobertura / Criação de
     sites) com um rótulo por grupo. O rótulo do grupo é só organizativo,
     não é clicável — quem marca é sempre o item de dentro, igual antes.
     "Outro" fica à parte, sem grupo (grupo:null = sem rótulo em cima). */
  servicos: [
    {
      grupo: 'Design esportivo',
      itens: [
        { id: 'design-instagram',          label: 'Design para Instagram' },
        { id: 'criacao-escudo',            label: 'Criação de Escudo' },
        { id: 'design-patrocinadores',     label: 'Design para Patrocinadores' }
      ]
    },
    {
      grupo: 'Conteúdo & cobertura',
      itens: [
        { id: 'cobertura-partidas',        label: 'Cobertura de Partidas' },
        { id: 'reels-melhores-momentos',   label: 'Reels e Melhores Momentos' }
      ]
    },
    {
      grupo: 'Criação de sites',
      itens: [
        { id: 'loja-virtual',              label: 'Loja Virtual' },
        { id: 'landing-page',              label: 'Landing Page' },
        { id: 'blog',                      label: 'Blog' }
      ]
    },
    {
      grupo: null,
      itens: [
        { id: 'outro-servico',             label: 'Outro' }
      ]
    }
  ],

  /* ETAPA 3 — Como é sua demanda? */
  frequencia: [
    { id: 'pontual', label: 'Projeto pontual' },
    { id: 'mensal',  label: 'Mensal' },
    { id: 'nao-sei', label: 'Ainda não sei' }
  ]
};
