import React, { useState } from 'react';
import request from 'utils/request';
import { useQuery } from '@tanstack/react-query';
import { qKey } from 'utils/config/queryKeys';
import styled, { keyframes } from 'styled-components';
import Label from '../component/Label';
import { initialAction } from 'utils/config/enums';
import { Checkbox, Dialog, Skeleton } from 'components/custom';
import AddTextButton from 'pages/storefront/products/component/AddTextButton';
import Action from 'pages/storefront/products/brand/Action';

const Brands = ({ setValue, product }) => {
   const [select, setSelect] = useState(initialAction);
   const { data = [], isLoading, refetch } = useQuery({
      queryKey: [qKey.brand],
      queryFn: () => request({ url: `brand`, mainUrl: window.urls.product, searchParams: { size: 50, page: 1 } }),
   });

   return (
      <StyledBrand>
         <Label title="Брэндүүд" action={<AddTextButton size="sm" padding="3px 10px" onClick={() => setSelect({ isOpen: true, type: 'add' })} text="Брэнд нэмэх" />} />
         <div className="brand_list">
            {isLoading ? (
               <Skeleton range={3} styles="margin-bottom:10px;" />
            ) : (
               data
                  ?.map((item) => ({ ...item?._source, id: item?._id }))
                  ?.map((item, index) => {
                     return (
                        <div key={index} className="brand_item">
                           <Checkbox
                              checked={item?.id === product?.brandId}
                              onChange={(value) => setValue('brandId', !value ? '' : item?.id)}
                              size="sm"
                              label={item?.name}
                           />
                        </div>
                     );
                  })
            )}
         </div>

         <Dialog
            width={550}
            title="Брэнд нэмэх"
            drawer
            open={select.isOpen}
            onCancel={() => setSelect((prev) => ({ ...prev, isOpen: false }))}
         >
            <Action handle={() => setSelect(initialAction)} selected={select} refetch={refetch} />
         </Dialog>
      </StyledBrand>
   );
};

export default Brands;
// animation: linear ${contentShow};

const contentShow = keyframes`
    0% { opacity: 0; transform: translateX(10px); }
    100% { opacity: 1; transform: translateX(0%); }
`;

const StyledBrand = styled.div`
   padding: 25px;
   border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
   // padding-bottom: 15px;
   .brand_list {
      width:100%;
      overflow-x:hidden;
      max-height: 180px;
      overflow-y: auto;
      padding-bottom:40px;
      .brand_item {
         display: flex;
         align-items: center;
         gap: 10px;
         margin: 10px 0px;
         animation: linear ${contentShow};
         animation-timeline:view();
         animation-range:entry cover 40%;
      }
   }
`;
