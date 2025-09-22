// import {PI as numeroPi ,GTM_BRASIL as horarioDoBrasil} from './testeImport';//Mudando o nome das constantes importadas
// import TurmaDoNonoAno from './nomes';// Para arquivo sem chaves, posso dar qualquer nome para a importação
import { useState } from 'react';
import Perfil from './components/Perfil';//O nome das inportações que damos devem ser sempre com letra Maiúscula
import Formulario from './components/Formulario';
import Repositorio from './components/ReposList';

function App() {

  // const nome = 'Mestre';
  // // let tempo = true;
  // function saudacao(nomeUser){
  //   return `Bom dia ${nomeUser}`;
  // }
  
  // const [componenteIniciado, setComponenteIniciado] = useState(true)
  const [usuario, setUsuario] = useState('');
  return(
    <>
    <input type="text" onBlur={usuario => setUsuario(usuario.target.value)} />
      {/* {componenteIniciado && (
        <Formulario/>
      )} */}

      {usuario.length > 2 && (
        <>
          <Perfil nomeUsuario={usuario}/>
          <Repositorio nomeUsuario={usuario}/>
        </>
      )}

      {/* <button type="button" onClick={()=>setComponenteIniciado(!componenteIniciado)}>Componente</button>
      <h1>{saudacao(nome)}</h1> */}
      {/* <p>Como estás mano{TurmaDoNonoAno}?</p>
      <h3>{tempo ? horarioDoBrasil : numeroPi}</h3> */}
    </>
  )
}

export default App
