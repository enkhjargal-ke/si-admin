import React from 'react';
import { StyledCard, StyledCategory } from 'pages/storefront/products/category';
import Header from 'components/layouts/Header';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import request from 'utils/request';
import { qKey } from 'utils/config/queryKeys';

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
      </StyledCategory>
   );
};

export default index;
