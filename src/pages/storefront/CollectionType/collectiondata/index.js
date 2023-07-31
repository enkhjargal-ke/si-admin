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

// if(selected.type === "delete"){
//   return <DeleteContent modal={handle} handle={userHandle} />
// }

// ** pagenation ajillahgui bgaa
const index = () => {
  const navigate = useNavigate()
  const { typeid, storeid } = useParams()
  const [tableData, setTableData] = useState({ data:[], isLoading:true, pagination:{ size: 20, number: 1 } })
  const [columns, setColumns] = useState([])
  const [ selected, setSelected ] = useState({ isOpen:false, type:'', data:{} })

  // const [fetchBody, setFetchBody] = useState({ pagination: { size: 5, number: 1 } });
  // const { isFetched, data = [] } = useQuery({ enabled: false, queryKey: ['collection'], queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/collection/listCollection`, method: "post", body: { webId: storeid }, restype: "elastic" }) })
  const { isLoading:deleteLoad, mutate } = useMutation({
      mutationFn: (body) =>
        request({
            mainUrl: window.urls.elasticsearch,
            url: `/collection/cd/deleteCd`,
            headerBody: { webId: storeid },
            body: body,
            method: "delete",
            restype: 'elastic',
        }),
  });


  const { isSuccess, data = {} } = useQuery(
    {
      queryKey: ['collection', typeid],
      queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/collection/ct/getCt`, method: "post", headerBody:{ webId: storeid }, body: {  _id: typeid }, restype: "elastic" }),
      onSuccess: (data) =>{
        const exists = data?._source?.fields?.map(item => ({
          ...CD[item.type],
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

  // const fetchBody = { pagination: { size:5, number:1 } }

  const { refetch, data: childData = [] } = useQuery(
    {
      queryKey: ["collectiondata", typeid],
      enabled: isSuccess,
      onSuccess:(data) =>{
        handleCollectionData(data, false)
      },
      queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/collection/cd/listCd`, method: "post",  headerBody:{ webId: storeid }, body: { ctId: typeid, pagination:tableData.pagination }, restype: "elastic" }),
    })
    


  const handleCollectionData = (cddata, isLoading) => {
    setTableData(prev=>({ ...prev, isLoading:isLoading }))
    const newArr = cddata?.data?.map(item => {
      let ids = { _id: item?._id }
      let obj = {};
      if (Array.isArray(item?._source?.data)) {
        Object.keys(tableAddition).forEach(el => obj[el] = item?._source[el] )
        item?._source?.data.forEach(el => obj[el.key] = el.value[el.type])
        return { ...ids, ...obj }
      }
    }).filter(item => item)

    if(newArr){
      setTableData({ data:newArr, pagination:cddata.pagination, isLoading:isLoading })
    }
  }

  // useEffect(() => {
  //   handleCollectionData(childData, isLoading)
  // }, [typeid, isRefetching, isLoading])

  // const Handle = () => {
  //   navigate('create')
  // }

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

  // console.log(fetchBody,"fetchBody")

  // const Onchange = (event) =>{
  //   setTableData(prev=>({ ...prev, pagination:{ ...prev.pagination, number:3  } }))
  //   refetch({ })
  // }
  
  // const onShowSizeChange = (event) =>{
  //   console.log(event)
  // }

 // 2 table tai bolson 2 dahi table ni
  return (
    <Container>
      <Header className="head_v2" initialLoad={!data?._source?.name && true} title={data?._source?.name ?? `...`} onClick={() =>handle(true, 'add')} btntext="Шинэ мэдээлэл оруулах" />

      <div className='table_parent'>
          <TableMiscs typeid={typeid} columns={columns} setColumns={setColumns} storeid={storeid} childData={childData} handleCollectionData={handleCollectionData} />
          <TableComponent
            isLoading={tableData.isLoading}
            handle={handle}
            data={tableData.data}
            columns={{ columns: columns.filter(item=>item.visible) }}
          />
          {/* { tableData.pagination.size < tableData?.pagination?.total  && <Pagination fetchBody={tableData} setFetchBody={setTableData} />} */}
          {/* <Pagination
            defaultPageSize={tableData?.pagination?.size}
            defaultCurrent={tableData?.pagination?.number}
            pageSize={tableData?.pagination?.size}
            current={tableData?.pagination?.number}
            total={tableData?.pagination?.total}
            showSizeChanger
            showQuickJumper
            showTotal={(total) => `Total ${total} items`}
            onChange={Onchange}
            onShowSizeChange={onShowSizeChange}
          />; */}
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
