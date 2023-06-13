import styled from 'styled-components'
import React from "react";
import InputComponent from 'components/library/Input';

const TextInput = (props) => {
    return (
        <Container>
            {props.label && <div className="label">{props.label}</div>}
            <InputComponent {...props} />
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
