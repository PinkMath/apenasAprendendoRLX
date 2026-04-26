import { useState } from "react";

/*
  Esse componente representa a tela do Cliente 2.

  Ele é separado do Cliente 1 para você poder personalizar depois,
  mesmo que agora os dois sejam parecidos.
*/
export default function SegundoUser({
  usuarioLogado,
  agendamentos,
  criarAgendamento,
  excluirAgendamento,
  sair,
}) {
  /*
    Estado do formulário do Cliente 2.

    Aqui ficam temporariamente os dados escolhidos antes de agendar.
  */
  const [form, setForm] = useState({
    servico: "",
    data: "",
    horario: "",
  });

  /*
    Pegamos apenas os agendamentos criados pelo Cliente 2.

    agendamentos tem todos os agendamentos.
    filter separa somente os que pertencem ao usuário logado.
  */
  const meusAgendamentos = agendamentos.filter(
    (item) => item.clienteId === usuarioLogado.id
  );

  /*
    Atualiza o estado do formulário quando o usuário muda algum campo.
  */
  function handleChange(e) {
    const { name, value } = e.target;

    /*
      Copiamos o form atual e mudamos apenas o campo alterado.
    */
    setForm({
      ...form,
      [name]: value,
    });
  }

  /*
    Envia o formulário e cria o agendamento.
  */
  function handleSubmit(e) {
    /*
      Impede a página de recarregar.
    */
    e.preventDefault();

    /*
      Validação simples:
      todos os campos precisam estar preenchidos.
    */
    if (!form.servico || !form.data || !form.horario) {
      alert("Preencha todos os campos");
      return;
    }

    /*
      Montamos o objeto do agendamento do Cliente 2.

      Esse objeto depois será enviado para o App.jsx.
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
      Chamamos a função do App.jsx para realmente salvar o agendamento.
    */
    criarAgendamento(novoAgendamento);

    /*
      Limpamos o formulário depois de salvar.
    */
    setForm({
      servico: "",
      data: "",
      horario: "",
    });
  }

  return (
    <main className="app">
      {/* Área do formulário */}
      <section className="card">
        <div className="topo">
          <div>
            <h1>Olá, {usuarioLogado.nome}</h1>
            <p>Crie um novo agendamento.</p>
          </div>

          <button onClick={sair}>Sair</button>
        </div>

        <form onSubmit={handleSubmit}>
          <select name="servico" value={form.servico} onChange={handleChange}>
            <option value="">Escolha um serviço</option>
            <option value="Corte de cabelo">Corte de cabelo</option>
            <option value="Consulta">Consulta</option>
            <option value="Manutenção">Manutenção</option>
            <option value="Aula particular">Aula particular</option>
          </select>

          <input
            type="date"
            name="data"
            value={form.data}
            onChange={handleChange}
          />

          <input
            type="time"
            name="horario"
            value={form.horario}
            onChange={handleChange}
          />

          <button type="submit">Agendar</button>
        </form>
      </section>

      {/* Área que mostra apenas os agendamentos do Cliente 2 */}
      <section className="card">
        <h2>Meus agendamentos</h2>

        {/*
          Operador ternário:

          condição ? valor se verdadeiro : valor se falso

          Aqui:
          se não tiver agendamento, mostra mensagem.
          se tiver, mostra a lista.
        */}
        {meusAgendamentos.length === 0 ? (
          <p className="empty">Você ainda não criou nenhum agendamento.</p>
        ) : (
          <div className="lista">
            {meusAgendamentos.map((item) => (
              <div className="agendamento" key={item.id}>
                <div>
                  <strong>{item.servico}</strong>
                  <small>
                    {item.data} às {item.horario}
                  </small>
                </div>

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
