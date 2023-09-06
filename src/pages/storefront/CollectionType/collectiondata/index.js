import React, { useEffect, useState } from 'react'
import ModalComp from 'components/library/Modal';
import { useParams, useNavigate } from 'react-router-dom'
import TableComponent from 'pages/storefront/CollectionType/components/Table';
import DeleteContent from 'components/DeleteContent';
import request, { queryData } from 'miscs/request';
import TableMiscs from 'pages/storefront/CollectionType/components/TableMiscs';
import CD, { tableAddition } from 'pages/storefront/CollectionType/components/assets/CD';
import { useQuery, useMutation } from '@tanstack/react-query';
import Header from 'components/layouts/Header'
import styled from 'styled-components';
// import Pagination from 'pages/media/components/Pagination';
// import Pagination from 'antd/lib/pagination';
import Pagination from "pages/storefront/CollectionType/components/Pagination"

const initialSort = { fields: [{ field:'createdAt', order:'desc'}] }
const initial = { data:[], isLoading:true, filters:[], isRefetch:false, pagination:{ size: 8, number: 1 }, sort: initialSort }

// ** pagenation ajillahgui bgaa
const index = () => {
  const navigate = useNavigate()
  const { typeid, storeid } = useParams()
  const webData = queryData('web', storeid)
  const [ tableData, setTableData ] = useState(initial)
  const [ columns, setColumns ] = useState([])
  const [ selected, setSelected ] = useState({ isOpen:false, type:'', data:{} })

  const { isLoading:deleteLoad, mutate } = useMutation({
      mutationFn: (body) =>
        request({
            mainUrl: window.urls.elasticsearch,
            url: `/collection/cd/deleteCd`,
            body: body,
            method: "delete",
            restype: 'elastic',
        }),
  });

  const { isSuccess, data = {} } = useQuery(
    {
      queryKey: ['collectiontype', typeid],
      queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/collection/ct/getCt`, method: "post", body: {  _id: typeid }, restype: "elastic" }),
      onSuccess: (data) =>{
        const exists = data?._source?.fields?.map((item, index) => ({
          ...CD[item.type], type:item.type,
          title: item.label, dataIndex: item.key, key: item.key, visible: index < 5 ? true : false,
          render: (rowItem) => CD[item.type]?.render?.(rowItem) ?? rowItem,
        }))
    
        const addition = Object.keys(tableAddition).map((el)=>({
          ...tableAddition[el], 
          dataIndex: tableAddition[el].key, visible:true, 
          render: item => tableAddition[el].render?.(item) ?? item,
        }))
        
        if(!exists || exists.length === 0) return
        setColumns([...exists, ...addition])
      }
    }
  )

  const { refetch, isRefetching, data: childData = [] } = useQuery(
    {
      queryKey: ["collectiondata", typeid],
      enabled: isSuccess,
      onSuccess:(data) =>{
        handleCollectionData(data, false)
      },
      onError:() =>{
        setTableData(prev=>({...prev, isRefetch: false,}))
      },
      queryFn: () => request({ 
        mainUrl: window.urls.elasticsearch, 
        url: `/collection/cd/listCd`, 
        method: "post",  
        body: { ctId: typeid, ...tableData }, 
          // filter -- values zowhon category deer ajillana
          //** sort ni ajillahgui baina field uud deer */
        restype: "elastic" 
      })
  })

  const handleCollectionData = (cddata, isLoading) => {
    // setTableData(prev=>({ ...prev, isLoading:isLoading }))
    const newArr = cddata?.data?.map(item => {
      let ids = { _id: item?._id }
      let obj = {};
      if (Array.isArray(item?._source?.data)) {
        Object.keys(tableAddition).forEach(el => obj[el] = item?._source[el] )
        item?._source?.data.forEach(el => obj[el.key] = el.value[el.type])
        return { ...ids, ...obj }
      }
    })
    if(newArr){
      setTableData(prev=>({ ...prev, data:newArr, pagination:cddata.pagination, isRefetch:false, isLoading:isLoading }))
    }
  }

  useEffect(()=>{
    if(tableData.isRefetch) refetch()
  },[tableData.isRefetch])

  const handle = (cond, type, cddata) =>{

    if(type === "to_builder"){
      window.open(`${window.urls.builder}/${storeid}?slug=/${data?._source?.name?.toLowerCase()}&type=page&collectionId=${cddata._id}`, '_blank')
      return;
    }
      
    if(type === "to_web"){
      window.open(`https://${webData?.domain}/${data?._source?.name?.toLowerCase()}/${cddata._id}`, '_blank')
      return;
    }
      
    if(type === "add"){
      navigate('create')
      return;
    }
    if(type === "delete"){
      setSelected({ isOpen:cond, type:type, data:cddata })
      return;
    }

    navigate(cddata._id, { data:cond })
  }

  const deleteHandle = () =>{
    mutate( {_id:selected.data?._id}, { onSuccess: () => { refetch();  }, onSettled:()=> setSelected({ isOpen:false }) })
  }

 // 2 table tai bolson 2 dahi table ni
  return (
    <Container>
      <Header className="head_v2" initialLoad={!data?._source?.name && true} title={data?._source?.name ?? `...`} onClick={() =>handle(true, 'add')} btntext="Шинэ мэдээлэл оруулах" />

      <div className='table_parent'>
          <TableMiscs 
            typeid={typeid} 
            columns={columns} 
            setColumns={setColumns} 
            childData={childData} 
            handleCollectionData={handleCollectionData}
            setTableData={setTableData}
            tableData={tableData}
          />

          <TableComponent
            initialSort={initialSort}
            setTableData={setTableData}
            isLoading={tableData.isLoading || isRefetching}
            handle={handle}
            data={tableData.data}
            columns={{ columns: columns.filter(item=>item.visible) }}
          />

          <Pagination
            tableData={tableData}
            setTableData={setTableData}
          />

      </div>

      <ModalComp
        title={data?._source?.name??``}
        open={selected.isOpen}
        footer={null}
        onCancel={() => setSelected({ isOpen: false })}
      >
        <DeleteContent isLoading={deleteLoad} modal={(e)=>handle(e, 'delete')} handle={deleteHandle} />
      </ModalComp>
    </Container>
  )
}

export default index

const Container = styled.div`
  .head_v2{
    padding:5px 0px 34px 0px;
  }
`

// export const existLoader =  async ({ params }) => {
//   console.log(params)
//   return params
// }
