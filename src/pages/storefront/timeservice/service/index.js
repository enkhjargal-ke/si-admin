import React, { useState } from 'react';
import { StyledCategory } from 'pages/storefront/products/category';
import Header from 'components/layouts/Header';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import request, { useReFetch } from 'utils/request';
import { qKey } from 'utils/config/queryKeys';
import { Dialog, Table, ImageHolder } from 'components/custom';
import { initialAction } from 'utils/config/enums';
import DeleteContent from 'components/DeleteContent';
import styled from 'styled-components';

const index = (props) => {
   const navigate = useNavigate();
   const [selectData, setSelectData] = useState(initialAction);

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
   
   const { mutate, isLoading: updateLoad } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: 'delete',
            url: `services/${body.id}`,
         }),
      onSuccess: () => {
         useReFetch(`${qKey.service}/search`);
         // messageAlert('Хүсэлт амжилттай');
         setSelectData({ isOpen: false });
      },
   });
   const handle = (isOpen, type, data) => {
      if (type === 'delete') {
         setSelectData({ isOpen: isOpen, id: data.id });
         return;
      }
      navigate(`${data.id}`);
   };
   return (
      <StyledCategory>
         <Header headerAsset={props?.headerAsset} title={props.name} onClick={() => navigate('new')} btntext={props.name + ' нэмэх'} />
         <Table
            loading={isLoading}
            columns={columnDef}
            action={handle}
            data={data?.map((item) => ({ id: item._id, ...item?._source }))}
            // additionalBtn={
            //    ({ data }) => console.log(data)
            //    // <div onClick={() => navigate(item._id)} className="action">
            //    //    <BiDuplicate />
            //    // </div>
            // }
            // headAction={<Button sizes='sm' onClick={() => handle(true, 'add')} fullradius icon={<IoAdd />} variant="primary">Нэмэх</Button>}
         />
         <Dialog open={selectData.isOpen} onCancel={(e) => setSelectData((prev) => ({ ...prev, isOpen: e }))}>
            <DeleteContent
               handle={() => mutate({ id: selectData?.id })}
               modal={(e) => setSelectData((prev) => ({ ...prev, isOpen: e }))}
               isLoading={updateLoad}
            />
         </Dialog>
      </StyledCategory>
   );
};

export default index;
const columnDef = [
   {
      header: '',
      accessorKey: 'image',
      size: 50,
      cell: ({ getValue }) => {
         return (
            <StyledImage>
               {' '}
               <img src={getValue() ? getValue() : ImageHolder} alt="img" />
            </StyledImage>
         );
      },
   },
   {
      header: 'Үйлчилгээ',
      accessorKey: 'name',
   },
   {
      header: 'Үнэ',
      accessorKey: 'price',
      cell: ({ getValue }) => {
         return <>{getValue().price} MNT </>;
      },
   },
];
const StyledImage = styled.div`
   display: grid;
   place-items: center;
   img {
      border-radius: ${(props) => props.theme.halfBorderRadius};
      width: 38px;
      height: 38px;
      overflow: hidden;
      object-fit: cover;
   }
`;
