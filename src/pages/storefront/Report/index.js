import CheckboxInput from "components/Inputs/CheckboxInput";
import NumberInput from "components/Inputs/NumberInput";
import RadioInput from "components/Inputs/RadioInput";
import SelectInput from "components/Inputs/SelectInput";
import TextAreaInput from "components/Inputs/TextAreaInput";
// import TextInput from "components/Inputs/TextInput";
import UploadImage from "components/Inputs/UploadImage";
import React from "react";
import styled from "styled-components";

const Report = () => {
    const options = [
        "Option A",
        "Option B",
        "Option C"
    ]
    return (
        <Container>
            <div className="test">
                {/* <TextInput label="Text" size="middle" placeholder="placeholder" /> */}
                <TextAreaInput label="Textarea" placeholder="placeholder" size="middle" />
                <NumberInput label="Тоо хэмжээ" size="middle" placeholder="9911****" />
                <SelectInput label="Select" size="middle" options={[
                    { value: 'Dark mode', label: 'Dark mode' },
                    { value: 'Light mode', label: 'Light mode' }
                ]} />
                <RadioInput label="Radio" options={options} />
                <CheckboxInput label="Checkbox" options={options} />
                <UploadImage label="Зураг" />
            </div>
        </Container>
    )
}

export default Report

const Container = styled.div`
`