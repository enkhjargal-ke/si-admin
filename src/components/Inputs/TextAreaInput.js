import styled from 'styled-components'
import React from "react";
import { TextAreaInputComponent } from 'components/library/Input';

const TextAreaInput = ({ label, placeholder, size }) => {
    const [value, setValue] = React.useState('');
    return (
        <Container>
            {label && <div className="label">{label}</div>}
            <TextAreaInputComponent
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
width: 100%;
  .label{
      color:${props => props.theme.textColor};
      font-weight:500;
      margin-bottom:8px;
  }
`
