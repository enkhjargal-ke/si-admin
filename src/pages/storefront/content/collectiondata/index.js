import React, { useEffect, useState } from 'react';
import ModalComp from 'components/library/Modal';
import { useParams, useNavigate } from 'react-router-dom';
import TableComponent from 'pages/storefront/content/components/Table';
import { qKey } from 'utils/config/queryKeys';
import { CollectionList } from 'components/svgs/advanced';
import DeleteContent from 'components/DeleteContent';
import { ButtonStyle } from 'utils/elements/Styles';
import request, { queryData } from 'utils/request';
import { useGetCT } from 'utils/hooks/useQueries';
import TableMiscs from 'pages/storefront/content/components/TableMiscs';
import CD, { tableAddition } from 'pages/storefront/content/components/assets/CD';
import { useQuery, useMutation } from '@tanstack/react-query';
import Header from 'components/layouts/Header';
import styled from 'styled-components';
import Pagination from 'pages/storefront/content/components/Pagination';

const initialSort = { fields: [{ field: 'createdAt', order: 'desc' }] };
const initial = { data: [], isLoading: true, filters: [], isRefetch: false, pagination: { size: 8, number: 1 }, sort: initialSort };

// ** pagenation ajillahgui bgaa
const CollectionData = ({ setCTActive }) => {
   const navigate = useNavigate();
   const { typeid, storeid } = useParams();
   const webData = queryData('web', storeid);
   const [tableData, setTableData] = useState(initial);
   const [columns, setColumns] = useState([]);
   const [selected, setSelected] = useState({ isOpen: false, type: '', data: {} });

   const { isLoading: deleteLoad, mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/collection/cd/deleteCd`,
            body: body,
            method: 'delete',
         }),
      onSuccess: () => {
         refetch();
      },
      onSettled: () => setSelected({ isOpen: false }),
   });

   const { data = {}, isSuccess, isLoading } = useGetCT({
      qId: typeid,
      options: {
         onSuccess: (data) => {
            const addition = Object.keys(tableAddition).map((el) => ({
               ...tableAddition[el],
               dataIndex: tableAddition[el].key,
               visible: false,
               render: (item) => tableAddition[el].render?.(item) ?? item,
            }));

            if (data?._source?.fields?.length === 0) {
               setColumns([]);
               return;
            }

            const exists = data?._source?.fields?.map((item, index) => ({
               ...CD[item.type],
               type: item.type,
               title: item.label,
               dataIndex: item.key,
               key: item.key,
               visible: index < 5 ? true : false,
               render: (rowItem) => CD[item.type]?.render?.(rowItem) ?? rowItem,
            }));

            // if(!exists || exists.length === 0) return
            setColumns([...exists, ...addition]);
         },
      },
   });

   const {
      refetch,
      isLoading:cdLoading,
      isRefetching,
      data: cddatas = [],
   } = useQuery({
      queryKey: [qKey.cd, typeid],
      enabled: isSuccess,
      onSuccess: (data) => {
         handleCollectionData(data, false);
      },
      onError: () => {
         setTableData((prev) => ({ ...prev, isRefetch: false }));
      },
      queryFn: () =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/collection/cd/listCd`,
            method: 'post',
            body: { ctId: typeid, ...tableData },
         }),
   });

   const handleCollectionData = (cddata, isLoading) => {
      const newArr = cddata?.data?.map((item) => {
         let ids = { _id: item?._id };
         let obj = {};
         if (Array.isArray(item?._source?.data)) {
            Object.keys(tableAddition).forEach((el) => (obj[el] = item?._source[el]));
            item?._source?.data.forEach((el) => (obj[el.key] = el.value[el.type]));
            return { ...ids, ...obj };
         }
      });
      if (newArr) {
         setTableData((prev) => ({ ...prev, data: newArr, pagination: cddata.pagination, isRefetch: false, isLoading: isLoading }));
      }
   };

   useEffect(() => {
      if (tableData.isRefetch) refetch();
   }, [tableData.isRefetch]);

   const handle = (cond, type, cddata) => {
      if (type === 'to_builder') {
         window.open(
            `${window.urls.builder}/${storeid}?slug=/${data?._source?.name?.toLowerCase()}&type=page&collectionId=${cddata._id}`,
            '_blank'
         );
         return;
      }

      if (type === 'to_web') {
         window.open(`https://${webData?.domain}/${data?._source?.name?.toLowerCase()}/${cddata._id}`, '_blank');
         return;
      }

      if (type === 'add') {
         navigate('create');
         return;
      }
      if (type === 'delete') {
         setSelected({ isOpen: cond, type: type, data: cddata });
         return;
      }

      navigate(cddata._id, { data: cond });
   };

   const deleteHandle = () => {
      mutate({ _id: selected.data?._id });
   };

   // 2 table tai bolson 2 dahi table ni
   return (
      <Container>
         <Header
            className="head_v2"
            // initialLoad={!data?._source?.name && true}
            title={data?._source?.name ?? `...`}
            onClick={columns?.length !== 0 ? () => handle(true, 'add') : null}
            btntext="Шинэ мэдээлэл оруулах"
         />
         {!isLoading && !cdLoading && columns?.length === 0 ? (
            <div className="empty_component">
               <CollectionList />
               <div className="title">Контент дээрээ шинэ талбар нэмэх</div>
               <ButtonStyle secondary className="v2" onClick={() => setCTActive((prev) => !prev)}>
                  Контент удирдах
               </ButtonStyle>
            </div>
         ) : (
            <div>
               <div className="table_header">
                  <TableMiscs
                     typeid={typeid}
                     columns={columns}
                     setColumns={setColumns}
                     childData={cddatas}
                     handleCollectionData={handleCollectionData}
                     setTableData={setTableData}
                     tableData={tableData}
                     cdtable
                  />
                  {/* <h1 onClick={()=>setCTActive(prev=>!prev)}>collction</h1> */}
                  <ButtonStyle secondary className="v2" onClick={() => setCTActive((prev) => !prev)}>
                     Контент удирдах
                  </ButtonStyle>
               </div>

               <TableComponent
                  initialSort={initialSort}
                  setTableData={setTableData}
                  isLoading={tableData.isLoading || isRefetching}
                  handle={handle}
                  data={tableData.data}
                  columns={{ columns: columns.filter((item) => item.visible) }}
                  cdtable
               />

               <Pagination tableData={tableData} setTableData={setTableData} />
            </div>
         )}

         <ModalComp title={data?._source?.name ?? ``} open={selected.isOpen} footer={null} onCancel={() => setSelected({ isOpen: false })}>
            <DeleteContent isLoading={deleteLoad} modal={(e) => handle(e, 'delete')} handle={deleteHandle} />
         </ModalComp>
      </Container>
   );
};

export default CollectionData;

const Container = styled.div`
   .empty_component {
      padding: 20px 0px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      gap: 20px;
      .title {
         font-size: ${(props) => props.theme.fs4};
         font-weight: ${(props) => props.theme.fontSemiBold};
      }
   }
   .table_header {
      display: flex;
      // align-items:center;
      gap: 15px;
      .v2 {
         padding: 7px 20px;
         border: 1px solid ${(props) => props.theme.sectionBorderColor};
         border-radius: ${(props) => props.theme.halfBorderRadius};
      }
   }
   .head_v2 {
      padding: 5px 0px 30px 0px;
   }
`;

// export const existLoader =  async ({ params }) => {
//   console.log(params)
//   return params
// }
