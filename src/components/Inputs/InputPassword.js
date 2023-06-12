import { PasswordInput } from "components/library/Input";
import React from "react";
import styled from "styled-components";

const InputPassword = ({ label, placeholder }) => {
    return (
        <Container>
            {label && <div className="label">{label}</div>}
            <PasswordInput placeholder={placeholder} />
        </Container>
    )
}

export default InputPassword

const Container = styled.div`
    width: 100%;
    .label{
        color:${props => props.theme.textColor};
        font-weight:500;
        margin-bottom:8px;
    }
`