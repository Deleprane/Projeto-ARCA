// ── DATA ──────────────────────────────────────────────────────
const ANIMALS = [
  {id:1,nome:"Rex",especie:"Cão",porte:"Grande",idade:"Adulto",comportamento:"Dócil, brincalhão",vacinado:true,castrado:false,emoji:"🐕",cor:"Marrom"},
  {id:2,nome:"Mimi",especie:"Gato",porte:"Pequeno",idade:"Filhote",comportamento:"Calmo, carinhoso",vacinado:true,castrado:true,emoji:"🐈",cor:"Branca"},
  {id:3,nome:"Bolinha",especie:"Cão",porte:"Médio",idade:"Filhote",comportamento:"Energético, amigável",vacinado:false,castrado:false,emoji:"🐶",cor:"Bege"},
  {id:4,nome:"Luna",especie:"Gato",porte:"Pequeno",idade:"Adulto",comportamento:"Independente, tranquilo",vacinado:true,castrado:true,emoji:"🐱",cor:"Cinza"},
  {id:5,nome:"Thor",especie:"Cão",porte:"Grande",idade:"Adulto",comportamento:"Protetor, leal",vacinado:true,castrado:false,emoji:"🦮",cor:"Preto"},
  {id:6,nome:"Fofinha",especie:"Cão",porte:"Pequeno",idade:"Filhote",comportamento:"Dócil, alegre",vacinado:true,castrado:false,emoji:"🐩",cor:"Caramelo"},
  {id:7,nome:"Leão",especie:"Gato",porte:"Médio",idade:"Adulto",comportamento:"Curioso, brincalhão",vacinado:false,castrado:false,emoji:"😸",cor:"Laranja"},
  {id:8,nome:"Pipoca",especie:"Cão",porte:"Pequeno",idade:"Idoso",comportamento:"Calmo, amoroso",vacinado:true,castrado:true,emoji:"🐕‍🦺",cor:"Branca"},
];

let history = [];
let profile = { nome:'Usuário ARCA', email:'email@exemplo.com', tel:'', addr:'Serra – ES', pref:'', logged: false };
let selectedAnimal = null;

// ── STATS COUNTER ────────────────────────────────────────────
function animateCount(id, target, duration = 1200) {
  const el = document.getElementById(id);
  if (!el) return;
  let start = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = Math.round(start);
    if (start >= target) clearInterval(timer);
  }, duration / 60);
}

window.addEventListener('load', () => {
  animateCount('cntAdotados', 312);
  animateCount('cntResgates', 87);
  animateCount('cntCastrados', 540);
  animateCount('cntDisponiveis', ANIMALS.length);
});

// ── PAGE NAVIGATION ──────────────────────────────────────────
function showPage(name) {
  ['home', 'adocao', 'castracoes', 'resgates', 'denuncias', 'perfil', 'login', 'cadastro', 'sobre', 'faq'].forEach(p => {
    const el = document.getElementById('page-' + p);
    if (el) el.classList.toggle('d-none', p !== name);
  });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.remove('active');
    if (l.getAttribute('onclick') && l.getAttribute('onclick').includes("'" + name + "'"))
      l.classList.add('active');
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (name === 'adocao') renderAnimals(ANIMALS);
  if (name === 'perfil') renderProfile();
  if (name === 'sobre') {
    animateCount('sobreAdotados', 312);
    animateCount('sobreResgates', 87);
    animateCount('sobreCastrados', 540);
  }
}

// ── ANIMAL GRID ───────────────────────────────────────────────
function renderAnimals(list) {
  const grid = document.getElementById('animalGrid');
  if (!grid) return;
  if (!list.length) {
    grid.innerHTML = '<div class="col-12 text-center text-muted py-5"><i class="fa fa-magnifying-glass fa-2x mb-3 d-block"></i>Nenhum animal encontrado com esses filtros.</div>';
    return;
  }
  grid.innerHTML = list.map(a => `
    <div class="col-sm-6 col-lg-3">
      <div class="animal-card">
        <div class="animal-card-img">
          <span class="badge-species">${a.especie}</span>
          ${a.vacinado ? '<span class="badge-status-ok">Vacinado</span>' : ''}
          <span style="font-size:3.5rem">${a.emoji}</span>
        </div>
        <div class="animal-card-body">
          <h6>${a.nome}</h6>
          <div>
            <span class="animal-tag">${a.porte}</span>
            <span class="animal-tag">${a.idade}</span>
            ${a.castrado ? '<span class="animal-tag">Castrado</span>' : ''}
          </div>
          <p style="font-size:.8rem;color:var(--text-muted);margin-top:8px;margin-bottom:0">${a.comportamento}</p>
          <button class="btn-adopt" onclick="openAdotar(${a.id})"><i class="fa fa-heart me-1"></i>Quero Adotar</button>
        </div>
      </div>
    </div>`).join('');
}

