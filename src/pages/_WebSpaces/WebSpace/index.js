import React from 'react';
import { Outlet as PageComponent, useParams } from 'react-router-dom';
import Wrapper from './components/Wrapper';
import Heading from './components/Heading';
import { AiOutlineUser } from 'react-icons/ai';

const WebSpace = () => {
    const { id } = useParams();
    return (
        <Wrapper>
            <Heading>
                <img src='/img/logo.webp'/>
                <div><AiOutlineUser size={20}/> Gangaa Nasanjargal</div>
            </Heading>
            <PageComponent />
        </Wrapper>
    );
};

export default WebSpace;
