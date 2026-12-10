
const API = '/api/carros';
const REGEX_PLACA = /^[A-Za-z0-9]{7}$/;

// referencia rápida a elementos do DOM
const $ = (id) => document.getElementById(id);

const el = {
  totalCarros: $('total-carros'),
  totalRotulo: $('total-rotulo'),
  mensagem: $('mensagem'),
  mensagemTexto: $('mensagem-texto'),
  mensagemFechar: $('mensagem-fechar'),
  formCarro: $('form-carro'),
  placa: $('placa'),
  cor: $('cor'),
  descricao: $('descricao'),
  erroPlaca: $('erro-placa'),
  btnSalvar: $('btn-salvar'),
  estadoCarregando: $('estado-carregando'),
  estadoVazio: $('estado-vazio'),
  tabela: $('tabela-carros'),
  lista: $('lista-carros'),
  template: $('template-linha'),
  dlgEdicao: $('dialogo-edicao'),
  edicaoFechar: $('edicao-fechar'),
  formEdicao: $('form-edicao'),
  edicaoPlaca: $('edicao-placa'),
  edicaoCor: $('edicao-cor'),
  edicaoDescricao: $('edicao-descricao'),
  edicaoErro: $('edicao-erro'),
  btnCancelarEdicao: $('btn-cancelar-edicao'),
  btnSalvarEdicao: $('btn-salvar-edicao'),
  dlgExclusao: $('dialogo-exclusao'),
  exclusaoPlaca: $('exclusao-placa'),
  btnCancelarExclusao: $('btn-cancelar-exclusao'),
  btnConfirmarExclusao: $('btn-confirmar-exclusao'),
};

let carros = [];            // cópia local da lista (só para exibir e checar duplicidade)
let placaParaExcluir = null;
let ocupado = false;        // true enquanto uma requisição está em andamento
let timerMensagem;

//Link com a API
async function requisicao(url, opcoes = {}) {
  let resp;
  try {
    resp = await fetch(url, {
      ...opcoes,
      headers: { 'Content-Type': 'application/json', ...(opcoes.headers || {}) },
    });
  } catch {
    // fetch lança erro só quando não conseguir falar com o servidor
    throw new Error('Não foi possível conectar à API. Verifique se o servidor está em execução.');
  }

  const texto = await resp.text();           // DELETE pode voltar sem corpo
  let dados = null;
  try { dados = texto ? JSON.parse(texto) : null; } catch { dados = texto; }

  if (!resp.ok) {
    const msg = (dados && typeof dados === 'object' && (dados.message || dados.erro || dados.error)) ||
                (typeof dados === 'string' && dados) || '';
    throw new Error(traduzirErro(resp.status, msg));
  }
  return dados;
}

function traduzirErro(status, msg) {
  if (status === 404) return 'Veículo não encontrado.';
  if (status === 409) return 'Já existe um veículo com essa placa.';
  if (status === 400) return msg || 'Dados inválidos. Confira os campos.';
  if (status >= 500) return msg || 'Erro interno no servidor.';
  return msg || `Erro inesperado (código ${status}).`;
}

const listarCarros = () => requisicao(API);
const buscarCarro = (placa) => requisicao(`${API}/${encodeURIComponent(placa)}`);
const cadastrarCarro = (carro) => requisicao(API, { method: 'POST', body: JSON.stringify(carro) });
const atualizarCarro = (placa, carro) =>
  requisicao(`${API}/${encodeURIComponent(placa)}`, { method: 'PUT', body: JSON.stringify(carro) });
const excluirCarro = (placa) => requisicao(`${API}/${encodeURIComponent(placa)}`, { method: 'DELETE' });

//Mensagens
function mostrarMensagem(texto, tipo = 'sucesso') {
  clearTimeout(timerMensagem);
  el.mensagem.classList.remove('mensagem--sucesso', 'mensagem--erro');
  el.mensagem.classList.add(tipo === 'erro' ? 'mensagem--erro' : 'mensagem--sucesso');
  el.mensagemTexto.textContent = texto;   // textContent evita injeção de HTML
  el.mensagem.hidden = false;
  timerMensagem = setTimeout(fecharMensagem, 5000);
}
function fecharMensagem() { el.mensagem.hidden = true; }

//Renderização
function renderizar() {
  el.estadoCarregando.hidden = true;
  el.estadoVazio.hidden = carros.length > 0;
  el.tabela.hidden = carros.length === 0;

  el.totalCarros.textContent = carros.length;
  el.totalRotulo.textContent = carros.length === 1 ? 'veículo' : 'veículos';

  el.lista.replaceChildren();
  for (const c of carros) {
    const linha = el.template.content.cloneNode(true);
    linha.querySelector('.js-placa').textContent = c.placa;
    linha.querySelector('.js-cor').textContent = c.cor || '—';
    linha.querySelector('.js-descricao').textContent = c.descricao || '—';
    linha.querySelector('.btn-editar').dataset.placa = c.placa;
    linha.querySelector('.btn-excluir').dataset.placa = c.placa;
    el.lista.appendChild(linha);
  }
}

