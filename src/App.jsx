import { useEffect, useState } from "react";
import "./App.css";

import Login from "./components/login/Login";
import PrimeiroUser from "./components/primeiroUser/PrimeiroUser";
import SegundoUser from "./components/segundoUser/SegundoUser";
import Geral from "./components/geral/Geral";

/*
  Lista fixa dos usuários do sistema.

  Isso é apenas para estudo.
  Em um projeto real, isso ficaria em um banco de dados
  ou no Firebase Authentication.
  */
const usuarios = [
  {
    id: 1,
    usuario: "cliente1",
    senha: "123",
    tipo: "cliente",
    nome: "Cliente 1",
  },
  {
    id: 2,
    usuario: "cliente2",
    senha: "123",
    tipo: "cliente",
    nome: "Cliente 2",
  },
  {
    id: 3,
    usuario: "admin",
    senha: "admin123",
    tipo: "admin",
    nome: "Administrador",
  },
];

/*
  Essa função busca os agendamentos salvos no localStorage.

  Colocamos em uma função separada para reutilizar em vários lugares.
  */
function buscarAgendamentosSalvos() {
  const dados = localStorage.getItem("agendamentos");

  if (!dados) {
    return [];
  }

  return JSON.parse(dados);
}

/*
  Essa função salva a lista de agendamentos no localStorage.
  */
function salvarAgendamentos(lista) {
  localStorage.setItem("agendamentos", JSON.stringify(lista));
}

export default function App() {
  /*
    Aqui carregamos o usuário logado logo no início.

    Se tiver usuário salvo no localStorage, ele já entra logado.
    Se não tiver, começa como null.
    */
  const [usuarioLogado, setUsuarioLogado] = useState(() => {
    const usuarioSalvo = localStorage.getItem("usuarioLogado");

    if (usuarioSalvo) {
      return JSON.parse(usuarioSalvo);
    }

    return null;
  });

  /*
    Aqui carregamos os agendamentos logo no início.

    Isso evita o bug de começar com [] e acabar sobrescrevendo
    os agendamentos que já existiam.
    */
  const [agendamentos, setAgendamentos] = useState(() => {
    return buscarAgendamentosSalvos();
  });

  /*
    Esse useEffect escuta mudanças feitas em outras abas/janelas.

    Exemplo:
    - Admin está aberto na janela 1
    - Cliente agenda na janela 2
    - A janela do admin recebe a atualização
    */
  useEffect(() => {
    function atualizarPorStorage(event) {
      if (event.key === "agendamentos") {
        setAgendamentos(buscarAgendamentosSalvos());
      }
    }

    window.addEventListener("storage", atualizarPorStorage);

    return () => {
      window.removeEventListener("storage", atualizarPorStorage);
    };
  }, []);

  /*
    Esse useEffect é um reforço.

    A cada 1 segundo, ele lê o localStorage de novo.
    Assim, mesmo se o evento "storage" não funcionar,
    o admin ainda atualiza.
    */
  useEffect(() => {
    const intervalo = setInterval(() => {
      const agendamentosAtualizados = buscarAgendamentosSalvos();

      setAgendamentos(agendamentosAtualizados);
    }, 1000);

    return () => {
      clearInterval(intervalo);
    };
  }, []);

  /*
    Função de login.

    Ela recebe o usuário e senha digitados no Login.jsx.
    */
  function entrar(usuarioDigitado, senhaDigitada) {
    const usuarioEncontrado = usuarios.find(
      (item) =>
      item.usuario === usuarioDigitado && item.senha === senhaDigitada
    );

    if (!usuarioEncontrado) {
      alert("Usuário ou senha incorretos");
      return;
    }

    setUsuarioLogado(usuarioEncontrado);
    localStorage.setItem("usuarioLogado", JSON.stringify(usuarioEncontrado));
  }

  /*
    Função para sair.

    Ela remove apenas o usuário logado.
    Os agendamentos continuam salvos.
    */
  function sair() {
    setUsuarioLogado(null);
    localStorage.removeItem("usuarioLogado");
  }

  /*
    Função para criar agendamento.

    Essa função é chamada pelo PrimeiroUser.jsx ou SegundoUser.jsx.
    */
  function criarAgendamento(novoAgendamento) {
    /*
      Primeiro buscamos a lista mais atual do localStorage.

      Isso é importante porque pode ter outro usuário criando
      agendamento em outra janela.
      */
    const listaAtual = buscarAgendamentosSalvos();

    /*
      Criamos uma nova lista com o agendamento novo.
      */
    const novaLista = [...listaAtual, novoAgendamento];

    /*
      Salvamos no estado do React para atualizar a tela atual.
      */
    setAgendamentos(novaLista);

    /*
      Salvamos no localStorage para o admin conseguir receber.
      */
    salvarAgendamentos(novaLista);
  }

  /*
    Função para excluir agendamento.

    Pode ser usada tanto pelo admin quanto pelos clientes.
    */
  function excluirAgendamento(id) {
    const listaAtual = buscarAgendamentosSalvos();

    const novaLista = listaAtual.filter((item) => item.id !== id);

    setAgendamentos(novaLista);
    salvarAgendamentos(novaLista);
  }

  /*
    Se ninguém estiver logado, mostramos a tela de login.
    */
  if (!usuarioLogado) {
    return <Login entrar={entrar} />;
  }

  /*
    Se o usuário for admin, mostramos o painel geral.
    */
  if (usuarioLogado.tipo === "admin") {
    return (
      <Geral
      usuarioLogado={usuarioLogado}
      agendamentos={agendamentos}
      excluirAgendamento={excluirAgendamento}
      sair={sair}
      />
    );
  }

  /*
    Se for o Cliente 1, mostramos a tela do primeiro usuário.
    */
  if (usuarioLogado.id === 1) {
    return (
      <PrimeiroUser
      usuarioLogado={usuarioLogado}
      agendamentos={agendamentos}
      criarAgendamento={criarAgendamento}
      excluirAgendamento={excluirAgendamento}
      sair={sair}
      />
    );
  }

  /*
    Se for o Cliente 2, mostramos a tela do segundo usuário.
    */
  if (usuarioLogado.id === 2) {
    return (
      <SegundoUser
      usuarioLogado={usuarioLogado}
      agendamentos={agendamentos}
      criarAgendamento={criarAgendamento}
      excluirAgendamento={excluirAgendamento}
      sair={sair}
      />
    );
  }

  return null;
}
