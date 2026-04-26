import { useState } from "react";

/*
  Esse componente é responsável apenas pela tela de login.

  Ele não sabe quais usuários existem.
  Ele apenas pega o usuário e senha digitados e envia para o App.jsx.

  A função "entrar" vem do App.jsx através das props.
*/
export default function Login({ entrar }) {
  /*
    useState cria uma memória dentro do componente.

    Aqui guardamos os valores digitados nos campos:
    - usuario
    - senha

    Sempre que o usuário digita, esse estado é atualizado.
  */
  const [login, setLogin] = useState({
    usuario: "",
    senha: "",
  });

  /*
    Essa função roda sempre que o usuário digita em algum input.

    O mesmo handleChange serve para o campo "usuario"
    e para o campo "senha".
  */
  function handleChange(e) {
    /*
      e.target representa o input que foi alterado.

      name = nome do input
      value = valor digitado

      Exemplo:
      Se o usuário digitar no input name="usuario",
      então name será "usuario".
    */
    const { name, value } = e.target;

    /*
      Atualizamos o estado login.

      ...login mantém os valores antigos.
      [name]: value altera apenas o campo que foi digitado.

      Exemplo:
      Se name for "senha", altera apenas login.senha.
    */
    setLogin({
      ...login,
      [name]: value,
    });
  }

  /*
    Essa função roda quando o formulário é enviado.

    Ou seja, quando o usuário clica no botão "Entrar".
  */
  function handleSubmit(e) {
    /*
      preventDefault impede a página de recarregar.

      Por padrão, formulários HTML recarregam a página ao enviar.
      No React, normalmente impedimos isso.
    */
    e.preventDefault();

    /*
      Chamamos a função entrar, que veio do App.jsx.

      Enviamos para ela:
      - o usuário digitado
      - a senha digitada

      O App.jsx vai verificar se os dados estão corretos.
    */
    entrar(login.usuario, login.senha);

    /*
      Depois da tentativa de login, limpamos os campos.
    */
    setLogin({
      usuario: "",
      senha: "",
    });
  }

  /*
    O return é a parte visual do componente.
    Tudo aqui aparece na tela.
  */
  return (
    <main className="app">
      <section className="card">
        <h1>Login</h1>
        <p>Entre como cliente ou administrador.</p>

        {/* 
          onSubmit executa handleSubmit quando o formulário é enviado.
        */}
        <form onSubmit={handleSubmit}>
          {/* 
            Input do usuário.

            value conecta o input ao estado.
            onChange atualiza o estado quando digitar.
          */}
          <input
            type="text"
            name="usuario"
            placeholder="Usuário"
            value={login.usuario}
            onChange={handleChange}
          />

          {/* 
            Input da senha.

            type="password" esconde o texto digitado.
          */}
          <input
            type="password"
            name="senha"
            placeholder="Senha"
            value={login.senha}
            onChange={handleChange}
          />

          <button type="submit">Entrar</button>
        </form>

        {/* 
          Apenas uma área de ajuda mostrando os logins disponíveis.
          Isso é útil porque o sistema é só um protótipo.
        */}
        <div className="login-info">
          <p>
            <strong>Cliente 1:</strong> cliente1 / 123
          </p>

          <p>
            <strong>Cliente 2:</strong> cliente2 / 123
          </p>

          <p>
            <strong>Admin:</strong> admin / admin123
          </p>
        </div>
      </section>
    </main>
  );
}
