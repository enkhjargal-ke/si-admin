import React from 'react'
import { InputNumber } from "antd"

// const NumberComponent = (props) => {
//   return <InputNumber {...props} />
// }

// export default NumberComponent


const NumberComponent = React.forwardRef(function Search(props, ref) {
  return (
      <InputNumber {...props} ref={ref} />
  )
});

export default NumberComponent;