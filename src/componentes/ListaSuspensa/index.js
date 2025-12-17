import styled from "styled-components";

const ListaItem = styled.div`
     display: block;
     margin-bottom: 8px;
     font-size: 24px;

 `
const  Selecionar = styled.select`
     background-color: #fff;
     box-shadow: 10px 10px 30px rgba(0, 0, 0, 0.6);
     width: 100%;
     border: none;
     font-size: 24px;
     padding: 24px;
     box-sizing: border-box;

`


const ListaSuspensa = (Props) => {
    return (
    <ListaItem>
        <label>{Props.label}</label> 
        <Selecionar 
        onChange={evento => Props.aoAlterado(evento.target.value)}
         value={Props.valor}
         required={Props.obrigatorio}
        >
         <option value=""></option>
            {Props.itens.map(item => <option key={item}>{item}</option>) }
        </Selecionar>
    </ListaItem>
    )
}
 

export default ListaSuspensa;