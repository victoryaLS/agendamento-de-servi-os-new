const ActionCards = ({ onOpenModal }) => {
  const cards = [
    {
      id: 'cadastrarCliente',
      icon: '👤➕',
      title: 'Cadastrar<br/>Cliente',
      description: 'Adicionar clientes<br/>ao sistema'
    },
    {
      id: 'novoAgendamento',
      icon: '📅➕',
      title: 'Novo<br/>Agendamento',
      description: 'Agenciar novos<br/>serviços'
    },
    {
      id: 'relatorios',
      icon: '📊',
      title: 'Relatórios<br/>Financeiros',
      description: 'Ver receitas e<br/>despesas'
    },
    {
      id: 'formasPagamento',
      icon: '💳',
      title: 'Formas<br/>de Pagamento',
      description: 'Configurar<br/>métodos'
    }
  ];

  return (
    <section className="action-cards">
      {cards.map(card => (
        <div 
          key={card.id}
          className="card" 
          onClick={() => onOpenModal(card.id)}
        >
          <div className="card-icon">{card.icon}</div>
          <h3 dangerouslySetInnerHTML={{ __html: card.title }} />
          <p dangerouslySetInnerHTML={{ __html: card.description }} />
        </div>
      ))}
    </section>
  );
};

export default ActionCards;
