import { InputNumber } from "antd";
import React from "react";
import styled from "styled-components";

const NumberInput = ({ label, size, placeholder }) => {
  const onChange = (value) => {
    console.log('changed', value);
  };
  return (
    <Container>
      {label && <div className="label">{label}</div>}
      <InputNumber size={size} min={1} onChange={onChange} placeholder={placeholder} />
    </Container>
  )
}

export default NumberInput

const Container = styled.div`
margin-bottom:25px;
width: 100%;
  .label{
      color:${props => props.theme.textColor};
      font-weight:500;
      margin-bottom:8px;
  }
  .ant-input-number{
    width: 100%;
    .ant-input-number-handler-wrap{
        display: none;
    }
  }
`