import React from "react";
import { TextAreaInputComponent } from 'components/library/Input';
import { InputStyle } from 'miscs/elements/Styles';

const TextAreaInput = React.forwardRef(function Search(props, ref) {
    const [value, setValue] = React.useState('');
    return (
        <InputStyle>
            {props.label && <div className="label">{props.label}</div>}
            <TextAreaInputComponent
                size={props.size}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={props.placeholder}
                autoSize={{ minRows: 3, maxRows: 5 }}
                ref={ref}
            />
            <div className={`error_message ${props.error?.message?`err_active`:``}`}>{props.error?.message}</div>
        </InputStyle>
    )
})

export default TextAreaInput;
