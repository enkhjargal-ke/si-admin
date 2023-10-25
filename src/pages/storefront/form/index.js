import React from 'react';
import { useQuery } from '@tanstack/react-query';
import Header from 'components/layouts/Header';
import Landing from "pages/storefront/content/components/Landing"
import { useNavigate } from 'react-router-dom';
import request from 'utils/request';
import { StyledContent } from '../content';

// import request from 'utils/request';

const render = {
   title:'Форм',
   navUrl:'formtype',
   type:'form'
}

const DynamicForms = ({ name }) => {
   const navigate = useNavigate();
   const {  data: resdata, isLoading } = useQuery({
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

   const setSelected = () =>{
      // console.log("hehe")
      return null
   }

   return (
      <StyledContent>
         <Header onClick={() => navigate('formtype/new')} title={name} />
         <Landing render={render} resdata={resdata} isLoading={isLoading} setSelected={setSelected} />
      </StyledContent>
   );
};

export default DynamicForms;
