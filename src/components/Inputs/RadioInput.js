import React from "react";
import styled from "styled-components";
import { Radio, Space } from 'antd';
import RadioComponent from "components/library/Radio";

const RadioInput = ({ label, options }) => {
    const [value, setValue] = React.useState(0);

    const onChange = (e) => {
        console.log('radio checked', e.target.value);
        setValue(e.target.value);
    };

    return (
        <Container>
            {label && <div className="label">{label}</div>}
            <Radio.Group onChange={onChange} value={value}>
                <Space direction="vertical">
                    {options.map((op, i) => (
                        <RadioComponent value={i} key={i}>{op}</RadioComponent>
                    ))}
                </Space>
            </Radio.Group>
        </Container>
    )
}

export default RadioInput

const Container = styled.div`
margin-bottom:25px;
width: 100%;
  .label{
      color:${props => props.theme.textColor};
      font-weight:500;
      margin-bottom:8px;
  }
`