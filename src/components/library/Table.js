import React from 'react'
import { Table } from 'antd'

const TableComponent = (props) => {
  return <Table pagination={{ defaultPageSize: 8 }} {...props} />
}

export default TableComponent
