import styled from 'styled-components'
import React from "react";
import InputComponent from 'components/library/Input';

const TextInput = ({ label, size, placeholder }) => {
    return (
        <Container>
            {label && <div className="label">{label}</div>}
            <InputComponent size={size} placeholder={placeholder} />
        </Container>
    )
}

export default TextInput

const Container = styled.div`
width: 100%;
  .label{
      color:${props => props.theme.textColor};
      font-weight:500;
      margin-bottom:8px;
  }
`
