import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from 'components/layouts/Header';
import { useQuery } from '@tanstack/react-query';
import request from 'utils/request';

const Content = ({ name }) => {
   const navigate = useNavigate();

   const { data: resdata } = useQuery({
      queryKey: ['collectiontype'],
      // enabled: !!'collectiontype',
      queryFn: () =>
         request({
            mainUrl: window.urls.mainservice,
            url: '/collection/ct/listCt',
            method: 'post',
            body: { pagination: { size: 50, number: 0 } },
         }),
   });

   console.log(resdata, "resdata collection")

   return (
      <div>
         <Header onClick={() => navigate('collectiontype/new')} title={name} />
      </div>
   );
};

export default Content;