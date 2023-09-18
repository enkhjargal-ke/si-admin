import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { coretypes } from 'miscs/enums';
import { StyledCard, TopBorder } from '../components/Styles';
import request from 'miscs/request';
import { useQuery } from '@tanstack/react-query';

const Detail = ({ selected, formData }) => {
   //    console.log(selected?.fdata?._id);

   const {
      isLoading,
   } = useQuery({
      enabled: !!formData,
      // queryKey: ['formdata', typeid],
      queryFn: () =>
         request({
            mainUrl: window.urls.elasticsearch,
            url: `/formdata/${selected?.fdata?._id}`,
            method: 'get',
            restype: 'elastic',
         }),
      // enabled: !isNew,
      onSuccess: (result) => {
         console.log(result, "result ----------123")
      },
      
   });

   console.log(selected);
   console.log(formData);

   return (
      <div>
         <StyledCard>
            <TopBorder />
         </StyledCard>
         {formData?._source?.fields?.map((item, index) => {
            return <StyledCard key={index}>{item.label}</StyledCard>;
         })}
      </div>
   );
};

export default Detail;
