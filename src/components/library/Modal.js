import React from 'react'
import { Modal} from 'antd'

const ModalComp = (props) => {
  return (
    <Modal {...props} >{props.children}</Modal>
  )
}

export default ModalComp