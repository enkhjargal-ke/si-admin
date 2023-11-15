import React, { useEffect } from "react";
import styled from "styled-components";
// import { Result } from 'antd';
import { useNavigate } from 'react-router-dom'

const NotFound = () => {
    const navigate = useNavigate()

    useEffect(() => {
        setTimeout(() => navigate(-1), 3000)
    }, [])

    return (
        <Container>
            <h1>Уучлаарай энэ хуудас олсонгүй...</h1>
            {/* <Result
                status="404"
                title="Уучлаарай энэ хуудас олсонгүй"
                subTitle="Та мэдээллээ дахин шалгана уу"
            /> */}
        </Container>
    )
}

export default NotFound

const Container = styled.div`
    display:flex;
    align-items:center;
    justify-content:center;
    height:100dvh;
`