function filterAnimals() {
  const esp   = document.getElementById('fEspecie').value;
  const porte = document.getElementById('fPorte').value;
  const idade = document.getElementById('fIdade').value;
  let list = ANIMALS;
  if (esp)   list = list.filter(a => a.especie === esp);
  if (porte) list = list.filter(a => a.porte === porte);
  if (idade) list = list.filter(a => a.idade === idade);
  renderAnimals(list);
}

function doHeroSearch() {
  const q = document.getElementById('heroSearch').value.toLowerCase().trim();
  if (!q) { showPage('adocao'); return; }
  showPage('adocao');
  const list = ANIMALS.filter(a =>
    a.nome.toLowerCase().includes(q) ||
    a.especie.toLowerCase().includes(q) ||
    a.porte.toLowerCase().includes(q) ||
    a.comportamento.toLowerCase().includes(q) ||
    a.cor.toLowerCase().includes(q)
  );
  setTimeout(() => renderAnimals(list), 100);
}

// ── ADOPTION MODAL ────────────────────────────────────────────
function openAdotar(id) {
  selectedAnimal = ANIMALS.find(a => a.id === id);
  document.getElementById('adotarModalTitle').textContent = `Adotar ${selectedAnimal.nome}`;
  document.getElementById('adotarAnimalInfo').innerHTML = `
    <div class="d-flex align-items-center gap-3">
      <span style="font-size:2.5rem">${selectedAnimal.emoji}</span>
      <div>
        <strong style="color:var(--serra-dark);font-size:1.05rem">${selectedAnimal.nome}</strong>
        <div class="mt-1">
          <span class="animal-tag">${selectedAnimal.especie}</span>
          <span class="animal-tag">${selectedAnimal.porte}</span>
          <span class="animal-tag">${selectedAnimal.idade}</span>
        </div>
        <small style="color:var(--text-muted)">${selectedAnimal.comportamento}</small>
      </div>
    </div>`;
  new bootstrap.Modal(document.getElementById('adotarModal')).show();
}

function submitAdocao() {
  const nome  = document.getElementById('adotNome').value.trim();
  const email = document.getElementById('adotEmail').value.trim();
  if (!nome || !email) { showToast('Preencha nome e e-mail obrigatórios.', 'danger'); return; }
  history.push({
    tipo: 'Adoção',
    descricao: `Interesse em adotar ${selectedAnimal.nome} (${selectedAnimal.especie})`,
    status: 'Em análise',
    data: new Date().toLocaleDateString('pt-BR')
  });
  bootstrap.Modal.getInstance(document.getElementById('adotarModal')).hide();
  showToast(`Solicitação de adoção para ${selectedAnimal.nome} enviada com sucesso! Aguarde contato.`, 'success');
  clearInputs(['adotNome', 'adotEmail', 'adotTel', 'adotData']);
}

