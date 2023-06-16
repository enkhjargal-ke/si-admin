import React from 'react'
import { Table, ConfigProvider } from 'antd'

const TableComponent = (props) => {
  return <ConfigProvider
    theme={{
      token: {
        colorPrimary: "rgb(77, 185, 170)"
      },
    }}
  >
    <Table pagination={{ defaultPageSize: 8, showSizeChanger: true, pageSizeOptions: ['8', '20', '30'] }} {...props} />
  </ConfigProvider>
}

export default TableComponent
