import React, { useState } from "react";
import "./App.css";

function App() {
  const [tela, setTela] = useState("login");

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const [emailLogin, setEmailLogin] = useState("");
  const [senhaLogin, setSenhaLogin] = useState("");

  const [logado, setLogado] = useState(false);

  const [servico, setServico] = useState("");
  const [valor, setValor] = useState("");
  const [data, setData] = useState("");
  const [horario, setHorario] = useState("");

  const [agendamento, setAgendamento] = useState(null);
const [isAdmin, setIsAdmin] = useState(false);

const [precoSocial, setPrecoSocial] = useState("R$ 30,00");
const [precoDegrade, setPrecoDegrade] = useState("R$ 40,00");
const [precoBarba, setPrecoBarba] = useState("R$ 20,00");
const [precoCombo, setPrecoCombo] = useState("R$ 50,00");
  function cadastrar() {
    const usuario = {
      nome,
      email,
      senha,
    };

    localStorage.setItem("usuario", JSON.stringify(usuario));

    alert("Cadastro realizado com sucesso!");
    setTela("login");
  }

  function login() {
function login() {

  // ADMIN
  if (
    emailLogin === "adm@gmail.com" &&
    senhaLogin === "adm123"
  ) {
    setIsAdmin(true);
    setLogado(true);
    return;
  }

  // CLIENTE
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  if (
    usuario &&
    usuario.email === emailLogin &&
    usuario.senha === senhaLogin
  ) {
    setIsAdmin(false);
    setLogado(true);
  } else {
    alert("Email ou senha incorretos!");
  }
}
function selecionarServico(e) {
  const serv = e.target.value;

  setServico(serv);

  if (serv === "Corte Social") setValor(precoSocial);
  if (serv === "Degradê") setValor(precoDegrade);
  if (serv === "Barba") setValor(precoBarba);
  if (serv === "Corte + Barba") setValor(precoCombo);
}

  function confirmarAgendamento() {
    if (!servico || !data || !horario) {
      alert("Preencha todos os campos!");
      return;
    }

    setAgendamento({
      servico,
      valor,
      data,
      horario,
    });

    alert("Agendamento realizado com sucesso!");
  }

  function cancelarAgendamento() {
    setAgendamento(null);
    alert("Agendamento cancelado!");
  }
if (logado) {
  return (
    <div>Teste</div>
  );
}

  return (
    <div className="container">
      <div className="card">
        <div className="logo">💈</div>

        <h1>💈 Barba Negra 💈</h1>

        {tela === "login" && (
          <>
            <input
              type="email"
              placeholder="Email"
              className="input"
              onChange={(e) => setEmailLogin(e.target.value)}
            />

            <input
              type="password"
              placeholder="Senha"
              className="input"
              onChange={(e) => setSenhaLogin(e.target.value)}
            />

            <button className="botao" onClick={login}>
              Entrar
            </button>

            <p>
              <span
                className="link"
                onClick={() => setTela("esqueci")}
              >
                Esqueci minha senha
              </span>
            </p>

            <p>
              Não possui conta?
              <span
                className="link"
                onClick={() => setTela("cadastro")}
              >
                Cadastre-se
              </span>
            </p>
          </>
        )}

        {tela === "cadastro" && (
          <>
            <input
              type="text"
              placeholder="Nome"
              className="input"
              onChange={(e) => setNome(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email"
              className="input"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Senha"
              className="input"
              onChange={(e) => setSenha(e.target.value)}
            />

            <button className="botao" onClick={cadastrar}>
              Cadastrar
            </button>

            <p>
              Já possui conta?
              <span
                className="link"
                onClick={() => setTela("login")}
              >
                Entrar
              </span>
            </p>
          </>
        )}

        {tela === "esqueci" && (
          <>
            <h2>Recuperar Senha</h2>

            <input
              type="email"
              placeholder="Digite seu email"
              className="input"
            />

            <button
              className="botao"
              onClick={() =>
                alert(
                  "Se este email estiver cadastrado, enviaremos instruções."
                )
              }
            >
              Enviar
            </button>

            <p>
              <span
                className="link"
                onClick={() => setTela("login")}
              >
                Voltar para Login
              </span>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default App;