// ── GENERIC FORM SUBMIT ───────────────────────────────────────
function submitForm(type) {
  let ok = false;
  let desc = '';

  if (type === 'cast') {
    const pet = document.getElementById('castPet').value.trim();
    const loc = document.getElementById('castLocal').value;
    const dat = document.getElementById('castData').value;
    if (!pet || !loc || !dat) { showToast('Preencha todos os campos obrigatórios.', 'danger'); return; }
    desc = `Castração – ${pet} em ${loc} em ${new Date(dat + 'T12:00').toLocaleDateString('pt-BR')}`;
    ok = true;
    const schedBox = document.getElementById('mySchedules');
    const existing = schedBox.innerHTML === '<p class="text-muted small">Nenhum agendamento registrado.</p>' ? '' : schedBox.innerHTML;
    schedBox.innerHTML = `<div class="d-flex gap-2 align-items-center p-2 rounded-3 mb-2" style="background:#e8f5f0;font-size:.85rem">
      <i class="fa fa-calendar-check text-success"></i>
      <span><strong>${pet}</strong> – ${new Date(dat + 'T12:00').toLocaleDateString('pt-BR')} – ${loc}</span>
      <span class="ms-auto badge bg-warning text-dark">Agendado</span>
    </div>` + existing;
    clearInputs(['castPet', 'castData', 'castNome', 'castTel']);
    document.getElementById('castEspecie').value = '';
    document.getElementById('castLocal').value = '';
  }

  if (type === 'resgate') {
    const loc  = document.getElementById('rescLocal').value.trim();
    const cond = document.getElementById('rescCondicao').value.trim();
    if (!loc || !cond) { showToast('Localização e condição são obrigatórios.', 'danger'); return; }
    desc = `Resgate – ${document.getElementById('rescTipo').value || 'Animal'} em ${loc}`;
    ok = true;
    const rbox = document.getElementById('myRescues');
    const existing = rbox.innerHTML === '<p class="text-muted small">Nenhuma solicitação enviada.</p>' ? '' : rbox.innerHTML;
    rbox.innerHTML = `<div class="d-flex gap-2 align-items-center p-2 rounded-3 mb-2" style="background:#fef5e7;font-size:.85rem">
      <i class="fa fa-truck-medical" style="color:var(--serra-accent)"></i>
      <span>${desc}</span>
      <span class="ms-auto badge" style="background:var(--serra-accent);color:#fff">Enviado</span>
    </div>` + existing;
    clearInputs(['rescLocal', 'rescTipo', 'rescCondicao', 'rescNome', 'rescTel', 'rescEmail']);
  }

  if (type === 'denuncia') {
    const d = document.getElementById('denDesc').value.trim();
    const l = document.getElementById('denLocal').value.trim();
    if (!d || !l) { showToast('Descrição e localização são obrigatórios.', 'danger'); return; }
    desc = `Denúncia – ${l}`;
    ok = true;
    const dbox = document.getElementById('myDenuncias');
    const existing = dbox.innerHTML === '<p class="text-muted small">Nenhuma denúncia registrada.</p>' ? '' : dbox.innerHTML;
    dbox.innerHTML = `<div class="d-flex gap-2 align-items-center p-2 rounded-3 mb-2" style="background:#fdecea;font-size:.85rem">
      <i class="fa fa-triangle-exclamation text-danger"></i>
      <span>${desc}</span>
      <span class="ms-auto badge bg-danger">Recebida</span>
    </div>` + existing;
    clearInputs(['denDesc', 'denLocal', 'denAnimal', 'denNome', 'denEmail', 'denTel']);
  }

  if (ok) {
    history.push({
      tipo: type === 'cast' ? 'Castração' : type === 'resgate' ? 'Resgate' : 'Denúncia',
      descricao: desc,
      status: 'Recebida',
      data: new Date().toLocaleDateString('pt-BR')
    });
    showToast('Sua solicitação foi recebida com sucesso! Acompanhe o status no seu perfil.', 'success');
  }
}

function submitQuickReport() {
  const d = document.getElementById('qdDesc').value.trim();
  const l = document.getElementById('qdLocal').value.trim();
  if (!d || !l) { showToast('Preencha descrição e localização.', 'danger'); return; }
  history.push({ tipo: 'Denúncia Rápida', descricao: `Denúncia em ${l}`, status: 'Recebida', data: new Date().toLocaleDateString('pt-BR') });
  bootstrap.Modal.getInstance(document.getElementById('denunciaModal')).hide();
  showToast('Denúncia enviada! Obrigado por proteger os animais.', 'success');
  clearInputs(['qdDesc', 'qdLocal', 'qdAnimal']);
}

// ── AUTH – PÁGINAS COMPLETAS ──────────────────────────────────
function doLoginPage() {
  const e = document.getElementById('pgLoginEmail').value.trim();
  const p = document.getElementById('pgLoginPass').value;
  if (!e || !p) { showToast('Informe e-mail e senha.', 'danger'); return; }
  profile.email = e;
  profile.logged = true;
  showToast('Login realizado com sucesso! Bem-vindo(a) ao ARCA.', 'success');
  clearInputs(['pgLoginEmail', 'pgLoginPass']);
  showPage('perfil');
}

function doRegisterPage() {
  const n  = document.getElementById('pgRegNome').value.trim();
  const e  = document.getElementById('pgRegEmail').value.trim();
  const p  = document.getElementById('pgRegPass').value;
  const p2 = document.getElementById('pgRegPass2').value;
  if (!n || !e || !p) { showToast('Preencha os campos obrigatórios.', 'danger'); return; }
  if (p !== p2) { showToast('As senhas não coincidem.', 'danger'); return; }
  profile = {
    nome:   n,
    email:  e,
    tel:    document.getElementById('pgRegTel').value,
    addr:   document.getElementById('pgRegAddr').value || 'Serra – ES',
    pref:   document.getElementById('pgRegPref').value,
    logged: true
  };
  showToast('Cadastro realizado com sucesso! Bem-vindo(a) ao ARCA.', 'success');
  clearInputs(['pgRegNome','pgRegEmail','pgRegTel','pgRegCpf','pgRegAddr','pgRegPref','pgRegPass','pgRegPass2']);
  showPage('perfil');
}

