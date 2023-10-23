import React from 'react';
import { useQuery } from '@tanstack/react-query';
import Header from 'components/layouts/Header';
import { useNavigate } from 'react-router-dom';
import request from 'utils/request';

const DynamicForms = ({ name }) => {
   const navigate = useNavigate();
   const {  data: resdata } = useQuery({
      queryKey: ['formtype'],
      // enabled: !!'formtype',
      queryFn: () =>
         request({
            mainUrl: window.urls.mainservice,
            url: '/form',
            method: 'post',
            body: { pagination: { size: 50, number: 0 } },
         }),
   });

   return (
      <div>
         <Header onClick={() => navigate('formtype/new')} title={name} />
      </div>
   );
};

export default DynamicForms;
