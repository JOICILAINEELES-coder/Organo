import styled from "styled-components";


const ImagemHeader = styled.img`
    background-color: #6278f7;
    text-align: center;
    width: 100%;
    
`


function Banner() {
    return (
        <ImagemHeader src="/imagens/header.png" alt="Banner principal da página do Organo" />
        
    )
}


export default Banner;