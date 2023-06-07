import React from 'react'
import styled from 'styled-components'

const FooterItem = () =>{
    return(
        <div className="items">
            <div className="field">
                svg
            </div>
            <div className="value">
                <a href="https://test.mn" >https://test.mn </a> 
            </div>
        </div>
    )
}

const Footer = () => {
  return (
    <Container>
        <FooterItem />
        <FooterItem />
        <FooterItem />

        {/* <div className="items">
                        <div className="field">
                            svg
                        </div>
                    <div className="value"><a href="tel:70116399"> 70116399 </a>, <a href="tel:70126399">70126399 </a>, <a href="tel:70126399"> 91916549</a> </div>
                </div>
                <div className="items">
                    <div className="field">
                        svg
                    </div>
                    <div className="value">
                        <a href="https://test.mn" >https://test.mn </a> 
                    </div>
                </div>
                <div className="items">
                    <div className="field">
                        svg
                    </div>
                    <div className="value">
                        <a href="mailto:contact@test.mn">contact@test.mn</a> 
                    </div>
                </div> */}
    </Container>
  )
}

export default Footer


const Container = styled.div`
    width:100%;
    background-color:rgba(0,0,0,0.3);
    font-size:13px;
    display:flex;
    align-self:flex-start;
    justify-content:center;
    color:rgba(255,255,255,0.8);
    padding-top:0.6rem;
    padding-bottom:0.6rem;
    gap:60px;
    .items{
        a{
            color:rgba(255,255,255,0.8);
        }
        padding:5px 0px;
        display:flex;
        align-items:center;
        gap:10px;
        .field{
            svg{
                width:21px;
                height:21px;
            }
        }
        .value{
            white-space:nowrap;
        }
    }
    @media (max-width:800px){
        flex-direction:column;
        gap:10px;
        padding:15px 15px;
    }
`