import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Field from "../../components/Field";
// import HandleCollection from "pages/storefront/CollectionType/handle/HandleCollection";
import HandleContent from "./HandleInputs";
import Modal from "components/library/Modal";
import TypeToObj from "miscs/TypeToObj";

const SelectComponent = ({ setDataSource, setSelectModal, dataSource, selected: selectedExist }) => {
    const [ modalOpen, setModalOpen ] = useState(false);
    const [ selected , setSelected ] = useState({});

    useEffect(() =>{
        if(selectedExist.label){
            setSelectModal(false)
            setSelected(selectedExist)
            setModalOpen(true)
        }
    },[selectedExist])

    const selectName = (data) => {
        const filtered = dataSource.model?.filter(item=> item.label !== selectedExist?.label)
        const detect = filtered?.find(item=> item.label === data.label)
        if(detect){
            return { field: "name", error: { type: 'manual', message:"Нэр давхцаж байна" } }
        }else{
            if(selectedExist?.label){
                setDataSource(prev=>({ ...prev, model:[ ...prev.model.filter(item=> item.label !== selectedExist?.label), { ...selected, ...data }] }))
            }else{
                setDataSource(prev=>({ ...prev, model:[ ...prev.model, { ...selected, order: prev.model.length + 1, ...data }] }))
            }
            setModalOpen(false)
        }
    }

    return (
        <Container>
            <div className="component-wrap">
                {Object.keys(TypeToObj).map((instance, i) => (
                    <div onClick={()=>{setSelected({type: TypeToObj[instance].type}), setSelectModal(false), setModalOpen(true)}} className="component" key={i}>
                        <Field data={TypeToObj[instance]} />
                    </div>
                ))}
            </div>

            <Modal title={selected?.title} width={500} open={modalOpen} onCancel={() => setModalOpen(false)} footer={null}>
                <HandleContent inputs={true} selected={selected} selectName={selectName} />
            </Modal>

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

const data = [
    {
        icon: "/img/icon/text.svg",
        title: "Text",
        description: "Small or long text like title or description",
        type:"text-short",
    },
    {
        icon: "/img/icon/text.svg",
        title: "Long Text",
        description: "Small or long text like title or description",
        type:"text-long",
    },
    // {
    //     icon: "/img/icon/email.svg",
    //     title: "Email",
    //     description: "Email field with validations format"
    // },
    {
        icon: "/img/icon/richtext.svg",
        title: "Rich text",
        description: "A rich text editor with formatting options",
        type:"richtext",
    },
    // {
    //     icon: "/img/icon/password.svg",
    //     title: "Password",
    //     description: "Password field with encryption"
    // },
    // {
    //     icon: "/img/icon/number.svg",
    //     title: "Number",
    //     description: "Numbers (integer, float, decimal)",
    //     type:"number"
    // },
    // {
    //     icon: "/img/icon/select.svg",
    //     title: "Enumeration",
    //     description: "List of values, then pick one"
    // },
    {
        icon: "/img/icon/date.svg",
        title: "Date",
        description: "A date picker with hours, minutes and seconds",
        type:"date"
    },
    {
        icon: "/img/icon/media.svg",
        title: "Media",
        description: "Files like images, videos, etc",
        type:"media"
    },
    // {
    //     icon: "/img/icon/boolean.svg",
    //     title: "Boolean",
    //     description: "Yes or no, 1 or 0, true or false"
    // },
]