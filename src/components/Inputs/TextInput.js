import styled from 'styled-components'
import React from "react";
import { Input } from 'antd';

const TextInput = ({ label, size, placeholder }) => {
    return (
        <Container>
            {label && <div className="label">{label}</div>}
            <Input size={size} placeholder={placeholder} />
        </Container>
    )
}

export default TextInput

const Container = styled.div`
margin-bottom:25px;
width: 100%;
  .label{
      color:${props => props.theme.textColor};
      font-weight:500;
      margin-bottom:8px;
  }
`
