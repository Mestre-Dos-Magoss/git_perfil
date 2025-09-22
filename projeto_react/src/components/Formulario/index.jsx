import { useState, useEffect } from "react";

const formulario = () =>{
    let [materiaA, setMateriaA] = useState(0);
    let [materiaB, setMateriaB] = useState(0);
    let [materiaC, setMateriaC] = useState(0);
    let [nome, setNome] = useState('');

    let soma = materiaA+materiaB+materiaC;
    let media = soma/3;
    
    const alteraNome = (evento) =>{
        // setNome(evento.target.value);
        // console.log(nome);
        setNome((estadoAnterior)=>{//Aqui eu peguei o estado de setNome antes de ele receber a sua alteração, ou sejá, o estado anterior
            console.log(estadoAnterior)
            return setNome(evento.target.value); //e aqui eu atribuo o valor que entrou ao setNome, dando a ele um novo estado com base em um já existente
        })
    }

    useEffect(()=>{
        console.log('O componente iniciou!');   

        return ()=>{
            console.log('O componente finalizou!');
        }
    },[])
    
    useEffect(()=>{
        console.log('O nome foi alterado')
    },[nome])

    function Resultado(){
        if(media>=7){
            return(
                <p>Olá {nome}, Você foi aprovado!</p>
            )
        }
        else{
            return(
                <p>Olá {nome}, Você foi reprovado!</p>
            )
        }
    }

    return(
        <div>
            <ul>
                {[1,2,3,5,6,7,8,9,10].map(item =>(
                    <h1 key={item}>{item}</h1>))}
            </ul>
            <input type="text" placeholder="Insira o seu nome" onChange={alteraNome} />
            <input type="number" placeholder="Nota da materia A" onChange={(evento)=> setMateriaA(parseInt(evento.target.value))} />
            <input type="number" placeholder="Nota da materia B" onChange={(evento)=> setMateriaB(parseInt(evento.target.value))}/>
            <input type="number" placeholder="Nota da materia C" onChange={(evento)=> setMateriaC(parseInt(evento.target.value))}/>
            <p>{Resultado()}</p>
        </div>
    )
}

export default formulario;  