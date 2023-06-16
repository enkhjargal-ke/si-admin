import React from 'react'
import { InputNumber, ConfigProvider } from "antd"

// const NumberComponent = (props) => {
//   return <InputNumber {...props} />
// }

// export default NumberComponent


const NumberComponent = React.forwardRef(function Search(props, ref) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "rgb(77, 185, 170)"
        },
      }}
    >
      <InputNumber {...props} ref={ref} />
    </ConfigProvider>
  )
});

export default NumberComponent;