import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import TableComponent from 'components/Table';
import request from 'miscs/request';
import { useQuery } from '@tanstack/react-query';
import Header from 'components/layouts/Header'

const index = () => {
  const navigate = useNavigate()
  const { typeid, storeid } = useParams()
  const { isFetched, data = {} } = useQuery( { queryKey: ['test', typeid], queryFn:  () => request({ url: `test?web_id=${storeid}&id=${typeid}` }) } )
  const { isLoading, isFetched:childFetch, data:childData = [] } = useQuery( { queryKey: [typeid], queryFn:  () => request({ url: `test?web_id=${storeid}&parent_id=${typeid}` }), enabled:isFetched  } )
  const [ tableData, setTableData ] = useState([])
  const [ columns, setColumns ] = useState([])

  const Handle = () => {
    navigate('create')
  }

  useEffect(() =>{
    setColumns(data?.data?.map(item => ({ title: item.nameMn||item.name, dataIndex:item.name, key:item.name }))??[])
  },[typeid, isFetched])

  useEffect(() =>{
    setTableData(childData?.filter(item=> item.data && item.data )?.map(item=> ({ ...item.data }))??[])
  },[typeid, childFetch])

  return (
    <div>
      <Header title={data?.name??`hehe`} onClick={Handle} btntext="Шинэ мэдээлэл оруулах" />
      <TableComponent
        isLoading={isLoading}
        // handle={handle}
        data={tableData}
        TableData={{ columns: columns }}
      />
    </div>
  )
}

export default index

// export const existLoader =  async ({ params }) => {
//   console.log(params)
//   return params
// }
