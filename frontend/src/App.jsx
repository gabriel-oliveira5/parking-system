
import { useState, useEffect } from 'react'
import './App.css'

const API = import.meta.env.VITE_API_URL ?? "http://localhost:8080";

function App() {
  const [telaAtual, setTelaAtual] = useState("inicio");

  const [clientes, setClientes] = useState([]);
  const [veiculos, setVeiculos] = useState([]);
  const [movimentacoes, setMovimentacoes] = useState([]);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [itemEditando, setItemEditando] = useState(null);

  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [placa, setPlaca] = useState("");
  const [modelo, setModelo] = useState("");
  const [clienteId, setClienteId] = useState("");
  const [pesquisa, setPesquisa] = useState("");

  const [itemParaExcluir, setItemParaExcluir] = useState(null);
  const [tipoExclusao, setTipoExclusao] = useState("");

  const [veiculoEntrada, setVeiculoEntrada] = useState("");
  const [pacoteSelecionado, setPacoteSelecionado] = useState({});

  useEffect(() => {
    carregarClientes();
    carregarVeiculos();
    carregarMovimentacoes();
  }, []);

  function carregarClientes() {
    fetch(`${API}/clientes`)
      .then(r => {
        if (!r.ok) throw new Error("Erro ao buscar clientes");
        return r.json();
      })
      .then(setClientes)
      .catch(e => console.error(e));
  }

  function carregarVeiculos() {
    fetch(`${API}/veiculos`)
      .then(r => {
        if (!r.ok) throw new Error("Erro ao buscar veículos");
        return r.json();
      })
      .then(setVeiculos)
      .catch(e => console.error(e));
  }

  function carregarMovimentacoes() {
    fetch(`${API}/movimentacoes`)
      .then(r => {
        if (!r.ok) throw new Error("Erro ao buscar movimentações");
        return r.json();
      })
      .then(setMovimentacoes)
      .catch(e => console.error("Movimentações:", e));
  }

  function limparFormulario() {
    setNome("");
    setCpf("");
    setPlaca("");
    setModelo("");
    setClienteId("");
    setItemEditando(null);
    setMostrarFormulario(false);
  }

  // CLIENTES

  function novoCliente() {
    limparFormulario();
    setMostrarFormulario(true);
  }

  function editarCliente(cliente) {
    setItemEditando(cliente);
    setNome(cliente.nome || "");
    setCpf(cliente.cpf || "");
    setMostrarFormulario(true);
  }

  function salvarCliente() {
    if (!nome.trim() || !cpf.trim()) {
      alert("Preencha o nome e o CPF.");
      return;
    }

    const cliente = { nome: nome.trim(), cpf: cpf.trim() };
    const editando = itemEditando !== null;

    fetch(editando ? `${API}/clientes/${itemEditando.id}` : `${API}/clientes`, {
      method: editando ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cliente)
    })
      .then(async r => {
        const texto = await r.text();
        if (!r.ok) throw new Error(texto);
        return JSON.parse(texto);
      })
      .then(salvo => {
        if (editando) {
          setClientes(lista => lista.map(c => c.id === salvo.id ? salvo : c));
        } else {
          setClientes(lista => [...lista, salvo]);
        }
        limparFormulario();
      })
      .catch(e => alert(e.message));
  }

  // VEÍCULOS

  function novoVeiculo() {
    limparFormulario();
    setMostrarFormulario(true);
  }

  function editarVeiculo(veiculo) {
    setItemEditando(veiculo);
    setPlaca(veiculo.placa || "");
    setModelo(veiculo.modelo || "");
    setClienteId(String(veiculo.cliente?.id || ""));
    setMostrarFormulario(true);
  }

  function salvarVeiculo() {
    const placaFormatada = placa.trim().toUpperCase();

    if (!placaFormatada || !modelo.trim() || !clienteId) {
      alert("Preencha todos os campos.");
      return;
    }

    if (!/^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/.test(placaFormatada)) {
      alert("Placa inválida.");
      return;
    }

    const duplicada = veiculos.some(v =>
      v.placa?.toUpperCase() === placaFormatada &&
      v.id !== itemEditando?.id
    );

    if (duplicada) {
      alert("Esta placa já está cadastrada.");
      return;
    }

    const veiculo = {
      placa: placaFormatada,
      modelo: modelo.trim(),
      cliente: { id: Number(clienteId) }
    };

    const editando = itemEditando !== null;

    fetch(editando ? `${API}/veiculos/${itemEditando.id}` : `${API}/veiculos`, {
      method: editando ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(veiculo)
    })
      .then(async r => {
        const texto = await r.text();
        if (!r.ok) throw new Error(texto);
        return JSON.parse(texto);
      })
      .then(salvo => {
        if (editando) {
          setVeiculos(lista => lista.map(v => v.id === salvo.id ? salvo : v));
        } else {
          setVeiculos(lista => [...lista, salvo]);
        }
        limparFormulario();
      })
      .catch(e => alert(e.message));
  }

  // EXCLUSÃO

  function excluirCliente(id) {
    setItemParaExcluir(id);
    setTipoExclusao("cliente");
  }

  function excluirVeiculo(id) {
    setItemParaExcluir(id);
    setTipoExclusao("veiculo");
  }

  function cancelarExclusao() {
    setItemParaExcluir(null);
    setTipoExclusao("");
  }

  async function confirmarExclusao() {
    try {
      const resposta = await fetch(
        `${API}/${tipoExclusao === "cliente" ? "clientes" : "veiculos"}/${itemParaExcluir}`,
        { method: "DELETE" }
      );

      if (!resposta.ok) {
        // Mostra o motivo que a API enviou (ex.: cliente ainda tem veículos)
        const motivo = await resposta.text();
        throw new Error(motivo || "Erro ao excluir registro.");
      }

      if (tipoExclusao === "cliente") {
        setClientes(lista => lista.filter(c => c.id !== itemParaExcluir));
      } else {
        setVeiculos(lista => lista.filter(v => v.id !== itemParaExcluir));
      }

      cancelarExclusao();
    } catch (e) {
      alert(e.message);
    }
  }

  // MOVIMENTAÇÕES

  async function registrarEntrada() {
    if (!veiculoEntrada) {
      alert("Selecione um veículo.");
      return;
    }

    try {
      const resposta = await fetch(
        `${API}/movimentacoes/entrada/${veiculoEntrada}`,
        { method: "POST" }
      );

      if (!resposta.ok) {
        const erro = await resposta.text();
        throw new Error(erro || "Erro ao registrar entrada.");
      }

      alert("Entrada registrada com sucesso!");
      setVeiculoEntrada("");
      carregarMovimentacoes();
    } catch (e) {
      alert(e.message);
    }
  }

  async function registrarSaida(movimentacao) {
    const usarPacote = pacoteSelecionado[movimentacao.id] || false;

    if (!confirm(`Registrar saída do veículo ${movimentacao.veiculo?.placa}?`)) {
      return;
    }

    try {
      const resposta = await fetch(
        `${API}/movimentacoes/saida/${movimentacao.id}?usarPacote=${usarPacote}`,
        { method: "POST" }
      );

      if (!resposta.ok) {
        const erro = await resposta.text();
        throw new Error(erro || "Erro ao registrar saída.");
      }

      const resultado = await resposta.json();

      alert(`Saída registrada! Valor: ${Number(resultado.valorPago).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
      })}`);

      carregarMovimentacoes();
      setPacoteSelecionado({});
    } catch (e) {
      alert(e.message);
    }
  }

  const veiculosFiltrados = veiculos.filter(v =>
    (v.placa || "").toLowerCase().includes(pesquisa.toLowerCase()) ||
    (v.modelo || "").toLowerCase().includes(pesquisa.toLowerCase()) ||
    (v.cliente?.nome || "").toLowerCase().includes(pesquisa.toLowerCase())
  );

  const veiculosEstacionados = movimentacoes.filter(m => !m.dataSaida);
  const vagas = Array.from({ length: 50 }, (_, i) => ({
    numero: i + 1,
    movimentacao: veiculosEstacionados[i] || null
}));

