import React from 'react'
// import { Modal } from 'antd'
import DialogCustom from 'components/custom/Dialog'

const ModalComp = (props) => {
  return (
    // <Modal {...props} destroyOnClose={true} footer={null} >{props.children}</Modal>
    <DialogCustom {...props}>{props.children}</DialogCustom>
  )
  // return (
  //   <Modal {...props} destroyOnClose={true} footer={null} >{props.children}</Modal>
  // )
}
// destroyOnClose={true}

export default ModalComp