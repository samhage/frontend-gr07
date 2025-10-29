import React, { useState } from 'react';
import InputText from '../components/InputText';
import Button from '../components/Button';
import Table from '../components/Table';
import Select from '../components/Select';

function Admin() {
  const [schoolName, setSchoolName] = useState('');
  const [schools, setSchools] = useState([]);
  const [profName, setProfName] = useState('');
  const [profReg, setProfReg] = useState('');
  const [profSchool, setProfSchool] = useState('');
  const [professors, setProfessors] = useState([]);

  const addSchool = () => {
    if (!schoolName) return alert('Digite o nome da escola!');
    if (schools.find(s => s.Nome === schoolName)) return alert('Escola já cadastrada!');
    setSchools([...schools, { Nome: schoolName }]);
    setSchoolName('');
  };

  const addProfessor = () => {
    if (!profName || !profReg || !profSchool) return alert('Preencha todos os campos!');
    if (professors.find(p => p.Registro === profReg)) return alert('Professor com registro já cadastrado!');
    setProfessors([...professors, { Nome: profName, Registro: profReg, Escola: profSchool }]);
    setProfName('');
    setProfReg('');
    setProfSchool('');
  };

  return (
    <div style={{ maxWidth: 600, margin: '20px auto' }}>
      <h2>Cadastro de Escolas</h2>
      <InputText value={schoolName} onChange={(e) => setSchoolName(e.target.value)} placeholder="Nome da escola" />
      <Button onClick={addSchool}>Adicionar Escola</Button>
      <Table columns={['Nome']} data={schools} />

      <h2 style={{ marginTop: '30px' }}>Cadastro de Professores</h2>
      <InputText value={profName} onChange={(e) => setProfName(e.target.value)} placeholder="Nome do professor" />
      <InputText value={profReg} onChange={(e) => setProfReg(e.target.value)} placeholder="Registro" />
      <Select
        value={profSchool}
        onChange={(e) => setProfSchool(e.target.value)}
        options={schools.map((s) => ({ label: s.Nome, value: s.Nome }))}
      />
      <Button onClick={addProfessor}>Adicionar Professor</Button>
      <Table columns={['Nome', 'Registro', 'Escola']} data={professors} />
    </div>
  );
}

export default Admin;