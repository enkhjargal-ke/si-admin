import React from "react";
import { Radio, Space } from 'antd';
import RadioComponent from "components/library/Radio";
import { InputStyle } from "miscs/elements/Styles";

const RadioInput = React.forwardRef(function Search(props, ref) {
    const [value, setValue] = React.useState(0);

    const onChange = (e) => {
        console.log('radio checked', e.target.value);
        setValue(e.target.value);
    };

    return (
        <InputStyle>
            {props.label && <div className="label">{props.label}</div>}
            <Radio.Group onChange={onChange} value={value}>
                <Space direction="vertical">
                    {props.options.map((op, i) => (
                        <RadioComponent value={i} key={i} ref={ref}>{op}</RadioComponent>
                    ))}
                </Space>
            </Radio.Group>
            <div className={`error_message ${props.error?.message?`err_active`:``}`}>{props.error?.message}</div>
        </InputStyle>
    )
})

export default RadioInput