const vagasOcupadas = veiculosEstacionados.length;
const vagasDisponiveis = 50 - vagasOcupadas;
const ocupacao = (vagasOcupadas / 50) * 100;
  return (
    <div className="container">

      <aside className="sidebar">
        <h2>ParkControl</h2>
        <nav>
          <p onClick={() => setTelaAtual("inicio")}>Início</p>
          <p onClick={() => setTelaAtual("clientes")}>Clientes</p>
          <p onClick={() => setTelaAtual("veiculos")}>Veículos</p>
          <p onClick={() => setTelaAtual("vagas")}>Controle de Vagas</p>
          <p onClick={() => setTelaAtual("movimentacoes")}>Movimentações</p>
        </nav>
      </aside>

      <main className="content">

       
{telaAtual === "inicio" && (
  <>
    <h1>Dashboard</h1>
    <p className="dashboard-subtitulo">
      Visão geral do estacionamento
    </p>

    <div className="dashboard-cards">
      <div className="dashboard-card">
        <span>Clientes cadastrados</span>
        <h2>{clientes.length}</h2>
      </div>

      <div className="dashboard-card">
        <span>Veículos cadastrados</span>
        <h2>{veiculos.length}</h2>
      </div>

      <div className="dashboard-card">
        <span>Veículos estacionados</span>
        <h2>{veiculosEstacionados.length}</h2>
      </div>

      <div className="dashboard-card">
        <span>Vagas disponíveis</span>
        <h2>{vagasDisponiveis}</h2>
      </div>

      <div className="dashboard-card">
        <span>Faturamento acumulado</span>
        <h2>
          {movimentacoes.reduce(
            (total, m) => total + Number(m.valorPago || 0), 0
          ).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
          })}
        </h2>
      </div>
    </div>

    <h2 className="dashboard-historico-titulo">
      Últimas movimentações
    </h2>

    <div className="tabela-container">
      <table>
        <thead>
          <tr>
            <th>Placa</th>
            <th>Veículo</th>
            <th>Entrada</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {[...movimentacoes].reverse().slice(0, 5).map(m => (
            <tr key={m.id}>
              <td>{m.veiculo?.placa}</td>
              <td>{m.veiculo?.modelo}</td>
              <td>
                {m.dataEntrada
                  ? new Date(m.dataEntrada).toLocaleString("pt-BR")
                  : "-"}
              </td>
              <td>{m.dataSaida ? "Finalizada" : "Estacionado"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </>
)}


        {telaAtual === "clientes" && (
          <>
            <div className="cabecalho">
              <h1>Gerenciamento de Clientes</h1>
              <button className="botao-adicionar" onClick={novoCliente}>+ Novo Cliente</button>
            </div>

            {mostrarFormulario && (
              <div className="modal-overlay">
                <div className="modal">
                  <h2>{itemEditando ? "Editar Cliente" : "Novo Cliente"}</h2>
                  <input placeholder="Nome completo" value={nome} maxLength={100}
                    onChange={e => setNome(e.target.value)} />
                  <input placeholder="CPF" value={cpf} maxLength={11}
                    onChange={e => setCpf(e.target.value.replace(/\D/g, ""))} />
                  <div className="modal-botoes">
                    <button className="botao-salvar" onClick={salvarCliente}>Salvar</button>
                    <button className="botao-cancelar" onClick={limparFormulario}>Cancelar</button>
                  </div>
                </div>
              </div>
            )}

            <div className="tabela-container">
              <table>
                <thead>
                  <tr><th>Nome</th><th>CPF</th><th>Ações</th></tr>
                </thead>
                <tbody>
                  {clientes.map(c => (
                    <tr key={c.id}>
                      <td>{c.nome}</td>
                      <td>{(c.cpf || "").replace(/^(\d{9})(\d{2})$/, "$1-$2")}</td>
                      <td>
                        <button onClick={() => editarCliente(c)}>Editar</button>
                        <button onClick={() => excluirCliente(c.id)}>Excluir</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {telaAtual === "veiculos" && (
          <>
            <div className="cabecalho">
              <h1>Gerenciamento de Veículos</h1>
              <button className="botao-adicionar" onClick={novoVeiculo}>+ Novo Veículo</button>
            </div>

            {mostrarFormulario && (
              <div className="modal-overlay">
                <div className="modal">
                  <h2>{itemEditando ? "Editar Veículo" : "Novo Veículo"}</h2>
                  <input placeholder="Placa" value={placa} maxLength={7}
                    onChange={e => setPlaca(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))} />
                  <input placeholder="Modelo do veículo" value={modelo} maxLength={100}
                    onChange={e => setModelo(e.target.value)} />
                  <select value={clienteId} onChange={e => setClienteId(e.target.value)}>
                    <option value="">Selecione o proprietário</option>
                    {clientes.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
                  </select>
                  <div className="modal-botoes">
                    <button className="botao-salvar" onClick={salvarVeiculo}>Salvar</button>
                    <button className="botao-cancelar" onClick={limparFormulario}>Cancelar</button>
                  </div>
                </div>
              </div>
            )}

            <input
              placeholder="Pesquisar por placa, modelo ou proprietário..."
              value={pesquisa}
              onChange={e => setPesquisa(e.target.value)}
              style={{ padding: "12px", width: "100%", maxWidth: "400px", marginBottom: "20px" }}
            />

            <div className="tabela-container">
              <table>
                <thead>
                  <tr><th>Placa</th><th>Modelo</th><th>Proprietário</th><th>Ações</th></tr>
                </thead>
                <tbody>
                  {veiculosFiltrados.map(v => (
                    <tr key={v.id}>
                      <td>{v.placa}</td>
                      <td>{v.modelo}</td>
                      <td>{v.cliente?.nome || "Não informado"}</td>
                      <td>
                        <button onClick={() => editarVeiculo(v)}>Editar</button>
                        <button onClick={() => excluirVeiculo(v.id)}>Excluir</button>
                      </td>
                    </tr>
                  ))}
                  {veiculosFiltrados.length === 0 && (
                    <tr><td colSpan="4">Nenhum veículo encontrado.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {telaAtual === "vagas" && (
    <>
        <h1>Controle de Vagas</h1>

        <div className="resumo-vagas">
            <div>
                <h2>{vagasOcupadas}</h2>
                <p>Vagas ocupadas</p>
            </div>

            <div>
                <h2>{vagasDisponiveis}</h2>
                <p>Vagas disponíveis</p>
            </div>

            <div>
                <h2>{ocupacao.toFixed(0)}%</h2>
                <p>Taxa de ocupação</p>
            </div>
        </div>

        <div className="barra-ocupacao">
            <div style={{ width: `${ocupacao}%` }} />
        </div>

        <div className="legenda-vagas">
            <span>🟢 Disponível</span>
            <span>🔴 Ocupada</span>
        </div>

        <div className="grade-vagas">
            {vagas.map(vaga => (
                <div
                    key={vaga.numero}
                    className={`vaga ${vaga.movimentacao ? "ocupada" : "disponivel"}`}
                >
                    <strong>Vaga {String(vaga.numero).padStart(2, "0")}</strong>

                    {vaga.movimentacao ? (
                        <span>{vaga.movimentacao.veiculo?.placa}</span>
                    ) : (
                        <span>Livre</span>
                    )}
                </div>
            ))}
        </div>
    </>
)}
        {telaAtual === "movimentacoes" && (
          <>
            <div className="cabecalho">
              <h1>Movimentações</h1>
            </div>

            <div className="modal movimentacao-form">
              <h2>Registrar entrada</h2>
              <select value={veiculoEntrada} onChange={e => setVeiculoEntrada(e.target.value)}>
                <option value="">Selecione o veículo</option>
                {veiculos.map(v => (
                  <option key={v.id} value={v.id}>
                    {v.placa} - {v.modelo}
                  </option>
                ))}
              </select>
              <button className="botao-adicionar" onClick={registrarEntrada}>
                Registrar entrada
              </button>
            </div>

            <h2>Veículos estacionados ({veiculosEstacionados.length}/50)</h2>

            <div className="tabela-container">
              <table>
                <thead>
                  <tr>
                    <th>Placa</th>
                    <th>Modelo</th>
                    <th>Proprietário</th>
                    <th>Entrada</th>
                    <th>Pacote 12h</th>
                    <th>Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {veiculosEstacionados.map(m => (
                    <tr key={m.id}>
                      <td>{m.veiculo?.placa}</td>
                      <td>{m.veiculo?.modelo}</td>
                      <td>{m.veiculo?.cliente?.nome || "Não informado"}</td>
                      <td>{m.dataEntrada ? new Date(m.dataEntrada).toLocaleString("pt-BR") : "-"}</td>
                      <td>
                        <input
                          type="checkbox"
                          checked={pacoteSelecionado[m.id] || false}
                          onChange={e => setPacoteSelecionado(lista => ({
                            ...lista,
                            [m.id]: e.target.checked
                          }))}
                        />
                      </td>
                      <td>
                        <button onClick={() => registrarSaida(m)}>Registrar saída</button>
                      </td>
                    </tr>
                  ))}
                  {veiculosEstacionados.length === 0 && (
                    <tr><td colSpan="6">Nenhum veículo estacionado.</td></tr>
                  )}
                </tbody>
              </table>
            </div>

            <h2 style={{ marginTop: "30px" }}>Histórico de movimentações</h2>
            <div className="tabela-container">
              <table>
                <thead>
                  <tr>
                    <th>Placa</th>
                    <th>Entrada</th>
                    <th>Saída</th>
                    <th>Valor pago</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {movimentacoes.map(m => (
                    <tr key={m.id}>
                      <td>{m.veiculo?.placa}</td>
                      <td>{m.dataEntrada ? new Date(m.dataEntrada).toLocaleString("pt-BR") : "-"}</td>
                      <td>{m.dataSaida ? new Date(m.dataSaida).toLocaleString("pt-BR") : "-"}</td>
                      <td>{m.valorPago != null ? Number(m.valorPago).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) : "-"}</td>
                      <td>{m.dataSaida ? "Finalizada" : "Estacionado"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

      </main>

      {itemParaExcluir !== null && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Confirmar exclusão</h2>
            <p>Deseja realmente excluir este {tipoExclusao}?</p>
            <div className="modal-botoes">
              <button className="botao-cancelar" onClick={cancelarExclusao}>Cancelar</button>
              <button className="botao-salvar" onClick={confirmarExclusao}>Confirmar</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
