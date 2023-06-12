import styled from "styled-components"

export const Addition = styled.div`
    margin-top:30px;
`
export const Container = styled.div`
    height:100vh;
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:space-between;
    .middle_body{
        width:310px;
        height:100%;
        display:flex;
        align-items:center;
        padding-bottom:20rem;
        @media (max-width:400px){
           width:100%;
           padding:0px 15px;
           padding-top:4rem;
        }
        .input_body{
            background-color:#fff;
            width:100%;
            border:1px solid rgba(0,0,0,0.1);
            padding:35px 35px;
            border-radius:5px;
            box-shadow:1px 1px 16px -11px;
            .title{
                display: flex;
                margin-bottom: 25px;
                box-shadow: rgb(0 0 0 / 10%) 0px -1px 0px inset;
                .text{
                    font-weight: 600;
                    font-size: 15px;
                    padding-bottom: 10px;
                    position: relative;
                    &:after {
                        content: "";
                        bottom: 0px;
                        left: 0px;
                        height: 2px;
                        width: 100%;
                        position: absolute;
                        background-color: ${props=>props.theme.mainColor};
                    }
                }
            }
        }
    }
`