import { useState, useEffect } from 'react'
import './App.css'

const API = "http://localhost:8080";

function App() {
  const [telaAtual, setTelaAtual] = useState("inicio");

  const [clientes, setClientes] = useState([]);
  const [veiculos, setVeiculos] = useState([]);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [itemEditando, setItemEditando] = useState(null);

  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");

  const [placa, setPlaca] = useState("");
  const [modelo, setModelo] = useState("");
  const [clienteId, setClienteId] = useState("");

  const [pesquisa, setPesquisa] = useState("");

  // CONTROLE DA EXCLUSÃO
  const [itemParaExcluir, setItemParaExcluir] = useState(null);
  const [tipoExclusao, setTipoExclusao] = useState("");

  useEffect(() => {
    carregarClientes();
    carregarVeiculos();
  }, []);

  // CARREGAMENTO

  function carregarClientes() {
    fetch(`${API}/clientes`)
      .then(resposta => {
        if (!resposta.ok) {
          throw new Error("Erro ao buscar clientes");
        }
        return resposta.json();
      })
      .then(dados => setClientes(dados))
      .catch(erro => console.error("Erro nos clientes:", erro));
  }

  function carregarVeiculos() {
    fetch(`${API}/veiculos`)
      .then(resposta => {
        if (!resposta.ok) {
          throw new Error("Erro ao buscar veículos");
        }
        return resposta.json();
      })
      .then(dados => setVeiculos(dados))
      .catch(erro => console.error("Erro nos veículos:", erro));
  }

  // FORMULÁRIO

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

    const cliente = {
      nome: nome.trim(),
      cpf: cpf.trim()
    };

    const editando = itemEditando !== null;

    const url = editando
      ? `${API}/clientes/${itemEditando.id}`
      : `${API}/clientes`;

    fetch(url, {
      method: editando ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(cliente)
    })
      .then(async resposta => {
        const texto = await resposta.text();

        if (!resposta.ok) {
          throw new Error(`Erro ${resposta.status}: ${texto}`);
        }

        return JSON.parse(texto);
      })
      .then(clienteSalvo => {
        if (editando) {
          setClientes(lista =>
            lista.map(c =>
              c.id === clienteSalvo.id ? clienteSalvo : c
            )
          );
        } else {
          setClientes(lista => [...lista, clienteSalvo]);
        }

        limparFormulario();
      })
      .catch(erro => {
        console.error("Erro ao salvar cliente:", erro);
        alert(erro.message);
      });
  }

  function excluirCliente(id) {
    setItemParaExcluir(id);
    setTipoExclusao("cliente");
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

    // Validação da placa
    const formatoPlaca = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/;

    if (!formatoPlaca.test(placaFormatada)) {
      alert("Placa inválida. Informe uma placa com 7 caracteres.");
      return;
    }

    // Verifica se a placa já está cadastrada
    const placaDuplicada = veiculos.some(v =>
      v.placa?.toUpperCase() === placaFormatada &&
      v.id !== itemEditando?.id
    );

    if (placaDuplicada) {
      alert("Esta placa já está cadastrada.");
      return;
    }

    const veiculo = {
      placa: placaFormatada,
      modelo: modelo.trim(),
      cliente: {
        id: Number(clienteId)
      }
    };

    const editando = itemEditando !== null;

    const url = editando
      ? `${API}/veiculos/${itemEditando.id}`
      : `${API}/veiculos`;

    fetch(url, {
      method: editando ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(veiculo)
    })
      .then(async resposta => {
        const texto = await resposta.text();

        if (!resposta.ok) {
          throw new Error(`Erro ${resposta.status}: ${texto}`);
        }

        return JSON.parse(texto);
      })
      .then(veiculoSalvo => {
        if (editando) {
          setVeiculos(lista =>
            lista.map(v =>
              v.id === veiculoSalvo.id ? veiculoSalvo : v
            )
          );
        } else {
          setVeiculos(lista => [...lista, veiculoSalvo]);
        }

        limparFormulario();
      })
      .catch(erro => {
        console.error("Erro ao salvar veículo:", erro);
        alert(erro.message);
      });
  }

  function excluirVeiculo(id) {
    setItemParaExcluir(id);
    setTipoExclusao("veiculo");
  }

  // CONFIRMAR EXCLUSÃO

  function cancelarExclusao() {
    setItemParaExcluir(null);
    setTipoExclusao("");
  }

  async function confirmarExclusao() {
    try {
      const resposta = await fetch(
        `${API}/${tipoExclusao === "cliente" ? "clientes" : "veiculos"}/${itemParaExcluir}`,
        {
          method: "DELETE"
        }
      );

      if (!resposta.ok) {
        throw new Error(`Erro ${resposta.status} ao excluir registro.`);
      }

      if (tipoExclusao === "cliente") {
        setClientes(lista =>
          lista.filter(c => c.id !== itemParaExcluir)
        );
      } else {
        setVeiculos(lista =>
          lista.filter(v => v.id !== itemParaExcluir)
        );
      }

      cancelarExclusao();

    } catch (erro) {
      console.error("Erro ao excluir:", erro);
      alert(erro.message);
    }
  }

  // PESQUISA DE VEÍCULOS

  const veiculosFiltrados = veiculos.filter(veiculo =>
    (veiculo.placa || "").toLowerCase().includes(pesquisa.toLowerCase()) ||
    (veiculo.modelo || "").toLowerCase().includes(pesquisa.toLowerCase()) ||
    (veiculo.cliente?.nome || "").toLowerCase().includes(pesquisa.toLowerCase())
  );

  return (
    <div className="container">

      <aside className="sidebar">
        <h2>ParkControl</h2>

        <nav>
          <p onClick={() => setTelaAtual("inicio")}>Início</p>
          <p onClick={() => setTelaAtual("clientes")}>Clientes</p>
          <p onClick={() => setTelaAtual("veiculos")}>Veículos</p>
          <p onClick={() => setTelaAtual("movimentacoes")}>Movimentações</p>
        </nav>
      </aside>

      <main className="content">

        {/* INÍCIO */}

        {telaAtual === "inicio" && (
          <>
            <h1>Bem-vindo!</h1>
            <p>Sistema de gerenciamento de estacionamento.</p>
          </>
        )}

        {/* CLIENTES */}

        {telaAtual === "clientes" && (
          <>
            <div className="cabecalho">
              <h1>Gerenciamento de Clientes</h1>

              <button
                className="botao-adicionar"
                onClick={novoCliente}
              >
                + Novo Cliente
              </button>
            </div>

            {mostrarFormulario && (
              <div className="modal-overlay">
                <div className="modal">
                  <h2>
                    {itemEditando ? "Editar Cliente" : "Novo Cliente"}
                  </h2>

                  <input
                    type="text"
                    placeholder="Nome completo"
                    value={nome}
                    maxLength={100}
                    onChange={e => setNome(e.target.value)}
                  />

                  <input
                    type="text"
                    placeholder="CPF"
                    value={cpf}
                    maxLength={11}
                    onChange={e => setCpf(e.target.value.replace(/\D/g, ""))}
                  />

                  <div className="modal-botoes">
                    <button
                      className="botao-salvar"
                      onClick={salvarCliente}
                    >
                      Salvar
                    </button>

                    <button
                      className="botao-cancelar"
                      onClick={limparFormulario}
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="tabela-container">
              <table>
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>CPF</th>
                    <th>Ações</th>
                  </tr>
                </thead>

                <tbody>
                  {clientes.map(cliente => (
                    <tr key={cliente.id}>
                      <td>{cliente.nome}</td>
                      <td>
                        {(cliente.cpf || "").replace(
                          /^(\d{9})(\d{2})$/,
                          "$1-$2"
                        )}
                      </td>
                      <td>
                        <button onClick={() => editarCliente(cliente)}>
                          Editar
                        </button>

                        <button onClick={() => excluirCliente(cliente.id)}>
                          Excluir
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* VEÍCULOS */}

        {telaAtual === "veiculos" && (
          <>
            <div className="cabecalho">
              <h1>Gerenciamento de Veículos</h1>

              <button
                className="botao-adicionar"
                onClick={novoVeiculo}
              >
                + Novo Veículo
              </button>
            </div>

            {mostrarFormulario && (
              <div className="modal-overlay">
                <div className="modal">
                  <h2>
                    {itemEditando ? "Editar Veículo" : "Novo Veículo"}
                  </h2>

                  <input
                    type="text"
                    placeholder="Placa"
                    value={placa}
                    maxLength={7}
                    onChange={e =>
                      setPlaca(
                        e.target.value
                          .toUpperCase()
                          .replace(/[^A-Z0-9]/g, "")
                      )
                    }
                  />

                  <input
                    type="text"
                    placeholder="Modelo do veículo"
                    value={modelo}
                    maxLength={100}
                    onChange={e => setModelo(e.target.value)}
                  />

                  <select
                    value={clienteId}
                    onChange={e => setClienteId(e.target.value)}
                  >
                    <option value="">Selecione o proprietário</option>

                    {clientes.map(cliente => (
                      <option key={cliente.id} value={cliente.id}>
                        {cliente.nome}
                      </option>
                    ))}
                  </select>

                  <div className="modal-botoes">
                    <button
                      className="botao-salvar"
                      onClick={salvarVeiculo}
                    >
                      Salvar
                    </button>

                    <button
                      className="botao-cancelar"
                      onClick={limparFormulario}
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              </div>
            )}

            <input
              type="text"
              placeholder="Pesquisar por placa, modelo ou proprietário..."
              value={pesquisa}
              onChange={e => setPesquisa(e.target.value)}
              style={{
                padding: "12px",
                width: "100%",
                maxWidth: "400px",
                marginBottom: "20px",
                border: "1px solid #cbd5e1",
                borderRadius: "6px"
              }}
            />

            <div className="tabela-container">
              <table>
                <thead>
                  <tr>
                    <th>Placa</th>
                    <th>Modelo</th>
                    <th>Proprietário</th>
                    <th>Ações</th>
                  </tr>
                </thead>

                <tbody>
                  {veiculosFiltrados.map(veiculo => (
                    <tr key={veiculo.id}>
                      <td>{veiculo.placa}</td>
                      <td>{veiculo.modelo}</td>
                      <td>
                        {veiculo.cliente?.nome || "Não informado"}
                      </td>
                      <td>
                        <button onClick={() => editarVeiculo(veiculo)}>
                          Editar
                        </button>

                        <button onClick={() => excluirVeiculo(veiculo.id)}>
                          Excluir
                        </button>
                      </td>
                    </tr>
                  ))}

                  {veiculosFiltrados.length === 0 && (
                    <tr>
                      <td colSpan="4">
                        Nenhum veículo encontrado.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* MOVIMENTAÇÕES */}

        {telaAtual === "movimentacoes" && (
          <h1>Movimentações</h1>
        )}

      </main>

      {/* MODAL DE CONFIRMAÇÃO DE EXCLUSÃO */}

      {itemParaExcluir !== null && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Confirmar exclusão</h2>

            <p>
              Deseja realmente excluir este {tipoExclusao}?
            </p>

            <div className="modal-botoes">
              <button
                className="botao-cancelar"
                onClick={cancelarExclusao}
              >
                Cancelar
              </button>

              <button
                className="botao-salvar"
                onClick={confirmarExclusao}
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;