import styled from 'styled-components'
import React from "react";
import { Input } from 'antd';

const { TextArea } = Input;

const TextAreaInput = ({ label, placeholder, size }) => {
    const [value, setValue] = React.useState('');
    return (
        <Container>
            {label && <div className="label">{label}</div>}
            <TextArea
            size={size}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={placeholder}
                autoSize={{ minRows: 3, maxRows: 5 }}
            />
        </Container>
    )
}

export default TextAreaInput;

const Container = styled.div`
margin-bottom:25px;
width: 100%;
  .label{
      color:${props => props.theme.textColor};
      font-weight:500;
      margin-bottom:8px;
  }
`
