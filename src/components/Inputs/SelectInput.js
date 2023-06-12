import SelectComponent from "components/library/Select";
import React from "react";
import styled from "styled-components";

const SelectInput = ({ label, width, size, options }) => {
    const onChange = (value) => {
        console.log(`selected ${value}`);
    };
    return (
        <Container>
            {label && <div className="label">{label}</div>}
            <SelectComponent
                size={size}
                defaultValue={options[0]}
                style={{ width: width }}
                allowClear
                options={options}
                onChange={onChange}
            />
        </Container>
    )
}

export default SelectInput

const Container = styled.div`
width: 100%;
  .label{
      color:${props => props.theme.textColor};
      font-weight:500;
      margin-bottom:8px;
  }
  .ant-select{
    width: 100%;
  }
`