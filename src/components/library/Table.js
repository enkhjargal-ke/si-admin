import React from 'react'
import { Table } from 'antd'

const TableComponent = (props) => {
  return <Table pagination={{ defaultPageSize: 8, showSizeChanger: true, pageSizeOptions: ['8', '20', '30'] }} {...props} />

}

export default TableComponent
