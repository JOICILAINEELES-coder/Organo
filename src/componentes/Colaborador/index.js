import styled from "styled-components";

const Colaboradoresdiv = styled.div`
    width: 280px;
`
const Cabecalho = styled.div`
    background-color: ${props => props.corDeFundo};
    border-radius: 10px 10px 0 0;
    height: 100px;
`

const ColaboradorImg = styled.img`
    width: 100px;
    border-radius: 50%;
    display: block;
    margin: -50px auto 0;
    object-fit: cover;
`

const Rodape = styled.div`
    background-color: #ffffff;
    box-shadow: 5px 5px 15px rgba(0, 0, 0, 0.08);
    border-radius: 0 0 10px 10px;
    padding-top: 50px;
    padding-bottom: 40px;
    text-align: center;

`
const Rodapeh4 = styled.h4`
    color: #6278f7;
    font-size: 18px;
    line-height: 22px;
`

const Colaborador = (props) => {
    return (
        <Colaboradoresdiv>
            <Cabecalho style={{backgroundColor: props.corDeFundo}}>
              {props.imagem ? (
                <ColaboradorImg src={props.imagem} alt={props.nome} /> 
              ) : (
               <div style={{paddingTop: '50px'}}>Sem Foto</div>
              )}
            </Cabecalho>
            <Rodape>
               <Rodapeh4>{props.nome}</Rodapeh4>
               <h5>{props.cargo}</h5>
            </Rodape>
            
        </Colaboradoresdiv>
    )

}


export default Colaborador;