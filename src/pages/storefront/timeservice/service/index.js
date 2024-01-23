import React from 'react';
import { StyledCard, StyledCategory } from 'pages/storefront/products/category';
import Header from 'components/layouts/Header';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import request from 'utils/request';
import { qKey } from 'utils/config/queryKeys';
import { Table } from 'components/custom';

const index = ({ name }) => {
   const navigate = useNavigate();
   const { data = [], isLoading } = useQuery({
      queryKey: [`${qKey.service}/search`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'services/search',
            method: 'post',
            body: {
               page: 1,
               pageSize: 10,
            },
         }),
   });

   return (
      <StyledCategory>
         <Header title={name} onClick={() => navigate('new')} btntext={name + ' нэмэх'} />
         {/* <Table
            loading={isLoading}
            columns={columnDef}
            action={handle}
            data={data}
            additionalBtn={({ data }) => (
               <div onClick={() => handle(true, 'copy', data)} className="action">
                  <BiDuplicate />
               </div>
            )}
            // headAction={<Button sizes='sm' onClick={() => handle(true, 'add')} fullradius icon={<IoAdd />} variant="primary">Нэмэх</Button>}
         /> */}
         {/* <Dialog title={props.name} open={selectData.isOpen} onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}>
            <PageActions handle={handle} selected={selectData} />
         </Dialog> */}
      </StyledCategory>
   );
};

export default index;
const columnDef = [
   {
      header: 'Хуудасны нэр',
      accessorKey: 'name'
   },
   {
      header: 'Холбоос (slug)',
      accessorKey: 'slug'
   }
];
