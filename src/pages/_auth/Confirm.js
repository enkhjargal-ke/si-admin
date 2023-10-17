import React, { useState } from 'react'
import Modal from "components/library/Modal"
import Button from 'components/library/Button'
import styled from "styled-components"

const Confirm = ({ openModal, setOpenModal, question, phoneNum, confirmHandle }) => {
  const [ askCoconfirmnfig, setAskConfig ] = useState(question)
  return (
      <Modal
            title="Баталгаажуулах"
            open={openModal}
            width={400}
            footer={null}
            onCancel={() => setOpenModal(false)}
        >
            <Container >
                {askCoconfirmnfig?<div className='ask'>
                    <div className='text'>Дугаар: <span>{phoneNum}</span> </div>
                    <Button onClick={() => setAskConfig(false)} type="primary">Баталгаажуулах код авах</Button>
                </div>
                :<div className='ask'>
                    <div className='text'><span>{phoneNum}</span> - дугаарт баталгаажуулах код илгээлээ </div>
                    <Button style={{ width:`100%` }} onClick={confirmHandle} type="primary">Баталгаажуулах</Button>
                </div>
                }
            </Container>
        </Modal>
  )
}

export default Confirm

const Container = styled.div`
    display:flex;
    justify-content:flex-end;
    .confirm_par{

    }
    .ask{
        padding:30px 0px;
        .text{
            color:${props=>props.theme.textColor};
            font-size:16px;
            margin-bottom:30px;
            span{
                padding-left:5px;
                font-weight: ${props=>props.theme.fontSemiBold};
            }
        }
    }
`