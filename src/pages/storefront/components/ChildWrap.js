import React from 'react';
import { Outlet } from 'react-router-dom';
// import LeftMenu from 'components/LeftMenu';
import SubLeftMenu from "pages/storefront/components/SubLeftMenu"
import styled from 'styled-components';

const ChildWrap = ({ data, child, sub }) => {
    return (
        <>
        {sub?
            <Container >
                {child ? <SubLeftMenu withChild="true" data={data} />: <div />}
                <div className='child_sector'>
                    <Outlet/>
                </div>
            </Container>
            :<ContainerContent >
                <Outlet/>
            </ContainerContent>
            }
        </>
        
    )
};

export default ChildWrap;

const ContainerContent = styled.div`
    padding:0px ${props=> props.theme.mainPadding}px;
`

const Container = styled.div`
    width:100%;
    max-height:100%;
    min-height:100%;
    display:flex;
    .child_sector{
        padding:0px ${props=> props.theme.mainPadding}px;
        padding-bottom:25px;
        width:calc(100% - ${props => props.theme.leftMenuWidth}px);
        max-height:100%;
        min-height:100%;
        overflow-y:scroll;
    }

`