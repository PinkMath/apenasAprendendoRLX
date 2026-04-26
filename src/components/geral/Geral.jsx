/*
  Esse componente representa o painel do administrador.

  Ele não cria agendamentos.
  Ele apenas recebe a lista completa de agendamentos e mostra tudo.

  Props recebidas do App.jsx:

  usuarioLogado:
    dados do admin logado.

  agendamentos:
    lista com todos os agendamentos criados pelos clientes.

  excluirAgendamento:
    função para excluir um agendamento.

  sair:
    função para sair da conta admin.
*/
export default function Geral({
  usuarioLogado,
  agendamentos,
  excluirAgendamento,
  sair,
}) {
  return (
    <main className="app">
      {/* Card do topo do painel admin */}
      <section className="card">
        <div className="topo">
          <div>
            <h1>Painel Geral</h1>

            {/* Mostra o nome do usuário logado, nesse caso o admin */}
            <p>Bem-vindo, {usuarioLogado.nome}.</p>
          </div>

          {/* Botão para fazer logout */}
          <button onClick={sair}>Sair</button>
        </div>
      </section>

      {/* Card com todos os agendamentos */}
      <section className="card">
        <h2>Todos os agendamentos</h2>

        {/*
          Se a lista geral estiver vazia,
          o admin vê uma mensagem dizendo que não recebeu nada ainda.
        */}
        {agendamentos.length === 0 ? (
          <p className="empty">Nenhum agendamento recebido ainda.</p>
        ) : (
          <div className="lista">
            {/*
              Aqui usamos map para mostrar todos os agendamentos.

              Diferente dos clientes, o admin NÃO usa filter,
              porque ele precisa ver tudo.
            */}
            {agendamentos.map((item) => (
              <div className="agendamento" key={item.id}>
                <div>
                  {/* Nome do cliente que criou o agendamento */}
                  <strong>{item.clienteNome}</strong>

                  {/* Serviço escolhido pelo cliente */}
                  <span>{item.servico}</span>

                  {/* Data e horário do agendamento */}
                  <small>
                    {item.data} às {item.horario}
                  </small>
                </div>

                {/*
                  O admin também pode excluir agendamentos.

                  Quando clica, enviamos o id do agendamento para o App.jsx.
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
