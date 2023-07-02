import React, { useEffect, useState, useId } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import TableComponent from 'components/Table';
import { queryClient } from "index"
import request from 'miscs/request';
import { useQuery } from '@tanstack/react-query';
import Header from 'components/layouts/Header'

export const useGetFetchQuery = (key, id) => {
  // return queryClient.getQueriesData({queryKey: [key], predicate: (item) => item._id === id });
  return queryClient.getQueryData([key]);
};

const HtmlToText = (html) => {
  var text = html.replace(/(<([^>]+)>)/g, "");
  return text.slice(0, 150)
}

const index = () => {
  const navigate = useNavigate()
  const { typeid, storeid } = useParams()
  // const { isFetched, data = [] } = useQuery({ enabled: false, queryKey: ['collection'], queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/collection/listCollection`, method: "post", body: { webId: storeid }, restype: "elastic" }) })

  const { isFetched, data = {} } = useQuery(
    {
      queryKey: ['collection', typeid],
      queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/collection/getCollection`, method: "post", body: { webId: storeid, _id: typeid }, restype: "elastic" })
    }
  )

  const { isLoading, isRefetching, isFetched: childFetch, data: childData = [] } = useQuery(
    {
      queryKey: ["collectiondata", typeid],
      enabled: isFetched,
      queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/collection/listCollectionData`, method: "post", body: { webId: storeid, collectionId: typeid }, restype: "elastic" }),
    })


  const [tableData, setTableData] = useState([])
  const [columns, setColumns] = useState([])

  

  useEffect(() => {
    if (data?.length > 0) {
      setColumns(data[0]?._source.model?.map(item => ({
        title: item.label, dataIndex: item.label, key: item.label,
        render: (rowItem) =>  item.type === "richtext" ? HtmlToText(rowItem) : rowItem
      })) ?? [])
    }
  }, [typeid, isFetched])

  console.log(childData, "--------------->")

  useEffect(() => {
    const newArr = childData.map(item => {
      let ids = { _id: item?._id }
      let obj = {};
      if (Array.isArray(item?._source?.data)) {
        item?._source?.data.forEach(el => obj[el.label] = el.values[el.type])
        return { ...ids, ...obj }
      }
    }).filter(item => item)
    setTableData(newArr)
  }, [typeid, childFetch, isRefetching])

  console.log(tableData)


  // const Handle = () => {
  //   navigate('create')
  // }

  const handle = (cond, type, data) =>{
    // console.log(cond)
    // console.log(type)
    // console.log(data)
    if(type === "add"){
      navigate('create')
    }else{
      navigate(data._id)
    }
  }

  return (
    <div>
      <Header title={data?.name ?? `hehe`} onClick={() =>handle(true, 'add')} btntext="Шинэ мэдээлэл оруулах" />
      <TableComponent
        isLoading={isLoading}
        handle={handle}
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
