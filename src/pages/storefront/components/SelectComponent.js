import React from "react";
import styled from "styled-components";
import { RxTextAlignCenter } from "react-icons/rx"
import { MdAbc } from "react-icons/md"
import Field from "./Field";

const SelectComponent = () => {
    const data = [
        {
            icon: "/img/icon/text.svg",
            title: "Text",
            description: "Small or long text like title or description"
        },
        {
            icon: "/img/icon/email.svg",
            title: "Email",
            description: "Email field with validations format"
        },
        {
            icon: "/img/icon/richtext.svg",
            title: "Rich text",
            description: "A rich text editor with formatting options"
        },
        {
            icon: "/img/icon/password.svg",
            title: "Password",
            description: "Password field with encryption"
        },
        {
            icon: "/img/icon/number.svg",
            title: "Number",
            description: "Numbers (integer, float, decimal)"
        },
        {
            icon: "/img/icon/select.svg",
            title: "Enumeration",
            description: "List of values, then pick one"
        },
        {
            icon: "/img/icon/date.svg",
            title: "Date",
            description: "A date picker with hours, minutes and seconds"
        },
        {
            icon: "/img/icon/media.svg",
            title: "Media",
            description: "Files like images, videos, etc"
        },
        {
            icon: "/img/icon/boolean.svg",
            title: "Boolean",
            description: "Yes or no, 1 or 0, true or false"
        },
    ]
    return (
        <Container>
            <div className="component-wrap">
                {data.map((instance, i) => (
                    <div className="component" key={i}>
                        <Field data={instance} />
                    </div>
                ))}
            </div>
        </Container>
    )
}

export default SelectComponent

const Container = styled.div`
padding: 15px 0;
.component-wrap{
    display: flex;
    gap: ${props => props.theme.LayoutGap}px;
    width: 100%;
    flex-wrap: wrap;
    .component{
        width: calc((100% - ${props => props.theme.LayoutGap}px) / 2);
    }
}
`