async function carregarLista() {
  el.estadoCarregando.hidden = false;
  el.estadoVazio.hidden = true;
  el.tabela.hidden = true;
  try {
    carros = await listarCarros();
    renderizar();
  } catch (e) {
    el.estadoCarregando.hidden = true;
    mostrarMensagem(e.message, 'erro');
  }
}

//"ocupado"
function definirOcupado(valor) {
  ocupado = valor;
  el.btnSalvar.disabled = valor;
  el.btnSalvarEdicao.disabled = valor;
  el.btnConfirmarExclusao.disabled = valor;
}

//Cadastro
function validarPlaca(valor) {
  if (!REGEX_PLACA.test(valor)) return 'A placa deve ter exatamente 7 letras ou números, sem hífen.';
  if (carros.some((c) => c.placa.toUpperCase() === valor.toUpperCase())) return 'Essa placa já está cadastrada.';
  return '';
}

el.formCarro.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  if (ocupado) return;

  const placa = el.placa.value.trim().toUpperCase();
  const erro = validarPlaca(placa);
  el.erroPlaca.textContent = erro;
  el.erroPlaca.hidden = !erro;
  if (erro) { el.placa.focus(); return; }

  definirOcupado(true);
  try {
    await cadastrarCarro({
      placa,
      cor: el.cor.value.trim(),
      descricao: el.descricao.value.trim(),
    });
    el.formCarro.reset();
    mostrarMensagem('Veículo cadastrado com sucesso!');
    await carregarLista();
  } catch (e) {
    mostrarMensagem(e.message, 'erro');
  } finally {
    definirOcupado(false);
  }
});

el.placa.addEventListener('input', () => { el.erroPlaca.hidden = true; });

//Interação na tabela
el.lista.addEventListener('click', async (ev) => {
  const btnEditar = ev.target.closest('.btn-editar');
  const btnExcluir = ev.target.closest('.btn-excluir');

  if (btnEditar && !ocupado) {
    abrirEdicao(btnEditar.dataset.placa);
  } else if (btnExcluir && !ocupado) {
    placaParaExcluir = btnExcluir.dataset.placa;
    el.exclusaoPlaca.textContent = placaParaExcluir;
    el.dlgExclusao.showModal();
  }
});

//Edição
async function abrirEdicao(placa) {
  el.edicaoErro.hidden = true;
  definirOcupado(true);
  try {
    const carro = await buscarCarro(placa);   // GET /api/carros/{placa}: dados atualizados do banco
    el.edicaoPlaca.value = carro.placa;
    el.edicaoCor.value = carro.cor || '';
    el.edicaoDescricao.value = carro.descricao || '';
    el.dlgEdicao.showModal();
  } catch (e) {
    mostrarMensagem(e.message, 'erro');
  } finally {
    definirOcupado(false);
  }
}

el.formEdicao.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  if (ocupado) return;

  definirOcupado(true);
  el.edicaoErro.hidden = true;
  try {
    await atualizarCarro(el.edicaoPlaca.value, {
      placa: el.edicaoPlaca.value,
      cor: el.edicaoCor.value.trim(),
      descricao: el.edicaoDescricao.value.trim(),
    });
    el.dlgEdicao.close();
    mostrarMensagem('Veículo atualizado com sucesso!');
    await carregarLista();
  } catch (e) {
    // #mensagem fica atrás do popup, então o erro vai dentro dele
    el.edicaoErro.textContent = e.message;
    el.edicaoErro.hidden = false;
  } finally {
    definirOcupado(false);
  }
});

el.edicaoFechar.addEventListener('click', () => el.dlgEdicao.close());
el.btnCancelarEdicao.addEventListener('click', () => el.dlgEdicao.close());

//Exclusão
el.btnConfirmarExclusao.addEventListener('click', async () => {
  if (ocupado || !placaParaExcluir) return;
  definirOcupado(true);
  try {
    await excluirCarro(placaParaExcluir);
    el.dlgExclusao.close();
    mostrarMensagem('Veículo excluído com sucesso!');
    await carregarLista();
  } catch (e) {
    el.dlgExclusao.close();
    mostrarMensagem(e.message, 'erro');
  } finally {
    placaParaExcluir = null;
    definirOcupado(false);
  }
});

el.btnCancelarExclusao.addEventListener('click', () => {
  placaParaExcluir = null;
  el.dlgExclusao.close();
});

el.mensagemFechar.addEventListener('click', fecharMensagem);

//Início
carregarLista();