// ── AUTH – MODAIS (legado) ────────────────────────────────────
function doLogin() {
  const e = document.getElementById('loginEmail').value.trim();
  const p = document.getElementById('loginPass').value;
  if (!e || !p) { showToast('Informe e-mail e senha.', 'danger'); return; }
  profile.email = e;
  profile.logged = true;
  bootstrap.Modal.getInstance(document.getElementById('loginModal')).hide();
  showToast('Login realizado com sucesso! Bem-vindo(a) ao ARCA.', 'success');
  clearInputs(['loginEmail', 'loginPass']);
}

function doRegister() {
  const n  = document.getElementById('regNome').value.trim();
  const e  = document.getElementById('regEmail').value.trim();
  const p  = document.getElementById('regPass').value;
  const p2 = document.getElementById('regPass2').value;
  if (!n || !e || !p) { showToast('Preencha os campos obrigatórios.', 'danger'); return; }
  if (p !== p2) { showToast('As senhas não coincidem.', 'danger'); return; }
  profile = {
    nome: n, email: e,
    tel: document.getElementById('regTel').value,
    addr: document.getElementById('regAddr').value || 'Serra – ES',
    pref: document.getElementById('regPref').value,
    logged: true
  };
  bootstrap.Modal.getInstance(document.getElementById('cadastroModal')).hide();
  showToast('Cadastro realizado com sucesso! Bem-vindo(a) ao ARCA.', 'success');
}

// ── PROFILE ───────────────────────────────────────────────────
function renderProfile() {
  document.getElementById('profileName').textContent  = profile.nome;
  document.getElementById('profileEmail').textContent = profile.email;
  document.getElementById('profileTel').textContent   = profile.tel || 'Telefone não informado';
  document.getElementById('profileAddr').textContent  = profile.addr;
  document.getElementById('profilePref').textContent  = profile.pref ? `Preferência: ${profile.pref}` : 'Preferência: não definida';
  document.getElementById('epNome').value  = profile.nome;
  document.getElementById('epEmail').value = profile.email;
  document.getElementById('epTel').value   = profile.tel;
  document.getElementById('epAddr').value  = profile.addr;
  document.getElementById('epPref').value  = profile.pref;
  renderHistory();
}

function saveProfile() {
  profile.nome  = document.getElementById('epNome').value.trim()  || profile.nome;
  profile.email = document.getElementById('epEmail').value.trim() || profile.email;
  profile.tel   = document.getElementById('epTel').value.trim();
  profile.addr  = document.getElementById('epAddr').value.trim()  || profile.addr;
  profile.pref  = document.getElementById('epPref').value.trim();
  bootstrap.Modal.getInstance(document.getElementById('editProfileModal')).hide();
  renderProfile();
  showToast('Perfil atualizado com sucesso!', 'success');
}

function renderHistory() {
  const box = document.getElementById('historyList');
  if (!box) return;
  if (!history.length) { box.innerHTML = '<p class="text-muted small">Nenhuma solicitação registrada ainda.</p>'; return; }
  const icon = tipo =>
    tipo === 'Adoção'           ? 'fa-heart text-success'        :
    tipo === 'Castração'        ? 'fa-scissors text-primary'     :
    tipo === 'Resgate'          ? 'fa-truck-medical'             :
                                  'fa-triangle-exclamation text-danger';
  box.innerHTML = history.map(h => `
    <div class="d-flex gap-3 align-items-start p-3 rounded-3 mb-2" style="background:var(--serra-light);font-size:.88rem">
      <i class="fa ${icon(h.tipo)} mt-1"></i>
      <div class="flex-grow-1">
        <strong>${h.tipo}</strong> · <span class="text-muted">${h.data}</span>
        <div class="text-muted">${h.descricao}</div>
      </div>
      <span class="badge rounded-pill" style="background:var(--serra-teal);color:#fff;white-space:nowrap">${h.status}</span>
    </div>`).join('');
}

function viewHistory() { showPage('perfil'); }

// ── TOAST ─────────────────────────────────────────────────────
function showToast(msg, type = 'success') {
  const el = document.getElementById('mainToast');
  document.getElementById('toastMsg').textContent = msg;
  el.className = `toast align-items-center border-0 toast-${type}`;
  new bootstrap.Toast(el, { delay: 4000 }).show();
}

function clearInputs(ids) {
  ids.forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
}

// ── SCROLL REVEAL ─────────────────────────────────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
