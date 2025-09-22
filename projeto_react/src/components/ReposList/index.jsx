import { useState,useEffect } from "react";
import style from './ReposList.module.css';

const reposList = (props) =>{
    const [repos, setRepos] = useState([]);
    const [carregando, setCarregando] = useState(true);

    useEffect(()=>{
        setCarregando(true)
        fetch(`https://api.github.com/users/${props.nomeUsuario}/repos`)
        .then(res =>res.json())
        .then(resposta =>{
            setTimeout(()=>{
                setCarregando(false);
                setRepos(resposta);
            },3000)
                
        })
    },[props.nomeUsuario])

    return (
        <div className='container'>
        {carregando ? (
            <h1>Carregando. . .</h1>)
            :(
            <ul className={style.list}>   
            {repos.map(({name,language,html_url,id}) =>(//Aqui eu desestruturei o repos, e ao ínves de eu ter que passar um item e depois nas tags ter que fazer
                                                // um Item.Name e o resto, eu apenas passo corretamente na desestruturação os atributos que eu quero pegar
                <li className={style.listItem} key={id}>
                    <div className={style.listItemName}>
                        <b>Nome:</b>{name}
                    </div>
                    <div className={style.listLanguage}>
                        <b>Linguagem:</b>{language}
                    </div>
                    <div>
                        <a className={style.listItemLink} target="_blank" href={html_url}>Visitar no Github</a>
                    </div>
                </li>
            ))}
            </ul>

            )
        }
        </div>
    )
}

export default reposList;