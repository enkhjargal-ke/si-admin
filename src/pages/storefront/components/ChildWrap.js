import React, { Suspense } from 'react';
import Loading from 'miscs/Loading';
import { Outlet } from 'react-router-dom';
// import LeftMenu from 'components/LeftMenu';
import SubLeftMenu from "pages/storefront/components/SubLeftMenu"
import styled from 'styled-components';

const ChildWrap = ({ data, child, sub }) => {
    return (
        <>
            {sub ?
                <Container >
                    {child ? <SubLeftMenu withChild="true" data={data} /> : <div />}
                    <div id="scrollable" className='child_sector'>
                        <Suspense fallback={<Loading load={true} inside={true} />}>
                            <Outlet />
                        </Suspense>
                    </div>
                </Container>
                : <ContainerContent >
                    <Suspense fallback={<Loading load={true} inside={true}  />}>
                        <Outlet />
                    </Suspense>
                </ContainerContent>
            }
        </>

    )
};

export default ChildWrap;

const ContainerContent = styled.div`
    position:relative;
    padding:0px ${props => props.theme.mainPadding}px;
`

const Container = styled.div`
    width:100%;
    max-height:100%;
    min-height:100%;
    display:flex;
    .child_sector{
        scroll-behavior: smooth;
        position:relative;
        padding:0px ${props => props.theme.mainPadding}px;
        padding-bottom:25px;
        width:calc(100% - ${props => props.theme.leftMenuWidth}px);
        max-height:100%;
        min-height:100%;
        overflow-y:scroll;
    }

`