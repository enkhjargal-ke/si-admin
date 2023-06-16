import React from 'react'
import { Modal, ConfigProvider } from 'antd'

const ModalComp = (props) => {
    return (
        <ConfigProvider
          theme={{
            token: {
              colorPrimary: "rgb(77, 185, 170)"
            },
          }}
        >
          <Modal {...props} >{props.children}</Modal>
        </ConfigProvider>
      )
}

export default ModalComp