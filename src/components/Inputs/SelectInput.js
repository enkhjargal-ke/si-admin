import { Select } from "antd";
import React from "react";
import styled from "styled-components";

const SelectInput = ({ label, width, size }) => {
    const onChange = (value) => {
        console.log(`selected ${value}`);
    };
    return (
        <Container>
            {label && <div className="label">{label}</div>}
            <Select
                size={size}
                defaultValue="lucy"
                style={{ width: width }}
                allowClear
                options={[
                    { value: 'jack', label: 'Jack' },
                    { value: 'lucy', label: 'Lucy' },
                    { value: 'Yiminghe', label: 'yiminghe' }
                ]}
                onChange={onChange}
            />
        </Container>
    )
}

export default SelectInput

const Container = styled.div`
margin-bottom:25px;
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