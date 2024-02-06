import React, { useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import request from 'utils/request';
import EmptyState from 'components/EmptyState';
import useCustomSearchParams from 'utils/hooks/CustomSearchParams';
import { qKey } from 'utils/config/queryKeys';
import Header from 'components/layouts/Header';
import { CommaPrice } from 'utils/CellRenders';
import { Button, Table, TagActive, SelectInput } from 'components/custom';
import { DebouncedInput } from 'components/custom/Table';
import { StyledPrice } from '../products';
import styled from 'styled-components';
import { LuListFilter } from 'react-icons/lu';
import { DialogHeader } from 'components/custom/Dialog';
import { AiOutlineClose } from 'react-icons/ai';

const OrderIndex = ({ name }) => {
   const selectRef = useRef();
   const [search, setSearch] = useCustomSearchParams({});
   const [filterShow, setFilterShow] = useState(false);

   const { data: StatusData = [], isLoading: statusLoading } = useQuery({
      queryKey: [qKey.orderstatus], //JSON.stringify(pagination)
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: 'local-status',
         }),
   });

   const { data = [], isLoading } = useQuery({
      queryKey: [qKey.order, search], //JSON.stringify(search)
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: 'order',
            // searchParams: { dt_created_at:'desc' },
            // searchParams: { order_number:'BBX2500194309' },
            // searchParams: { [`user_phone:contains`]:'99801' },
            // searchParams: { sort:'dt_created_at:desc' },
            searchParams: { sort: 'dt_updated_at:desc', ...search },
         }),
        //  keepPreviousData: true, 
        staleTime: 1000
   });


   return (
      <StyledOrder active={filterShow ? `400` : `0`}>
         <div className="right">
            <Header title={name} />
            {Object.keys(search)?.length === 0 && data.length === 0 && !isLoading && !statusLoading ? (
               <EmptyState title="Захиалга байхгүй байна" />
            ) : (
               <Table
                  headAction={
                     <Button
                        onClick={() => setFilterShow((prev) => !prev)}
                        sizes="sm"
                        variant="secondary"
                        fullradius
                        icon={<LuListFilter />}
                     >
                        Шүүх
                        {Object.keys(search)?.length === 0 ? null : (
                           <StyledCount className="count">{Object.keys(search)?.length}</StyledCount>
                        )}
                     </Button>
                  }
                  loading={isLoading || statusLoading}
                  columns={[
                     {
                        header: 'Төлөв',
                        accessorKey: 'status',
                        cell: ({ getValue }) => {
                           return (
                              <TagActive>{StatusData.find((item) => item.status_key === getValue())?.status_name ?? 'Алдаатай!'}</TagActive>
                           );
                        },
                     },
                     ...columnDef,
                  ]}
                  data={data}
               />
            )}
         </div>
         <StyledFilter>
            <DialogHeader>
               <div className="dialog_title">Захиалга шүүх</div>
               <button onClick={() => setFilterShow(false)} className="IconButton">
                  <AiOutlineClose />
               </button>
            </DialogHeader>
            <div className="filter_body">
               <SelectInput
                  isSearchable={false}
                  value={search.status ?? false}
                  onChange={(value) => (value ? setSearch((prev) => ({ ...prev, ['status']: value })) : null)}
                  options={StatusData}
                  selectValue="status_key"
                  isClearable={false}
                  selectLabel="status_name"
                  label="Төлөв"
                  ref={selectRef}
               />

               <DebouncedInput
                  value={search.user_phone}
                  onChange={(value) => setSearch((prev) => ({ ...prev, ['user_phone:contains']: value }))}
                  label="Утасны дугаараар"
                  type="number"
                  placeholder="99801406"
                  width={"100%"}
                  sizes="md"
                  radiusfull={false}
               />

            </div>
            <div className={`footer ${Object.keys(search)?.length > 0 ? `footer_active` : ``}`}>
               {Object.keys(search)?.length} - шүүлт хийгдсэн
               <Button
                  disabled={Object.keys(search)?.length === 0}
                  onClick={() => (setSearch({}), selectRef.current.clearValue())}
                  variant="default"
                  fullradius
                  sizes="sm"
               >
                  Цэвэрлэх
               </Button>
            </div>
         </StyledFilter>
      </StyledOrder>
   );
};

export default OrderIndex;

const StyledCount = styled.div`
   color: ${(props) => props.theme.dangerColor};
   font-weight: ${(props) => props.theme.fontSemiBold};
`;
const StyledOrder = styled.div`
   display: grid;
   grid-template-columns: 1fr ${({ active }) => active}px;
   transition: all 250ms ease-out;
`;

const StyledFilter = styled.div`
   width: 100%;
   height: 100dvh;
   overflow: hidden;
   position: sticky;
   top: 0;
   right: 0;
   background-color: ${(props) => props.theme.boxBackground};
   transform: translateX(${(props) => `${props.theme.mainPadding}`}px);
   box-shadow: 0 3px 24px 0 rgba(22, 45, 61, 0.18), 0 8px 8px 0 rgba(22, 45, 61, 0.12);
   .filter_body {
      height: calc(100dvh - 47px - 47px);
      overflow-y: auto;
      padding: 25px;
   }
   .footer {
      height: 47px;
      padding: 0px 25px;
      border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-weight: ${(props) => props.theme.fontSemiBold};
      color: ${(props) => props.theme.lightTextColor};
      user-select: none;
   }
   .footer_active {
      color: ${(props) => props.theme.textColor};
   }
`;

const columnDef = [
   {
      header: 'Код',
      accessorKey: 'order_number',
   },
   {
      header: 'Огноо',
      accessorKey: 'dt_created_at',
      cell: ({ getValue }) => {
         return getValue()?.slice(0, 16)?.replace('T', ' / ');
      },
   },
   {
      header: 'Төлөх дүн',
      accessorKey: 'pmnt_items_total',
      cell: ({ getValue }) => {
         return (
            <StyledPrice>
               {CommaPrice(getValue())} <span className="price">₮</span>
            </StyledPrice>
         );
      },
   },
   {
      header: 'Хэнээс',
      accessorKey: 'user_name',
   },
   {
      header: 'Холбогдох',
      accessorKey: 'user_phone',
   },
];
