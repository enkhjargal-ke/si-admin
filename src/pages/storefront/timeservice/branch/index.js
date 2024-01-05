import React from 'react';
import { useQuery } from '@tanstack/react-query';
import Header from 'components/layouts/Header';
import { useNavigate } from 'react-router-dom';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';

const Branches = ({ name }) => {
   const navigate = useNavigate();
   const { data = [], isLoading } = useQuery({
    //   queryKey: [`${qKey.collection}/search`],
      queryFn: () => {},
        //  request({
        //     mainUrl: window.urls.product,
        //     url: 'collection/search',
        //     method: 'post',
            // body: {
            //    parentId: '0',
            // },
        //  }),
   });

   return (
      <>
         <Header title={name} onClick={() => navigate('new')} btntext={name + ' нэмэх'} />
      </>
   );
};
export default Branches;
