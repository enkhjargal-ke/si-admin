import React from 'react';
import request from 'utils/request';
import { useQuery } from '@tanstack/react-query';
import { qKey } from 'utils/config/queryKeys';
import styled from 'styled-components';
import { Checkbox } from 'components/custom';

const Brands = ({ setValue, product }) => {
   const { data = [] } = useQuery({
      queryKey: [qKey.brand],
      queryFn: () => request({ url: `brand`, mainUrl: window.urls.product }),
   });

   return (
      <StyledBrand>
         <div className="label">
            Брэндүүд <span className="red">*</span>
         </div>
         <div className="brand_list">
            {data
               ?.map((item) => ({ ...item?._source, id: item?._id }))
               ?.map((item, index) => {
                  return (
                     <div key={index} className="brand_item">
                        <Checkbox checked={item?.id === product?.brandId} onChange={value=>setValue('brandId', !value ? '' : item?.id)} size="sm" label={item?.name} />
                     </div>
                  );
               })}
         </div>
      </StyledBrand>
   );
};

export default Brands;

const StyledBrand = styled.div`
   .brand_list {
      max-height:156px;
      overflow-y:auto;
      .brand_item {
         display: flex;
         align-items: center;
         gap: 10px;
         margin: 10px 0px;
      }
   }
   .label {
      margin-bottom: 14px;
      font-weight: ${(props) => props.theme.fontSemiBold};
      font-size: ${(props) => props.theme.fs2};
      .red {
         color: ${(props) => props.theme.dangerColor};
      }
   }
`;
