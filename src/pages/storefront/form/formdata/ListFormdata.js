import React from 'react';
// import { useParams } from 'react-router-dom';
// import TableComponent from 'pages/storefront/content/components/Table';
// import TableMiscs from 'pages/storefront/content/components/TableMiscs';
// import { ftAssets, tableAddition } from '../components/SelectItems';
// import request from 'utils/request';
// import { useQuery } from '@tanstack/react-query';
// import Pagination from 'pages/storefront/content/components/Pagination';
// import { StyledCard } from '../components/Styles';

// const initialSort = { fields: [] };
// const initial = { data: [], isLoading: true, filters: [], isRefetch: false, pagination: { size: 8, number: 1 }, sort: initialSort };

//# endees ehlene 1 dehed
const List = (
   // { setSelect, formData, isSuccess }
   ) => {
   // const { typeid } = useParams();
   // const [tableData, setTableData] = useState(initial);
   // const [columns, setColumns] = useState([]);

   // useEffect(() => {
   //    if (!isSuccess) return;

   //    // const exists = formData?._source?.fields?.map((item, index) => ({
   //    //    ...ftAssets[item.type],
   //    //    type: item.type,
   //    //    title: item.label,
   //    //    dataIndex: item.key,
   //    //    key: item.key,
   //    //    visible: index < 6 ? true : false,
   //    //    render: (rowItem) => ftAssets[item.type]?.render?.(rowItem) ?? rowItem,
   //    // }));

   //    // const addition = Object.keys(tableAddition).map((el) => ({
   //    //    ...tableAddition[el],
   //    //    dataIndex: tableAddition[el].key,
   //    //    visible: true,
   //    //    render: (item) => tableAddition[el].render?.(item) ?? item,
   //    // }));

   //    // setColumns([...exists, ...addition]);

   // }, [isSuccess]);

   // const {
   //    isRefetching,
   //    refetch,
   //    data: ftdata,
   // } = useQuery({
   //    enabled: !!formData,
   //    queryKey: ['formdata', typeid],
   //    queryFn: () =>
   //       request({
   //          mainUrl: window.urls.mainservice,
   //          url: `/formdata`,
   //          body: { formId: typeid, ...tableData },
   //          method: 'post',
   //       }),
   //    // enabled: !isNew,
   //    onSuccess: (result) => {
   //       // update orohoor ni zas
   //       handleCollectionData(result, false);
   //    },
   //    onError: () => {
   //       setTableData((prev) => ({ ...prev, isRefetch: false }));
   //    },
   // });

   // const handleCollectionData = (fdata, isLoading) => {
   //    const newArr = fdata?.data?.map((item) => {
   //       let ids = { _id: item?._id };
   //       let obj = {};
   //       if (Array.isArray(item?._source?.answers)) {
   //          Object.keys(tableAddition).forEach((el) => (obj[el] = item?._source[el]));
   //          item?._source?.answers.forEach((el) => (obj[el.key] = el.value[el.value.type]));
   //          return { ...ids, ...obj };
   //       }
   //    });
   //    if (newArr) {
   //       setTableData((prev) => ({ ...prev, data: newArr, pagination: fdata.pagination, isRefetch: false, isLoading: isLoading }));
   //    }
   // };

   // useEffect(() => {
   //    if (tableData.isRefetch) refetch();
   // }, [tableData.isRefetch]);

   // const handle = (cond, type, fdata) => {
   //    setSelect({ cond: cond, type: type, fdata });
   // };

   return (
      <div>
         {/* changed */}
         {/* <TableMiscs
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
         <Pagination tableData={tableData} setTableData={setTableData} /> */}
      </div>
   );
};

export default List;
