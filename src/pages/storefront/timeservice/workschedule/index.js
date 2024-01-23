import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { useForm } from 'react-hook-form';
import { styled } from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';

const initial = [
   {
      week_day: 1,
      start: '',
      end: '',
      type: 'work',
      //   service_id: 'string',
   },
];
const index = ({ serviceid }) => {
   const { handleSubmit, control, reset, watch } = useForm({ defaultValues: [] });
   console.log(!serviceid === 'new');
   const { isFetching } = useQuery({
      enabled: !serviceid === 'new',
      queryKey: [qKey.schedule, serviceid],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `schedule/${serviceid}`,
         }),
      onSuccess: (resdata) => {
         console.log(resdata);
         //  reset({ ...resdata?._source, id: resdata?._id });
      },
      //   onError: () => navigate(`/webspaces/${storeid}/timeservice/staff`),
   });
   return <StyledContainer></StyledContainer>;
};

export default index;
const StyledContainer = styled.div``;
