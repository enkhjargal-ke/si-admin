import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import TableComponent from 'pages/storefront/CollectionType/components/Table';
import TableMiscs from 'pages/storefront/CollectionType/components/TableMiscs';
import { tableColumns, tableAddition } from '../components/SelectItems';
import request from 'miscs/request';
import { useQuery } from '@tanstack/react-query';
import Pagination from "pages/storefront/CollectionType/components/Pagination"
// import { StyledCard } from '../components/Styles';

const initialSort = { fields: [] };
const initial = { data: [], isLoading: true, filters: [], isRefetch: false, pagination: { size: 10, number: 1 }, sort: initialSort };

//# endees ehlene 1 dehed
const List = ({ setSelect, formData }) => {
   const { typeid } = useParams();
   const [tableData, setTableData] = useState(initial);
   const [columns, setColumns] = useState([]);

   useEffect(() =>{
    const exists = formData?._source?.fields?.map((item, index) => ({
        ...tableColumns[item.type],
        type: item.type,
        title: item.label,
        dataIndex: item.key,
        key: item.key,
        visible: index < 6 ? true : false,
        render: (rowItem) => tableColumns[item.type]?.render?.(rowItem) ?? rowItem,
     }));

     const addition = Object.keys(tableAddition).map((el) => ({
        ...tableAddition[el],
        dataIndex: tableAddition[el].key,
        visible: true,
        render: (item) => tableAddition[el].render?.(item) ?? item,
     }));

     setColumns([...exists, ...addition]);

   },[])

   const {
      isRefetching,
      refetch,
      data: ftdata,
   } = useQuery({
      enabled: !!formData,
      queryKey: ['formdata', typeid],
      queryFn: () =>
         request({
            mainUrl: window.urls.elasticsearch,
            url: `/formdata`,
            body:{ formId:typeid, ...tableData },
            method: 'post',
            restype: 'elastic',
         }),
      // enabled: !isNew,
      onSuccess: (result) => {
        // console.log(result, "-------->")
        // update orohoor ni zas
         handleCollectionData(result, false);
      },
      onError: () => {
         setTableData((prev) => ({ ...prev, isRefetch: false }));
      },
   });

   const handleCollectionData = (fdata, isLoading) => {
      const newArr = fdata?.data?.map((item) => {
         let ids = { _id: item?._id };
         let obj = {};
         if (Array.isArray(item?._source?.answers)) {
            Object.keys(tableAddition).forEach((el) => (obj[el] = item?._source[el]));
            item?._source?.answers.forEach((el) => (obj[el.key] = el.value[el.value.type]));
            return { ...ids, ...obj };
         }
      });
      if (newArr) {
         setTableData((prev) => ({ ...prev, data: newArr, pagination: fdata.pagination, isRefetch: false, isLoading: isLoading }));
      }
   };

   useEffect(() => {
      if (tableData.isRefetch) refetch();
   }, [tableData.isRefetch]);

   const handle = (cond, type, fdata) => {
      setSelect({ cond:cond, type:type, fdata })
   };

   return (
      <div>
         <TableMiscs 
            typeid={typeid} 
            columns={columns} 
            setColumns={setColumns} 
            childData={ftdata} 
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
            columns={{ columns: columns.filter((item) => item.visible) }}
         />
         <Pagination tableData={tableData} setTableData={setTableData} />
      </div>
   );
};

export default List;
