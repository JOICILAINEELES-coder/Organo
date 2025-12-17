import styled from "styled-components";
import Colaborador from "../Colaborador";

const TimeSec = styled.section`
    text-align: center;
    padding: 32px;
    
`
const TituloTime = styled.h3`
    font-size: 32px;
    border-bottom: 4px solid ;
    display: inline-block;
    padding-bottom: 8px;

`
const Colaboradoresdiv = styled.div`
    display: flex;
    justify-content: space-around;
    margin-top: 32px;
    flex-wrap: wrap;

`

const Time = (props) => {
    const css = {backgroundColor: props.corSecundaria}
    const titulo = {borderColor: props.corPrimaria}

    return (
       (props.colaboradores.length > 0) && <TimeSec style={css}>
            <TituloTime style={titulo}>{props.nome}</TituloTime>
            <Colaboradoresdiv>
            {props.colaboradores.map(colaborador => 
            <Colaborador 
            corDeFundo={props.corPrimaria}
            key={colaborador.nome} 
            nome={colaborador.nome}
            cargo={colaborador.cargo}
            imagem={colaborador.imagem}
            />)}
            </Colaboradoresdiv>
        </TimeSec>
    )
}


export default Time;