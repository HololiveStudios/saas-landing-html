const WHATSAPP = '5586999999999'; // Trocar pelo número real

const products = [
  {
    id: 'imperiocorte',
    name: 'Império Corte',
    niche: 'Barbearias & Salões',
    icon: '💈',
    badge: 'A partir de R$149/mês',
    tagline: 'Sistema de agendamento completo para barbearias e salões.',
    description: 'Seus clientes agendam pelo celular, você gerencia pelo painel. Sem perder horário, sem confirmar pelo WhatsApp na mão.',
    setup: 'R$500',
    monthly: 'R$149/mês',
    includes: ['Setup completo em até 72h', 'Painel admin + link de agendamento', 'Até 5 profissionais', 'Suporte via WhatsApp', 'Hospedagem inclusa'],
    features: ['Link de agendamento personalizado', 'Painel admin com agenda do dia/semana/mês', 'Cadastro de serviços com preço e duração', 'Relatórios de faturamento', 'Lembrete automático por WhatsApp'],
    screens: ['Login', 'Dashboard', 'Agendamentos', 'Serviços', 'Relatórios'],
    faq: [
      { q: 'Preciso instalar alguma coisa?', a: 'Não. Roda no navegador, no celular e no computador.' },
      { q: 'Quanto tempo leva para ficar pronto?', a: 'Até 72 horas após o pagamento, já com seu logo e link.' }
    ],
    waMsg: 'Olá! Quero saber mais sobre o Império Corte para minha barbearia.'
  },
  {
    id: 'bot',
    name: 'Bot WhatsApp IA',
    niche: 'Automação & Vendas',
    icon: '🤖',
    badge: 'Setup R$3.500 + R$497/mês',
    tagline: 'Atendimento automatizado com inteligência artificial no WhatsApp.',
    description: 'Seu bot responde clientes 24h, qualifica leads e só te chama quando precisa. Com IA real, não menu robótico.',
    setup: 'R$3.500',
    monthly: 'R$497/mês',
    includes: ['Setup e treinamento com dados do negócio', 'Dashboard com métricas em tempo real', 'Até 3.000 mensagens/mês com IA', 'Ajustes mensais no fluxo', 'Suporte prioritário'],
    features: ['Atendimento 24h com linguagem natural (Gemini)', 'Qualificação automática de leads', 'Dashboard de conversas e histórico', 'Guardrails de segurança (não inventa preços)', 'Integração com catálogo e FAQ'],
    screens: ['Conexão QR', 'Chat ao vivo', 'Dashboard', 'Leads', 'Configurações'],
    faq: [
      { q: 'Preciso da API oficial do WhatsApp?', a: 'Não. Conexão direta sem custo extra por mensagem.' },
      { q: 'Consigo pausar o bot?', a: 'Sim, pelo painel a qualquer momento.' }
    ],
    waMsg: 'Olá! Quero saber mais sobre o Bot WhatsApp com IA.'
  },
  {
    id: 'cris-dashboard',
    name: 'Gestão de Salão',
    niche: 'Salões & Estética',
    icon: '💅',
    badge: 'A partir de R$179/mês',
    tagline: 'Sistema completo para salões de beleza e estética.',
    description: 'Portais separados para cliente, recepcionista, profissional e admin. Cada um vê só o que precisa.',
    setup: 'R$800',
    monthly: 'R$179/mês',
    includes: ['4 portais (cliente, recepção, profissional, admin)', 'Até 10 profissionais', 'Relatórios financeiros e comissões', 'Hospedagem inclusa', 'Suporte via WhatsApp'],
    features: ['Portal do cliente para agendamento', 'Portal da recepção com check-in', 'Portal do profissional com comissões', 'Portal admin completo', 'Dashboard de faturamento'],
    screens: ['Login', 'Admin', 'Profissional', 'Recepção', 'Cliente'],
    faq: [
      { q: 'O profissional acessa do celular?', a: 'Sim, cada profissional tem login próprio.' },
      { q: 'Calcula comissões automaticamente?', a: 'Sim, por serviço e profissional.' }
    ],
    waMsg: 'Olá! Quero saber mais sobre o sistema de Gestão de Salão.'
  }
];

const waUrl = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

document.getElementById('header-wa').href = waUrl('Olá! Vi seus sistemas e quero saber mais.');
document.getElementById('footer-wa').href = waUrl('Olá! Vi seus sistemas e quero saber mais.');
document.getElementById('float-wa').href = waUrl('Olá! Vi seus sistemas e quero saber mais.');

let demoTimer = null;

