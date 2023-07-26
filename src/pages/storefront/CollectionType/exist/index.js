import React, { useEffect, useState } from 'react'
import ModalComp from 'components/library/Modal';
import { useParams, useNavigate } from 'react-router-dom'
import TableComponent from 'pages/storefront/CollectionType/components/Table';
import DeleteContent from 'components/DeleteContent';
import request from 'miscs/request';
import TableMiscs from 'pages/storefront/CollectionType/components/TableMiscs';
import DynamicInputs, { tableAddition } from 'miscs/DynamicInputs';
import { useQuery, useMutation } from '@tanstack/react-query';
import Header from 'components/layouts/Header'

// if(selected.type === "delete"){
//   return <DeleteContent modal={handle} handle={userHandle} />
// }

// mash ih fetch hiij baigaag boliulah
const index = () => {
  const navigate = useNavigate()
  const { typeid, storeid } = useParams()
  const [tableData, setTableData] = useState([])
  const [columns, setColumns] = useState([])
  const [ selected, setSelected ] = useState({ isOpen:false, type:'', data:{} })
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

  const { isSuccess, isError, data = {} } = useQuery(
    {
      queryKey: ['collection', typeid],
      queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/collection/ct/getCt`, method: "post", headerBody:{ webId: storeid }, body: {  _id: typeid }, restype: "elastic" })
    }
  )

  const { isLoading, isRefetching, isFetched: childFetch, refetch, data: childData = [] } = useQuery(
    {
      queryKey: ["collectiondata", typeid],
      enabled: isSuccess,
      queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/collection/cd/listCd`, method: "post",  headerBody:{ webId: storeid }, body: { ctId: typeid }, restype: "elastic" }),
    })
    

  useEffect(() => {
    const exists = data?._source?.fields?.map(item => ({
      ...DynamicInputs[item.type],
      title: item.label, dataIndex: item.key, key: item.key, visible:true,  
      render: (rowItem) => DynamicInputs[item.type]?.render?.(rowItem) ?? rowItem,
    }))

    const addition = Object.keys(tableAddition).map((el)=>({
      title: tableAddition[el].title, dataIndex: tableAddition[el].key, key: tableAddition[el].key, visible:true,
      render:item => tableAddition[el].render(item)
    }))

    if(!exists) return
    setColumns([...exists, ...addition])
  }, [typeid, isSuccess, isError])

  useEffect(() => {
    const newArr = childData?.data?.map(item => {
      let ids = { _id: item?._id }
      let obj = {};
      if (Array.isArray(item?._source?.data)) {
        Object.keys(tableAddition).forEach(el => obj[el] = item?._source[el] )
        item?._source?.data.forEach(el => obj[el.key] = el.value[el.type])
        return { ...ids, ...obj }
      }
    }).filter(item => item)

    if(newArr){
      setTableData(newArr)
    }
    
  }, [typeid, childFetch, isRefetching])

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

 // 2 table tai bolson 2 dahi table ni
  return (
    <div>
      <Header initialLoad={!data?._source?.name && true} title={data?._source?.name ?? `...`} onClick={() =>handle(true, 'add')} btntext="Шинэ мэдээлэл оруулах" />

      <div className='table_parent'>
          <TableMiscs columns={columns} setColumns={setColumns} />
          <TableComponent
            isLoading={isLoading}
            handle={handle}
            data={tableData}
            TableData={{ columns: columns.filter(item=>item.visible) }}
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
    </div>
  )
}

export default index

// export const existLoader =  async ({ params }) => {
//   console.log(params)
//   return params
// }
