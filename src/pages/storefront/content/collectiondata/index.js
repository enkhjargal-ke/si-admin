import React, { useEffect, useState } from 'react';
import { Button, Dialog, Table } from 'components/custom';
import { useParams, useNavigate } from 'react-router-dom';
import { qKey } from 'utils/config/queryKeys';
import { FaEye } from 'react-icons/fa';
import { ImLink } from 'react-icons/im';
import EmptyState from 'components/EmptyState';
import { Empty } from 'components/svgs/advanced';
import DeleteContent from 'components/DeleteContent';
import request, { queryData } from 'utils/request';
import { useGetCT } from 'utils/hooks/useQueries';
import CD, { tableAddition } from 'pages/storefront/content/components/assets/CD';
import { useQuery, useMutation } from '@tanstack/react-query';
import Header from 'components/layouts/Header';
import styled from 'styled-components';
import { Storage } from 'components/svgs/menu';

// import Pagination from 'pages/storefront/content/components/Pagination';
// import { ButtonStyle } from 'utils/elements/Styles';
// import TableComponent from 'pages/storefront/content/components/Table';
// import TableMiscs from 'pages/storefront/content/components/TableMiscs';

function sortConvert(state, reverse) {
   if (reverse) {
      return state ? [{ id: state.field, desc: state.order === 'desc' }] : [];
   }
   return { fields: [{ field: state.id, order: state?.desc ? `desc` : `asc` }] };
}

// const initialSort = { field: 'createdAt', order: 'desc' };
const initialSort = { id: 'createdAt', desc: true };
export const initial = { data: [], isLoading: true, filters: [], isRefetch: false };
// sort: sortConvert(initialSort)

// ** pagenation ajillahgui bgaa
const CollectionData = ({ setCTActive }) => {
   const navigate = useNavigate();
   const { typeid, storeid } = useParams();
   const webData = queryData('web', storeid);
   const [fetchBody, setFetchBody] = useState(initial);

   const [search, setSearch] = useState({ value: '', isActive: false });
   const [pagination, setPagination] = useState({ pageSize: 10, pageIndex: 0 });
   const [sort, setSort] = useState([initialSort]);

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

   const {
      data = {},
      isSuccess,
      isLoading,
   } = useGetCT({
      qId: typeid,
      options: {
         onSuccess: (data) => {
            const addition = Object.keys(tableAddition).map((el) => ({
               ...tableAddition[el],
               cell: ({ getValue }) => tableAddition[el].cell?.(getValue()) ?? getValue(),
            }));

            if (data?._source?.fields?.length === 0) {
               setColumns([]);
               return;
            }

            const exists = data?._source?.fields?.map((item) => ({
               ...CD[item.type],
               type: item.type,
               header: item.label,
               accessorKey: item.key,
               id: item.key,
               // dataIndex: item.key,
               // key: item.key,
               // visible: index < 5 ? true : false,
               enableSorting: false,
               cell: ({ getValue }) => CD[item.type]?.cell?.(getValue()) ?? getValue(),
            }));

            // if(!exists || exists.length === 0) return
            setColumns([...exists, ...addition]);
         },
      },
   });

   const { mutate: searchMutate, isLoading: searchLoad } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/collection/cd/searchCd`,
            body: body,
            method: 'post',
         }),
      onSuccess: (res) => {
         handleCollectionData(res, true);
      },
   });

   const {
      refetch,
      isLoading: cdLoading,
      isRefetching,
      data: cddatas = [],
   } = useQuery({
      queryKey: [qKey.cd, typeid],
      enabled: isSuccess,
      onSuccess: (data) => {
         handleCollectionData(data?.data, false);
         setSearch({ value: '', isActive: false });
         setSort(sortConvert(data.meta?.sort?.fields?.at?.(0), true));
      },
      onError: () => {
         setFetchBody((prev) => ({ ...prev, isRefetch: false }));
      },
      queryFn: () =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/collection/cd/listCd`,
            method: 'post',
            fullResponse: true,
            body: {
               ctId: typeid,
               ...fetchBody,
               sort: sort?.at(0) ? sortConvert(sort?.at(0)) : { fields: [] },
               pagination: {
                  number: pagination.pageIndex + 1,
                  size: pagination.pageSize,
               },
            },
         }),
   });

   const handleCollectionData = (cddata, searchActive) => {
      const newArr = cddata?.data?.map((item) => {
         let ids = { _id: item?._id };
         let obj = {};
         if (Array.isArray(item?._source?.data)) {
            Object.keys(tableAddition).forEach((el) => (obj[el] = item?._source[el]));
            item?._source?.data.forEach((el) => {
               obj[el.key] = el.value[el.type];
            });
            return { ...ids, ...obj };
         }
      });
      if (newArr) {
         setPagination({ pageIndex: cddata.pagination.number - 1, pageSize: cddata.pagination.size, total: cddata.pagination.total });
         setFetchBody((prev) => ({ ...prev, data: newArr, isRefetch: false }));
         setSearch((prev) => ({ ...prev, isActive: searchActive }));
      }
   };

   useEffect(() => {
      if (!search.isActive) {
         refetch();
      }
   }, [pagination.pageSize, pagination.pageIndex, sort?.length, sort?.at?.(0)?.id, sort?.at?.(0)?.desc]);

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
         navigate('new');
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

   const searchAction = (value) => {
      if (value.length < 2) {
         handleCollectionData(cddatas.data, false);
         return;
      }

      setSearch({ value: value, isActive: true });
      // console.log("work here")
      searchMutate({ value: value, ctIds: [typeid] });
   };

   // console.log("render or not")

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
            <EmptyState
               icon={<Empty />}
               action={() => setCTActive((prev) => !prev)}
               actionTitle={`Контент удирдах`}
               title="Контент дээрээ шинэ талбар нэмэх"
            />
         ) : (
            <div>
               <Table
                  // columns={{ columns: columns.filter((item) => item.visible) }}
                  columns={columns}
                  data={fetchBody.data}
                  action={handle}
                  loading={cdLoading || isLoading || isRefetching || searchLoad}
                  additionalBtn={(rowdata) => {
                     return (
                        <>
                           <div onClick={() => handle(true, 'to_builder', rowdata?.data)} className="action">
                              <ImLink />
                           </div>
                           <div onClick={() => handle(true, 'to_web', rowdata?.data)} className="action">
                              <FaEye />
                           </div>
                        </>
                     );
                  }}
                  headAction={
                     <div className="table_header">
                        <Button
                           sizes="sm"
                           variant="secondary"
                           icon={<Storage />}
                           className="v2"
                           onClick={() => setCTActive((prev) => !prev)}
                        >
                           Контент удирдах
                        </Button>
                     </div>
                  }
                  isScroll
                  //when server-side usage
                  manualPagination
                  pagination={pagination}
                  setPagination={setPagination}
                  manualSorting
                  sort={sort}
                  setSort={setSort}
                  searchValue={search.value}
                  setSearch={searchAction}
               />
            </div>
         )}

         <Dialog title={data?._source?.name ?? ``} open={selected.isOpen} onCancel={() => setSelected({ isOpen: false })}>
            <DeleteContent isLoading={deleteLoad} modal={(e) => handle(e, 'delete')} handle={deleteHandle} />
         </Dialog>
      </Container>
   );
};

export default CollectionData;

const Container = styled.div`
   .table_header {
      display: flex;
      gap: 15px;
   }
   .head_v2 {
      padding: 5px 0px 30px 0px;
   }
`;
