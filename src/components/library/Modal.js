import React from 'react'
import { Modal} from 'antd'

const ModalComp = (props) => {
  return (
    <Modal {...props} destroyOnClose={true} >{props.children}</Modal>
  )
}
// destroyOnClose={true}

export default ModalComp