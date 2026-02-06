import { useMemo, useState } from 'react';

const Calendario = ({ onSelectDate }) => {
  const hoje = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [mesAtual, setMesAtual] = useState(new Date().getMonth());
  const [anoAtual, setAnoAtual] = useState(new Date().getFullYear());
  const [diaSelecionado, setDiaSelecionado] = useState(null);

  const meses = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const diasSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  const getDiasNoMes = (mes, ano) => new Date(ano, mes + 1, 0).getDate();
  const getPrimeiroDiaSemana = (mes, ano) => new Date(ano, mes, 1).getDay();

  // ✅ verifica se um dia (data completa) está no passado
  const isPastDate = (ano, mes, dia) => {
    const d = new Date(ano, mes, dia);
    d.setHours(0, 0, 0, 0);
    return d < hoje;
  };

  // ✅ bloqueia navegar para mês/ano anteriores ao atual
  const podeIrParaMes = (ano, mes) => {
    const anoHoje = hoje.getFullYear();
    const mesHoje = hoje.getMonth();
    if (ano < anoHoje) return false;
    if (ano === anoHoje && mes < mesHoje) return false;
    return true;
  };

  const gerarCalendario = () => {
    const diasNoMes = getDiasNoMes(mesAtual, anoAtual);
    const primeiroDia = getPrimeiroDiaSemana(mesAtual, anoAtual);
    const diasMesAnterior = getDiasNoMes(mesAtual - 1, anoAtual);

    const dias = [];

    // dias do mês anterior (preenchimento)
    for (let i = primeiroDia - 1; i >= 0; i--) {
      dias.push({
        dia: diasMesAnterior - i,
        outroMes: true,
        hoje: false,
        passado: false
      });
    }

    // dias do mês atual
    for (let i = 1; i <= diasNoMes; i++) {
      const isHoje =
        i === hoje.getDate() &&
        mesAtual === hoje.getMonth() &&
        anoAtual === hoje.getFullYear();

      const passado = isPastDate(anoAtual, mesAtual, i);

      dias.push({
        dia: i,
        outroMes: false,
        hoje: isHoje,
        passado
      });
    }

    // dias do próximo mês (preenchimento)
    const diasRestantes = 42 - dias.length;
    for (let i = 1; i <= diasRestantes; i++) {
      dias.push({
        dia: i,
        outroMes: true,
        hoje: false,
        passado: false
      });
    }

    return dias;
  };

  const handleMesChange = (e) => {
    const novoMes = parseInt(e.target.value, 10);
    if (!podeIrParaMes(anoAtual, novoMes)) return; // ✅ bloqueia passado
    setMesAtual(novoMes);
    setDiaSelecionado(null);
  };

  const handleAnoChange = (e) => {
    const novoAno = parseInt(e.target.value, 10);
    if (!podeIrParaMes(novoAno, mesAtual)) return; // ✅ bloqueia passado
    setAnoAtual(novoAno);
    setDiaSelecionado(null);
  };

  const mudarMes = (direcao) => {
    let novoMes = mesAtual + direcao;
    let novoAno = anoAtual;

    if (novoMes > 11) {
      novoMes = 0;
      novoAno++;
    } else if (novoMes < 0) {
      novoMes = 11;
      novoAno--;
    }

    if (!podeIrParaMes(novoAno, novoMes)) return; // ✅ não deixa ir pro passado

    setMesAtual(novoMes);
    setAnoAtual(novoAno);
    setDiaSelecionado(null);
  };

  const handleDiaClick = (diaObj) => {
    // ✅ só permite clicar em dias do mês atual e que não sejam passados
    if (diaObj.outroMes) return;
    if (diaObj.passado) return;

    const dataCompleta = new Date(anoAtual, mesAtual, diaObj.dia);
    dataCompleta.setHours(0, 0, 0, 0);

    setDiaSelecionado(diaObj.dia);

    if (onSelectDate) {
      onSelectDate(dataCompleta);
    }
  };

  const dias = gerarCalendario();

  // ✅ desabilita botão voltar se o mês/ano atual já é o "mínimo" permitido
  const isMesMinimo =
    anoAtual === hoje.getFullYear() && mesAtual === hoje.getMonth();

  return (
    <div className="calendario">
      <div className="calendario-header">
        <button onClick={() => mudarMes(-1)} disabled={isMesMinimo}>◀</button>

        <select value={mesAtual} onChange={handleMesChange}>
          {meses.map((mes, index) => {
            const disabled = !podeIrParaMes(anoAtual, index);
            return (
              <option key={index} value={index} disabled={disabled}>
                {mes}
              </option>
            );
          })}
        </select>

        <select value={anoAtual} onChange={handleAnoChange}>
          {[2024, 2025, 2026].map((ano) => {
            const disabled = ano < hoje.getFullYear();
            return (
              <option key={ano} value={ano} disabled={disabled}>
                {ano}
              </option>
            );
          })}
        </select>

        <button onClick={() => mudarMes(1)}>▶</button>
      </div>

      <div className="calendario-grid">
        {diasSemana.map(dia => (
          <div key={dia} className="dia-semana">{dia}</div>
        ))}

        {dias.map((diaObj, index) => (
          <div
            key={index}
            className={[
              'dia',
              diaObj.outroMes ? 'outro-mes' : '',
              diaObj.hoje ? 'hoje' : '',
              (!diaObj.outroMes && diaObj.dia === diaSelecionado) ? 'selecionado' : '',
              (!diaObj.outroMes && diaObj.passado) ? 'dia-passado' : ''
            ].join(' ')}
            onClick={() => handleDiaClick(diaObj)}
            style={{
              pointerEvents: (!diaObj.outroMes && diaObj.passado) ? 'none' : 'auto',
              opacity: (!diaObj.outroMes && diaObj.passado) ? 0.4 : 1,
              cursor: (!diaObj.outroMes && diaObj.passado) ? 'not-allowed' : 'pointer'
            }}
          >
            {diaObj.dia}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendario;
