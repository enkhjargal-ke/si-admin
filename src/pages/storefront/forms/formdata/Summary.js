import React from 'react'
// import { useParams } from 'react-router-dom';
// import { coretypes } from 'miscs/enums'
// import { tableColumns } from '../components/SelectItems';
// import request from 'miscs/request';
// import { useQuery } from '@tanstack/react-query';
import { StyledCard } from '../components/Styles'

//# endees ehlene 1 dehed
const Summary = () => {
   //  const { typeid } = useParams();

   //  const {
   //      isSuccess,
   //      // formData = {},
   //   } = useQuery({
   //      queryKey: [coretypes.ft, typeid],
   //      queryFn: () =>
   //         request({
   //            mainUrl: window.urls.elasticsearch,
   //            url: `/form?id=${typeid}`,
   //            method: 'get',
   //            restype: 'elastic',
   //         }),
   //      onSuccess:(result) =>{
   //          console.log(result, "---------------> formtype")
   //          const exists = result?._source?.fields?.map((item, index) => ({
   //              ...tableColumns[item.types], type:item.type,
   //              title: item.label, dataIndex: item.key, key: item.key, visible: index < 5 ? true : false,
   //              render: (rowItem) => tableColumns[item.type]?.render?.(rowItem) ?? rowItem,
   //          }))
   //          // its done
   //          console.log(exists, "------->exists")
   //      },
   //   });

   //  // const { isSuccess, data = {} } = useQuery(
   //  //     {
   //  //         queryKey: [coretypes.ft, typeid],
   //  //         queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/collection/ct/getCt`, method: "post", body: {  _id: typeid }, restype: "elastic" }),
   //  //         onSuccess: (result) =>{
   //  //         }
   //  //     }
   //  // )
    
   //  const {
   //    isLoading: loading,
   //    // formData = {},
   // } = useQuery({
   //    enabled:isSuccess,
   //    queryKey: ['formdata', typeid],
   //    queryFn: () =>
   //       request({
   //          mainUrl: window.urls.elasticsearch,
   //          url: `/formdata`,
   //          body:{ formId:typeid, pagination: { size: 100, number: 0 }},
   //          method: 'post',
   //          restype: 'elastic',
   //       }),
   //    // enabled: !isNew,
   //    onSuccess:(result) =>{
   //      console.log(result, "---------------> formdata")
   //    },
   // });


  return (
    <div className=''>
          <StyledCard>
            <div className='title'>detail</div>
            <div className='title'>Detail</div>
          </StyledCard>
      </div>
  )
}

export default Summary

  