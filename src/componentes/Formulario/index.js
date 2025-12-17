import styled from "styled-components";
import CampoTexto from "../CampoTexto/CampoTexto";
import ListaSuspensa from "../ListaSuspensa";
import Botao from "../Botao";
import React, { useState } from "react";


const DadosFormulario = styled.section`
    display: flex;
    justify-content: center;
    margin: 80px 0;
`
const Dados = styled.form`
    width: 80%;
    background-color: #f2f2f2;
    border-radius: 20px;
    padding: 36px 64px;

`
const TituloDados = styled.h2`
    display: flex;
    justify-content: center;
    margin-bottom: 40px;
`
const Formulario = (props) => {
    const [nome, setNome] = useState('');
    const [cargo, setCargo] = useState('');
    const [imagem, setImagem] = useState('');
    const [time, setTime] = useState(props.NomeTimes[0]);
       

    const aoSalvar = (evento) => {
       evento.preventDefault();
       console.log('Formulário enviado =>', nome, cargo, imagem,time);
       props.aoColaboradorCadastrado({
        nome: nome,
        cargo: cargo, 
        imagem: imagem,
        time: time
       })
         setNome('');
         setCargo('');
         setImagem('');
         setTime('');
}


    return (
      <DadosFormulario>
        <Dados onSubmit={aoSalvar}>
            <TituloDados>Preencha os dados para criar o card do colaborador</TituloDados>
             <CampoTexto obrigatorio={true} label="Nome" placeholder="Digite seu nome" valor={nome} aoAlterado={valor => setNome(valor)} /> 
             <CampoTexto obrigatorio={true} label="Cargo" placeholder="Digite seu cargo" valor={cargo} aoAlterado={valor => setCargo(valor)} />
             <CampoTexto 
             label="Imagem" 
             placeholder="Insira uma imagem" 
             valor={imagem} 
             aoAlterado={valor => setImagem(valor)} /> 
             <ListaSuspensa obrigatorio={true} label="Time" itens={props.NomeTimes} valor={time} aoAlterado={valor => setTime(valor)} />
             <Botao>Criar Card</Botao>
        </Dados>
      </DadosFormulario>
    )
}


export default Formulario;