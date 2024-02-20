import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';
import styled from 'styled-components';
import { Checkbox, Table, Dialog } from 'components/custom';
// import DeleteContent from 'components/DeleteContent';
import { useController } from 'react-hook-form';
import { initialAction } from 'utils/config/enums';
import AddTextButton from './AddTextButton';
import { holder } from '..';

const SelectProduct = ({ control, padding }) => {
   const [selectData, setSelectData] = useState(initialAction);
   const { field } = useController({ control: control, name: 'productIds', defaultValue: [] });
   const { data: products, isLoading: productLoad } = useQuery({
      queryKey: [`${qKey.product}/search`],
      queryFn: () => request({ url: `product/search`, mainUrl: window.urls.product }),
   });
   
   return (
      <StyledSelect padding={padding}>
         <div className="table_head">
            <span className="text">Бүтээгдэхүүнүүд</span>
            <AddTextButton onClick={() => setSelectData({ isOpen: true })} text="Бүтээгдэхүүн нэмэх, хасах" />
         </div>
         <Table
            loading={productLoad}
            columns={columnDef}
            data={
               products?.hits.hits
                  ?.filter((item) => field.value.includes(item._id))
                  ?.map((item) => ({ id: item?._id, ...item?._source })) ?? []
            }
            hidePagination
            hideHead
            hideTh
         />

         <Dialog
            depth={1}
            width={550}
            drawer
            title="Бүтээгдэхүүнүүд"
            open={selectData.isOpen}
            onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}
         >
            <ProductList
               field={field}
               data={products?.hits.hits?.map((item) => ({ id: item?._id, ...item?._source })) ?? []}
               selected={selectData}
            />
         </Dialog>
      </StyledSelect>
   );
};

export default SelectProduct;

const StyledSelect = styled.div`
   padding:${props=>props.padding??`0px`};
   .table_head {
      padding-bottom: 12px;
      font-size: ${(props) => props.theme.fs2};
      color: ${(props) => props.theme.lightTextColor};
      font-weight: ${(props) => props.theme.fontSemiBold};
      display: flex;
      align-items: center;
      justify-content: space-between;
   }
`;

const columnDef = [
   {
      header: '',
      accessorKey: 'index',
      size: 20,
      cell: ({ row }) => {
         return <StyledIndex>{row.index + 1}.</StyledIndex>;
      },
   },
   {
      header: '',
      accessorKey: 'image',
      size: 50,
      cell: ({ getValue }) => {
         return (
            <StyledImage>
               {' '}
               <img src={getValue() ? getValue() : holder} alt="img" />
            </StyledImage>
         );
      },
   },
   {
      header: '',
      accessorKey: 'name',
      size: 300,
   },
];

const StyledIndex = styled.div`
   font-weight:${(props) => props.theme.fontSemiBold};
   color:${(props) => props.theme.lightTextColor};
`

const StyledImage = styled.div`
   display: grid;
   place-items: center;
   img {
      border-radius: ${(props) => props.theme.halfBorderRadius};
      width: 28px;
      height: 28px;
      overflow: hidden;
      object-fit: cover;
   }
`;

const ProductList = ({ data, field }) => {
   console.log(data,field)
   return (
      <StyledList>
         <div className="header_search"></div>
         <div className="list_parent">
            {data?.map((item, index) => {
               return (
                  <div
                     key={index}
                     onClick={() =>
                        field.value?.includes(item.id)
                           ? field.onChange(field.value?.filter((element) => element !== item.id))
                           : field.onChange([...(field.value ?? []), item.id])
                     }
                     className="items"
                  >
                     <Checkbox checked={field.value?.includes(item.id)} />
                     <img src={item?.image ?? holder} alt="img" />
                     <span className="name">{item?.name}</span>
                  </div>
               );
            })}
         </div>
      </StyledList>
   );
};

const StyledList = styled.div`
   padding: 25px 0px;
   .list_parent {
      .items {
         padding: 14px 30px;
         display: grid;
         align-items: center;
         grid-template-columns: 40px 40px 1fr;
         gap: 18px;
         font-size: ${(props) => props.theme.fs2};
         border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
         cursor: pointer;
         &:last-child {
            border-bottom: none;
         }
         img {
            width: 100%;
            aspect-ratio: 1/1;
            object-fit: cover;
            border-radius: 50%;
         }
         &:hover {
            background-color: ${(props) => props.theme.bgHover};
         }
      }
   }
`;
