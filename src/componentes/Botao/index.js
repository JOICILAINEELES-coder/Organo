import styled from "styled-components";

const BotaoCard = styled.button`
    background-color: #6278f7;
    border-radius: 10px;
    color: #fff;
    font-weight: 700;
    font-size: 18px;
    padding: 32px;
    border: none;
    cursor: pointer;
    margin: 32px 0;

&:hover {
    color: #95ffd4;
}
`

const Botao = (Props) => {
    return (
        <BotaoCard>{Props.children}</BotaoCard>
    )

}


export default Botao;