import NumberComponent from "components/library/Number";
import React from "react";
import styled from "styled-components";

const NumberInput = ({ label, size, placeholder }) => {
  const onChange = (value) => {
    console.log('changed', value);
  };
  return (
    <Container>
      {label && <div className="label">{label}</div>}
      <NumberComponent size={size} min={1} onChange={onChange} placeholder={placeholder} />
    </Container>
  )
}

export default NumberInput

const Container = styled.div`
width: 100%;
  .label{
      color:${props => props.theme.textColor};
      font-weight:500;
      margin-bottom:8px;
  }
  svg{
      margin-right:4px;
      color:${props => props.theme.textColor};
  }
  .err_message{
    font-size:13px;
    color:#dc3c1e;
    text-align:right;
    padding-top:5px;
    height:12px;
  }
  .err_style{
    border:1px solid #dc3c1e !important;
    color:#dc3c1e;
    &:hover ~ .err_message{
        display:block !important;
    }
    svg{
        color:#dc3c1e;
    }
  }
  .ant-input-number{
    width: 100%;
    .ant-input-number-handler-wrap{
        display: none;
    }
  }
`