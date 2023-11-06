import React from 'react'
// import { Modal } from 'antd'
import  { Dialog } from 'components/custom'

const ModalComp = (props) => {
  return (
    // <Modal {...props} destroyOnClose={true} footer={null} >{props.children}</Modal>
    <Dialog {...props}>{props.children}</Dialog>
  )
  // return (
  //   <Modal {...props} destroyOnClose={true} footer={null} >{props.children}</Modal>
  // )
}
// destroyOnClose={true}

export default ModalComp