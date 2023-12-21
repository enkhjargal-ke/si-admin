import React, { useState } from 'react';
import request from 'utils/request';
import { useQuery } from '@tanstack/react-query';
import { qKey } from 'utils/config/queryKeys';
import styled from 'styled-components';
import Label from '../component/Label';
import { initialAction } from 'utils/config/enums';
import { Checkbox, Dialog, Skeleton } from 'components/custom';
import AddTextButton from 'pages/storefront/products/component/AddTextButton';
import Action from 'pages/storefront/products/brand/Action';


const Brands = ({ setValue, product }) => {
   const [select, setSelect] = useState(initialAction);
   const { data = [], isLoading } = useQuery({
      queryKey: [qKey.brand],
      queryFn: () => request({ url: `brand`, mainUrl: window.urls.product }),
   });

   return (
      <StyledBrand>
         <Label title="Брэндүүд" required/>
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
         <AddTextButton onClick={() => setSelect({ isOpen: true, type: 'add' })} text="Брэнд нэмэх" />

         <Dialog
            width={550}
            title="Брэнд нэмэх"
            drawer
            open={select.isOpen}
            onCancel={() => setSelect((prev) => ({ ...prev, isOpen: false }))}
         >
            <Action handle={(e) => setSelect({ isOpen: e, type: 'add' })} selected={select} />
         </Dialog>
      </StyledBrand>
   );
};

export default Brands;

const StyledBrand = styled.div`
   padding:25px;
   border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
   padding-bottom: 15px;
   .brand_list {
      max-height: 156px;
      overflow-y: auto;
      .brand_item {
         display: flex;
         align-items: center;
         gap: 10px;
         margin: 10px 0px;
      }
   }
`;
