import styled, { keyframes } from "styled-components"


const animate = keyframes`
    0% { transform:scale(0.94); opacity:0.5;  }
    30%, 100% { transform:scale(1); opacity:1; }
`;

export const Addition = styled.div`
    .line_par{
       padding:18px 0px;
       position:relative;
       display:flex;
       align-items:center;
       justify-content:center;
       &::before{
            content:'';
            position:absolute;
            height:1px;
            width:100%;
            top:50%;
            left:0;
            z-index:0;
            background-color:red;
            background-color: ${props => props.theme.sectionBorderColor};
       }
       .line_text{
            position:relative;
            z-index:1;
            background-color: ${props => props.theme.boxBackground};
            padding:0px 10px;
            font-size:10px;
            color:${props=>props.theme.lightTextColor};
       }
    }
`
export const Container = styled.div`
    height:100vh;
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    .middle_body{
        animation: ${animate} 1s ease;
        width:440px;
        height:auto;
        border-radius: ${props => props.theme.borderRadius};
        box-shadow: 0px 20px 60px rgba(23, 24, 33, 0.04);
        background-color: ${props => props.theme.boxBackground};
        display:flex;
        align-items:center;
        gap:15px;
        margin-bottom:10rem;
        @media (max-width:400px){
           width:100%;
           padding:0px 15px;
           padding-top:4rem;
        }
        .input_body{
            // width:400px;
            // background-color: ${props => props.theme.boxBackground};
            padding:40px;
            width:100%;
            // flex:1;
         
            .logo{
                height: 24px;
                width: fit-content;
                img{
                    width: 100%;
                    height: 100%;
                    object-fit: contain;
                }
            }
            .logo_img{
                color: ${props => props.theme.mainColor};
                width:70px;
            }
            .title{
                display: flex;
                padding: 30px 0px;
                .text{
                    font-weight:  ${props=>props.theme.fontBold};
                    font-size: 24px;
                    color: ${props => props.theme.textColor};
                }
            }
            p{
                color: ${props => props.theme.lightTextColor};
            }
            form{
                button{
                    height: auto;
                    text-transform: uppercase;
                    font-size: ${props => props.theme.fs2};
                    background: ${props => props.theme.mainColor};
                    color: #fff;
                    border-radius: ${props => props.theme.borderRadius};
                }
            }
        }
    }
`