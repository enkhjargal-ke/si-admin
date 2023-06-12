import { Checkbox } from "antd";
import React from "react";
import styled from "styled-components";

const CheckboxInput = ({options, label}) => {
    const onChange = (checkedValues) => {
        console.log('checked = ', checkedValues);
      };
    return (
        <Container>
            {label && <div className="label">{label}</div>}
            <Checkbox.Group options={options} defaultValue={['Apple']} onChange={onChange} />
        </Container>
    )
}

export default CheckboxInput

const Container = styled.div`
margin-bottom:25px;
width: 100%;
  .label{
      color:${props => props.theme.textColor};
      font-weight:500;
      margin-bottom:8px;
  }
`