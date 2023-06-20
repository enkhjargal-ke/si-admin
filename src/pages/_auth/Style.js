import styled from "styled-components"

export const Addition = styled.div`
    margin-top: 15px;
`
export const Container = styled.div`
    height:100vh;
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:space-between;
    .middle_body{
        width:440px;
        height:100%;
        display:flex;
        align-items:center;
        padding-bottom:5rem;
        @media (max-width:400px){
           width:100%;
           padding:0px 15px;
           padding-top:4rem;
        }
        .input_body{
            background-color: ${props => props.theme.boxBackground};
            width:100%;
            padding:40px;
            border-radius: ${props => props.theme.borderRadius};
            box-shadow: 0px 20px 60px rgba(23, 24, 33, 0.04);
            .logo{
                height: 24px;
                width: fit-content;
                img{
                    width: 100%;
                    height: 100%;
                    object-fit: contain;
                }
            }
            .title{
                display: flex;
                padding: 30px 0;
                .text{
                    font-weight: 700;
                    font-size: 28px;
                    color: ${props => props.theme.textColor};
                }
            }
            p{
                color: ${props => props.theme.lightTextColor};
            }
            form{
                button{
                    padding: 10px 0;
                    height: auto;
                    text-transform: uppercase;
                    font-size: ${props => props.theme.fs2};
                    background: ${props => props.theme.mainColor};
                    color: #fff;
                    border-radius: ${props => props.theme.borderRadius}
                }
            }
            button{
                padding: 10px 0;
                height: auto;
                text-transform: uppercase;
                font-size: ${props => props.theme.fs2};
                border-radius: ${props => props.theme.borderRadius};
                border: 1px solid ${props => props.theme.mainColor};
            }
        }
    }
`