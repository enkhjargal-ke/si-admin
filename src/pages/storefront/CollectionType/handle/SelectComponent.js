import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Field from "../../components/Field";
import HandleContent from "./HandleInputs";
import Modal from "components/library/Modal";
import DynamicInputs from "miscs/DynamicInputs";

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
                {Object.keys(DynamicInputs).map((instance, i) => (
                    <div onClick={()=>{setSelected({type: DynamicInputs[instance].type, title: DynamicInputs[instance].title }), setSelectModal(false), setModalOpen(true)}} className="component" key={i}>
                        <Field data={DynamicInputs[instance]} />
                    </div>
                ))}
            </div>

            <Modal title={<ModalHeader><img src={DynamicInputs[selected?.type]?.icon} alt="svgs" className="mdl_img" /> {selected?.title}</ModalHeader> } width={500} open={modalOpen} onCancel={() => setModalOpen(false)} footer={null}>
                <HandleContent inputs={true} selected={selected} selectName={selectName} />
            </Modal>

        </Container>
    )
}

export default SelectComponent

const ModalHeader = styled.div`
    display:flex;
    align-items:center;
    gap:15px;
    .mdl_img{
        width:30px;
    }
`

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
