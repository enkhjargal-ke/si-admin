import Modal from "components/library/Modal";
import Header from "components/layouts/Header";
import { useSearchParams } from "react-router-dom";
import { StoreCardStyle } from "pages/general/LandingPage/index"
import React, { useState } from "react";
import HandleCollection from "./HandleCollection";
import { VscAdd } from "react-icons/vsc"
import styled from "styled-components";

const useCustomSearchParams = () => {
    const [search, setSearch] = useSearchParams();
    const searchAsObject = Object.fromEntries(
      new URLSearchParams(search)
    );
  
    return [searchAsObject, setSearch];
};
  

const CollectionType = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [search, setSearch] = useCustomSearchParams()

    console.log(search)
    return (
        <Container>
            <Header onClick={() => setModalOpen(true)} title="Сайтууд" />
            <StoreCardStyle>
                <div onClick={() => setModalOpen(true)} className='add_card'> 
                    <VscAdd /><span className='text'>Шинээр үүсгэх</span>
                </div>
            </StoreCardStyle>
            <Modal title="Контент үүсгэх" width={500} open={modalOpen} onCancel={()=>setModalOpen(false)} footer={null}>
                <HandleCollection setSearch={setSearch} />
            </Modal>
        </Container>
    )
}

export default CollectionType

const Container = styled.div`

`