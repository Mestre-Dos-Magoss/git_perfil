import style from './perfil.module.css';
export default ({nomeUsuario}) => {//Posso tanto utilizar o props e passar o props.nome, ou endereço lá em baixo, como
    //desestruturar por aqui nos argumentos da função, ou criar uma constante e fazer a desetruturação normal
    // const {endereco,nome} = props;
    // const usuario = {
    //     nome:'mestre-dos-magos',//pegar o nome da APi
    //     avatar:'https://github.com/Mestre-Dos-Magoss.png',
    // }

    return (
        <header className={style.header}>
            {/* {JSON.stringify(props)} */}
            <img className={style.avatar} src={`https://github.com/${nomeUsuario}.png`} alt="" />
            <h3 className={style.name} >mestre-dos-magoss</h3>
        </header>
    )
}

// export default perfil;