import React, { useEffect, useState } from 'react'
import ModalComp from 'components/library/Modal';
import { useParams, useNavigate } from 'react-router-dom'
import TableComponent from 'pages/storefront/CollectionType/components/Table';
import DeleteContent from 'components/DeleteContent';
import request from 'miscs/request';
import TableMiscs from 'pages/storefront/CollectionType/components/TableMiscs';
import CD, { tableAddition } from 'pages/storefront/CollectionType/components/assets/CD';
import { useQuery, useMutation } from '@tanstack/react-query';
import Header from 'components/layouts/Header'
import styled from 'styled-components';
// import Pagination from 'pages/media/components/Pagination';
// import Pagination from 'antd/lib/pagination';
import Pagination from "pages/storefront/CollectionType/components/Pagination"

// if(selected.type === "delete"){
//   return <DeleteContent modal={handle} handle={userHandle} />
// }

const initialSort = { fields: [{ field:'createdAt', order:'desc'}] }

// ** pagenation ajillahgui bgaa
const index = () => {
  const navigate = useNavigate()
  const { typeid } = useParams()
  const [ tableData, setTableData ] = useState({ 
    data:[], 
    isLoading:true, 
    isRefetch:false, 
    pagination:{ size: 8, number: 1 }, 
    sort: initialSort 
  })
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
      queryKey: ['collection', typeid],
      queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/collection/ct/getCt`, method: "post", body: {  _id: typeid }, restype: "elastic" }),
      onSuccess: (data) =>{
        const exists = data?._source?.fields?.map(item => ({
          ...CD[item.type], type:item.type,
          title: item.label, dataIndex: item.key, key: item.key, visible:true,  
          render: (rowItem) => CD[item.type]?.render?.(rowItem) ?? rowItem,
        }))
    
        const addition = Object.keys(tableAddition).map((el)=>({
          ...tableAddition[el], 
          dataIndex: tableAddition[el].key, visible:true, 
          render: item => tableAddition[el].render?.(item) ?? item,
        }))
    
        if(!exists) return
        setColumns([...exists, ...addition])
      }
    }
  )

  // title: Asc or desc
  // const fetchBody = { pagination: { size:5, number:1 } }

  const { refetch, isRefetching, data: childData = [] } = useQuery(
    {
      queryKey: ["collectiondata", typeid],
      enabled: isSuccess,
      onSuccess:(data) =>{
        handleCollectionData(data, false)
      },
      
      queryFn: () => request({ 
        mainUrl: window.urls.elasticsearch, 
        url: `/collection/cd/listCd`, 
        method: "post",  
      
        body: {
          ctId: typeid, 
          // pagination:tableData.pagination, 
          ...tableData,
          // sort:{ fields:[{  field:'Гачиг', key:"7bdc6fc5-64be-4725-990c-c507eed7fcef", type:"text", order:'asc' }] },
          // filters: [ { field:'Гачиг', key:"7bdc6fc5-64be-4725-990c-c507eed7fcef", type:"text",order:1,  action: { eq:'Инфляц энэ оны долдугаар сард 9.2 хувьтай гарлаа' } } ],
          // filters: [ { key:"4aa48c0c-f587-4b4e-a99a-d9935e420791", type:"category", order:7,  action: {  values:['улс төр'] } } ],
          
          // filters: [ { field:'createdAt', action: { lte: new Date() } } ],
        }, 
          // filter -- values zowhon category deer ajillana
          //** sort ni ajillahgui baina field uud deer */
          // sort:{ fields:[{ key:"e99114a2-7b00-417e-9e4f-ca00ecd8fe1a", field:'гарчиг', type:'text', order:'desc' }] }
          // { key:"099f7d74-1a66-4031-9d6f-16f50c3670b4", field:'Гарчиг', type:'text', order:'desc' }
        restype: "elastic" 
      })
    })

    // {key: 'нийгэм', doc_count: 2}
    // {key: 'спорт', doc_count: 1}
    // {key: 'улс төр', doc_count: 2}

    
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

  const handle = (cond, type, data) =>{
    if(type === "add"){
      navigate('create')
    }else{
      if(type === "delete"){
        setSelected({ isOpen:cond, type:type, data:data })
      }else{
        navigate(data._id, { data:cond })
      }
    }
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
          />
          <TableComponent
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
