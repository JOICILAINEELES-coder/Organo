
import styled from "styled-components";


const CampoNome = styled.div`
    margin: 24px 0;
`
const LabelNome = styled.label`
    display: block;
    margin-bottom: 8px;
    font-size: 24px;

`
const InputNome = styled.input`
   background-color: #fff;
   box-shadow: 10px 10px 30px rgba(0, 0, 0, 0.6);
   width: 100%;
   border: none;
   font-size: 24px;
   padding: 24px;
   box-sizing: border-box;
`

const CampoTexto = (props) => {
    

    const aoDigitado = (evento) => {
        props.aoAlterado(evento.target.value);
        
    }
    return (
        <CampoNome>
            <LabelNome> {props.label}</LabelNome>
            <InputNome 
            value={props.valor} 
            onChange={aoDigitado} 
            required={props.obrigatorio} 
            placeholder={props.placeholder} />
        </CampoNome>
    )
}

export default CampoTexto;