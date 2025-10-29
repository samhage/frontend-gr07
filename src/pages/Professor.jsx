import React, { useState } from 'react';
import InputText from '../components/InputText';
import Button from '../components/Button';
import Table from '../components/Table';

function Professor() {
  const [discipline, setDiscipline] = useState('');
  const [schedule, setSchedule] = useState('');
  const [myDisciplines, setMyDisciplines] = useState([]);

  const addDiscipline = () => {
    if (!discipline || !schedule) return alert('Preencha todos os campos!');
    if (myDisciplines.find(d => d.Disciplina === discipline)) return alert('Disciplina já adicionada!');
    setMyDisciplines([...myDisciplines, { Disciplina: discipline, Horário: schedule }]);
    setDiscipline('');
    setSchedule('');
  };

  return (
    <div style={{ maxWidth: 600, margin: '20px auto' }}>
      <h2>Minhas Disciplinas</h2>
      <InputText value={discipline} onChange={(e) => setDiscipline(e.target.value)} placeholder="Nome da disciplina" />
      <InputText value={schedule} onChange={(e) => setSchedule(e.target.value)} placeholder="Horário (ex: 08:00 - 10:00)" />
      <Button onClick={addDiscipline}>Adicionar Disciplina</Button>
      <Table columns={['Disciplina', 'Horário']} data={myDisciplines} />
    </div>
  );
}

export default Professor;