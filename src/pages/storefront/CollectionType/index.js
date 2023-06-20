import Modal from "components/library/Modal";
import { ButtonStyle } from "miscs/elements/Styles";
import React from "react";
import styled from "styled-components";
import SelectComponent from "../components/SelectComponent";

const CollectionType = () => {
    const [modalOpen, setModalOpen] = React.useState(false);
    
    const showModal = () => {
        setModalOpen(true);
    };
    const handleOk = () => {
        setModalOpen(false);
    };
    const handleCancel = () => {
        setModalOpen(false);
    };

    return (
        <Container>
            <ButtonStyle onClick={showModal} width="100%">
                add new field
            </ButtonStyle>
            <Modal title="Select a field for your component" width={800} open={modalOpen} onOk={handleOk} onCancel={handleCancel} footer={null}>
                <SelectComponent />
            </Modal>
        </Container>
    )
}

export default CollectionType

const Container = styled.div`

`