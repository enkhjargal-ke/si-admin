import React from 'react';
import styled from 'styled-components';
import moment from 'moment';
import 'moment/locale/mn';
import { useForm } from 'react-hook-form';
import { Button, TextInput } from 'components/custom';
import { TfiCheck } from 'react-icons/tfi';
import { GoArrowLeft } from 'react-icons/go';
const Edit = ({ selected, handle, setSelect }) => {
   const { handleSubmit, control } = useForm({ defaultValues: { total_slot: selected.data?.total_slot } });
   return (
      <StyledC
         onSubmit={(e) => {
            e.stopPropagation();
            handleSubmit((data) => handle(data))(e);
         }}
      >
         <div className="header">
            {moment(selected?.data?.date_with_time_zone).format('YYYY MMM Do, HH:mm')} --{' '}
            {moment(selected.data?.date_with_time_zone).add(selected.data?.interval_duration_minute, 'minutes').format('YYYY MMM Do, HH:mm')}
         </div>
         <div className="content">
            <TextInput
               control={control}
               name="total_slot"
               label="Нийт захиалгийн тоо"
               rules={{
                  required: 'Нийт захиалгийн тоо оруулна уу',
               }}
               placeholder="Нийт захиалгийн тоо"
               isNumeric
               type="number"
            />
         </div>
         <div className="footer">
            <Button icon={<GoArrowLeft />} onClick={() => setSelect({ isOpen: false })} variant="secondary">
               Болих
            </Button>
            <Button variant="primary" icon={<TfiCheck />} type="submit">
               Хадгалах
            </Button>
         </div>
      </StyledC>
   );
};

export default Edit;
const StyledC = styled.form`
   display: flex;
   flex-direction: column;
   gap: 20px;
   .footer {
      display: flex;
      gap: 10px;
      justify-content: flex-end;
   }
`;
