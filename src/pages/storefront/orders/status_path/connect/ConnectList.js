import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import request from 'utils/request';
import EmptyState from 'components/EmptyState';
import { qKey } from 'utils/config/queryKeys';
import Header from 'components/layouts/Header';
import { Table, TagActive, Dialog } from 'components/custom';
import { initialAction } from 'utils/config/enums';
import { TbArrowNarrowRight } from 'react-icons/tb';
import styled from 'styled-components';
import ConnectAction from './ConnectAction';

const ConnectList = () => {
   const [select, setSelect] = useState(initialAction);
   const { data: Roles = [], isLoading: rolesLoad } = useQuery({
      queryKey: [qKey.role],
      queryFn: () => request({ mainUrl: window.urls.auth, url: `role`, searchParams: { type: 'NORMAL' } }),
   });

   const { data = [], isLoading } = useQuery({
      queryKey: [qKey.localStatusPath, 'list'],
      queryFn: () => request({ mainUrl: window.urls.order, url: 'local-status-path' }),
   });

   const tableAction = (cond, type, rowData) => {
      setSelect({ isOpen: cond, type: type, data: rowData });
   };

   return (
      <>
         <Header title="Холбоос жагсаалт" />
         {data.length === 0 && !isLoading && !rolesLoad ? (
            <EmptyState title="Төлөв олдсонгүй" />
         ) : (
            <Table
               action={tableAction}
               loading={isLoading}
               columns={[
                  ...columnDef,
                  {
                     header: 'Хэрэглэгчийн эрх',
                     accessorKey: 'permitted_roles',
                     cell: ({ getValue }) => (
                        <StyledCell>
                           {getValue()?.map((item, ind) => {
                              const found = Roles.find((element) => element.id === item);
                              return (
                                 <TagActive isActive={found?.type === 'GENERATED' ? true : false} key={ind}>
                                    {found?.name}
                                 </TagActive>
                              );
                           })}
                        </StyledCell>
                     ),
                  },
               ]}
               data={data}
            />
         )}
         <Dialog title={`Холбоос`} open={select.isOpen} onCancel={(e) => setSelect((prev) => ({ ...prev, isOpen: e }))}>
            <ConnectAction selected={select} setSelect={setSelect} Roles={Roles} />
         </Dialog>
      </>
   );
};

export default ConnectList;

const columnDef = [
   {
      header: 'Холбоос',
      // accessorKey: 'notify_email',
      size: 300,
      cell: ({ row }) => {
         return <ConnectComponent from_status_name={row.original.from_status_name} to_status_name={row.original.to_status_name} />;
      },
   },
   {
      header: 'Үүсгэсэн',
      accessorKey: 'created_by',
   },
];

const StyledCell = styled.div`
   display: flex;
   gap: 8px;
`;

export const ConnectComponent = ({ from_status_name, to_status_name }) => {
   return (
      <StyledConnect>
         <TagActive isActive className="names">
            {from_status_name}
         </TagActive>
         <span className="arrow">
            <TbArrowNarrowRight />
         </span>
         <TagActive isActive className="names">
            {to_status_name}
         </TagActive>
      </StyledConnect>
   );
};

const StyledConnect = styled.div`
   display: flex;
   align-items: center;
   gap: 6px;
   .names {
      line-height: 16px;
   }
   .arrow {
      color: ${(props) => props.theme.mainColor};
      font-size: 16px;
   }
`;