function renderHome() {
  return `
    <section class="hero">
      <div class="container">
        <div class="badge"><span class="dot-live"></span> 15+ sistemas entregues e funcionando</div>
        <h1>Software sob medida<br><span class="accent">que gera receita.</span></h1>
        <p>Sistemas reais usados por negócios reais — sem mensalidade de big tech, sem planilha, sem depender de marketplace.</p>
        <div class="cta-row">
          <a href="#produtos" class="btn btn-primary">Ver soluções</a>
          <a href="${waUrl('Olá! Vi seus sistemas e quero saber mais.')}" target="_blank" rel="noopener" class="btn btn-wa">Falar no WhatsApp</a>
        </div>
      </div>
    </section>

    <section id="produtos" class="section container">
      <div class="section-head">
        <h2>Escolha o sistema para o seu negócio</h2>
        <p class="muted">Cada um resolve um problema real. Clique para ver a demo.</p>
      </div>
      <div class="grid-3">
        ${products.map(p => `
          <a href="#/${p.id}" class="card">
            <div class="card-top">
              <span class="card-icon">${p.icon}</span>
              <span class="pill">${p.niche}</span>
            </div>
            <h3>${p.name}</h3>
            <p class="muted">${p.tagline}</p>
            <div class="card-foot">
              <span class="price-tag">${p.badge}</span>
              <span class="muted">Ver demo →</span>
            </div>
          </a>
        `).join('')}
      </div>
    </section>

    <section class="section container">
      <div class="grid-4">
        <div class="card"><strong style="font-size:1.8rem" class="accent">15+</strong><div class="muted">Sistemas entregues</div></div>
        <div class="card"><strong style="font-size:1.8rem" class="accent">5</strong><div class="muted">Nichos verticais</div></div>
        <div class="card"><strong style="font-size:1.8rem" class="accent">72h</strong><div class="muted">Tempo de setup</div></div>
        <div class="card"><strong style="font-size:1.8rem" class="accent">100%</strong><div class="muted">Stack edge</div></div>
      </div>
    </section>

    <section id="como-funciona" class="section container">
      <div class="section-head">
        <h2>Como funciona</h2>
        <p class="muted">Três passos. Sem complicação.</p>
      </div>
      <div class="grid-3">
        <div class="card"><h3>1. Escolhe o sistema</h3><p class="muted mt-sm">Veja as demos, tire dúvidas. Sem vendedor.</p></div>
        <div class="card"><h3>2. Setup em até 72h</h3><p class="muted mt-sm">Personalizo com seu logo, domínio e dados.</p></div>
        <div class="card"><h3>3. Você opera, eu mantenho</h3><p class="muted mt-sm">Suporte direto no WhatsApp e manutenção inclusa.</p></div>
      </div>
    </section>
  `;
}

function renderProduct(p) {
  return `
    <section class="hero">
      <div class="container">
        <div class="badge">${p.icon} ${p.niche}</div>
        <h1>${p.name}</h1>
        <p>${p.description}</p>
        <div class="cta-row">
          <a href="#preco" class="btn btn-primary">Ver preço</a>
          <a href="${waUrl(p.waMsg)}" target="_blank" rel="noopener" class="btn btn-wa">Quero uma demo grátis</a>
        </div>
      </div>
    </section>

    <section class="section container">
      <div class="section-head">
        <h2>Veja o sistema funcionando</h2>
        <p class="muted">Navegação simulada entre as telas do sistema.</p>
      </div>
      <div class="demo-browser">
        <div class="demo-bar">
          <span class="demo-dot"></span><span class="demo-dot"></span><span class="demo-dot"></span>
          <div class="demo-url">app.carlosfallen.dev/${p.id}</div>
        </div>
        <div class="demo-body">
          <div class="demo-side">
            ${p.screens.map((s, i) => `<div class="demo-tab ${i === 0 ? 'active' : ''}" data-tab="${i}">${s}</div>`).join('')}
          </div>
          <div class="demo-main">
            <h3 id="demo-title">${p.screens[0]}</h3>
            <p class="muted">Tela real do módulo ${p.screens[0]}</p>
            <div class="skeleton" style="width:75%"></div>
            <div class="skeleton" style="width:50%"></div>
            <div class="skeleton" style="width:90%; height:90px; margin-top:20px;"></div>
          </div>
        </div>
      </div>
    </section>

    <section class="section container">
      <div class="section-head"><h2>O que está incluso</h2></div>
      <div class="grid-3">
        ${p.features.map(f => `<div class="card"><p>✓ ${f}</p></div>`).join('')}
      </div>
    </section>

    <section id="preco" class="section container">
      <div class="section-head"><h2>Investimento</h2></div>
      <div class="card pricing-box">
        <p class="muted">Setup único de <strong>${p.setup}</strong></p>
        <div class="price-big">${p.monthly}</div>
        <ul class="check-list">
          ${p.includes.map(item => `<li>✓ ${item}</li>`).join('')}
        </ul>
        <a href="${waUrl(p.waMsg)}" target="_blank" rel="noopener" class="btn btn-wa" style="width:100%">Começar agora</a>
      </div>
    </section>

    <section class="section container">
      <div class="section-head"><h2>Perguntas frequentes</h2></div>
      <div class="faq-list">
        ${p.faq.map(item => `<details class="card"><summary>${item.q}</summary><p>${item.a}</p></details>`).join('')}
      </div>
      <div style="text-align:center; margin-top:40px;">
        <a href="#/" class="btn btn-secondary">← Ver todos os sistemas</a>
      </div>
    </section>
  `;
}

function startDemo(screens) {
  if (demoTimer) clearInterval(demoTimer);
  let idx = 0;
  const update = (i) => {
    idx = i;
    document.querySelectorAll('.demo-tab').forEach((el, k) => el.classList.toggle('active', k === i));
    const title = document.getElementById('demo-title');
    if (title) title.textContent = screens[i];
  };
  document.querySelectorAll('.demo-tab').forEach(el => {
    el.addEventListener('click', () => update(Number(el.dataset.tab)));
  });
  demoTimer = setInterval(() => update((idx + 1) % screens.length), 3000);
}

function router() {
  const hash = location.hash.replace(/^#\/?/, '');
  const app = document.getElementById('app');
  const product = products.find(p => p.id === hash);

  if (product) {
    app.innerHTML = renderProduct(product);
    window.scrollTo(0, 0);
    startDemo(product.screens);
  } else {
    if (demoTimer) clearInterval(demoTimer);
    app.innerHTML = renderHome();
  }
}

window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', router);
