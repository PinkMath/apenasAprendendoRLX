import { useState } from "react";

/*
  Esse componente representa a tela do Cliente 1.

  Ele recebe várias informações do App.jsx através das props:

  usuarioLogado:
    informações do usuário que está logado.

  agendamentos:
    lista com todos os agendamentos do sistema.

  criarAgendamento:
    função do App.jsx usada para criar um novo agendamento.

  excluirAgendamento:
    função do App.jsx usada para excluir um agendamento.

  sair:
    função do App.jsx usada para fazer logout.
*/
export default function PrimeiroUser({
  usuarioLogado,
  agendamentos,
  criarAgendamento,
  excluirAgendamento,
  sair,
}) {
  /*
    Esse estado guarda os valores do formulário do Cliente 1.

    O usuário escolhe:
    - serviço
    - data
    - horário
  */
  const [form, setForm] = useState({
    servico: "",
    data: "",
    horario: "",
  });

  /*
    Aqui filtramos a lista de agendamentos.

    Como o App.jsx guarda todos os agendamentos,
    precisamos mostrar para o Cliente 1 apenas os dele.

    filter cria uma nova lista apenas com os itens
    que passam na condição.

    Condição:
    item.clienteId === usuarioLogado.id

    Ou seja:
    mostra apenas agendamentos criados pelo usuário atual.
  */
  const meusAgendamentos = agendamentos.filter(
    (item) => item.clienteId === usuarioLogado.id
  );

  /*
    Essa função atualiza os campos do formulário.

    Ela funciona para o select, input de data e input de horário.
  */
  function handleChange(e) {
    const { name, value } = e.target;

    /*
      Mantemos os valores antigos com ...form
      e alteramos apenas o campo que mudou.
    */
    setForm({
      ...form,
      [name]: value,
    });
  }

  /*
    Essa função cria um novo agendamento.

    Ela roda quando o Cliente 1 clica em "Agendar".
  */
  function handleSubmit(e) {
    e.preventDefault();

    /*
      Verificamos se todos os campos foram preenchidos.

      Se faltar algo, mostramos um alerta e paramos a função.
    */
    if (!form.servico || !form.data || !form.horario) {
      alert("Preencha todos os campos");
      return;
    }

    /*
      Criamos o objeto do novo agendamento.

      id:
        identifica esse agendamento.
        Date.now() gera um número baseado no horário atual.

      clienteId:
        guarda o id do usuário que criou o agendamento.

      clienteNome:
        guarda o nome do cliente para o admin conseguir ver.

      servico, data, horario:
        vêm do formulário.
    */
    const novoAgendamento = {
      id: Date.now(),
      clienteId: usuarioLogado.id,
      clienteNome: usuarioLogado.nome,
      servico: form.servico,
      data: form.data,
      horario: form.horario,
    };

    /*
      Enviamos o agendamento novo para o App.jsx.

      O App.jsx é quem salva na lista geral e no localStorage.
    */
    criarAgendamento(novoAgendamento);

    /*
      Depois de criar o agendamento, limpamos o formulário.
    */
    setForm({
      servico: "",
      data: "",
      horario: "",
    });
  }

  return (
    <main className="app">
      {/* Card principal com formulário */}
      <section className="card">
        <div className="topo">
          <div>
            <h1>Olá, {usuarioLogado.nome}</h1>
            <p>Crie um novo agendamento.</p>
          </div>

          {/* Botão para sair da conta */}
          <button onClick={sair}>Sair</button>
        </div>

        {/* Formulário de agendamento */}
        <form onSubmit={handleSubmit}>
          {/* Campo para escolher serviço */}
          <select name="servico" value={form.servico} onChange={handleChange}>
            <option value="">Escolha um serviço</option>
            <option value="Corte de cabelo">Corte de cabelo</option>
            <option value="Consulta">Consulta</option>
            <option value="Manutenção">Manutenção</option>
            <option value="Aula particular">Aula particular</option>
          </select>

          {/* Campo de data */}
          <input
            type="date"
            name="data"
            value={form.data}
            onChange={handleChange}
          />

          {/* Campo de horário */}
          <input
            type="time"
            name="horario"
            value={form.horario}
            onChange={handleChange}
          />

          <button type="submit">Agendar</button>
        </form>
      </section>

      {/* Card com os agendamentos do cliente */}
      <section className="card">
        <h2>Meus agendamentos</h2>

        {/* 
          Se o cliente não tiver agendamentos, mostramos uma mensagem.

          Caso tenha, usamos map para criar um card para cada agendamento.
        */}
        {meusAgendamentos.length === 0 ? (
          <p className="empty">Você ainda não criou nenhum agendamento.</p>
        ) : (
          <div className="lista">
            {/*
              map percorre a lista meusAgendamentos.

              Para cada item, ele cria uma div na tela.
            */}
            {meusAgendamentos.map((item) => (
              <div className="agendamento" key={item.id}>
                <div>
                  <strong>{item.servico}</strong>
                  <small>
                    {item.data} às {item.horario}
                  </small>
                </div>

                {/* 
                  Ao clicar em excluir, enviamos o id do agendamento
                  para a função excluirAgendamento.
                */}
                <button onClick={() => excluirAgendamento(item.id)}>
                  Excluir
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
