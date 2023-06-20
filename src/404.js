import React, { useEffect } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom'


const NotFound = () => {
    const navigate = useNavigate()

    useEffect(() =>{
      setTimeout(()=> navigate(-1), 2000)
    },[])

    return (
        <Container>
            <div className="wrap">
                <div></div>
                <div className="notfound">
                    <h1>404</h1>
                    <p>Whoops!</p>
                    <span>We couldnt find the site you were looking for.</span>
                </div>
                <Link to="/">back to home</Link>
            </div>
        </Container>
    )
}

export default NotFound

const Container = styled.div`
.wrap{
    height: 100vh;
    width: 100%;
    display: flex;
    align-items: center;
    flex-direction: column;
    justify-content: space-around;
    .notfound{
        display: flex;
        flex-direction: column;
        align-items: center;
        h1{
            font-size: 150px;
            color: ${props => props.theme.textColor};
            margin-bottom: 30px;
        }
        p{
            color: ${props => props.theme.textColor};
            font-size: ${props => props.theme.fs5};
            margin-bottom: 10px;
            font-weight: 600;
        }
        span{
            color: ${props => props.theme.lightTextColor};
            font-weight: 400;
            font-size: ${props => props.theme.fs2};
        }
    }
    a{
        border: 1px solid ${props => props.theme.sectionBorderColor};
        border-radius: ${props => props.theme.halfBorderRadius};
        text-decoration: none;
        color: ${props => props.theme.lightTextColor};
        padding: 15px 30px;
        font-size: ${props => props.theme.fs2};
        &:hover{
            border: 1px solid ${props => props.theme.textColor};
            color: ${props => props.theme.textColor};
        }
    }
}
`