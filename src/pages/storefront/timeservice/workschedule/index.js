import { useQuery } from '@tanstack/react-query';
import { Button, Dialog } from 'components/custom';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { IoIosAdd } from 'react-icons/io';
import { styled } from 'styled-components';
import { initialAction } from 'utils/config/enums';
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
   console.log(serviceid, !(serviceid === 'new'));
   const schedule = watch();
   const [selectData, setSelectData] = useState(initialAction);
   const handle = (isOpen, type, data) => {
      setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} });
   };
   const { isFetching } = useQuery({
      enabled: !(serviceid === 'new'),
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
      onError: (e) => {
         console.log(e);
         // navigate(`/webspaces/${storeid}/timeservice/staff`);
      },
   });
   return (
      <StyledContainer>
         <div className="footer">
            <Button onClick={() => setSelectData({ isOpen: true, type: 'add' })} sizes="md" icon={<IoIosAdd />} variant="secondary">
               Нэмэх
            </Button>
         </div>
         <Dialog
            width={600}
            title={'Schedule'}
            open={selectData.isOpen}
            onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}
         >
            

         </Dialog>
      </StyledContainer>
   );
};

export default index;
const StyledContainer = styled.div`
   display: flex;
   justify-content: flex-end;
`;
const customData = [
   {
      week_day: 1,
      start: '08:00',
      end: '13:00',
      type: 'work',
      service_id: 'string',
   },
   {
      week_day: 1,
      start: '13:00',
      end: '14:00',
      type: 'break',
      service_id: 'string',
   },
   {
      week_day: 1,
      start: '14:00',
      end: '18:00',
      type: 'work',
      service_id: 'string',
   },
   {
      week_day: 6,
      start: '08:00',
      end: '17:00',
      type: 'work',
      service_id: 'string',
   },
];
