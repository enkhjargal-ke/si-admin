import { TextInput } from 'components/custom';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import styled from 'styled-components';
const initial = {
   name: 'Service Option Combination 1',
   level: 1,
   branch: 'branch1',
   room: 'room1',
   key: 'string',
   parent_key: 'string',
};
const SelectServiceOptions = ({ setModalOpen, selected, append, update, remove }) => {
   const { handleSubmit, control, setError, reset } = useForm({ defaultValues: initial });
   useEffect(() => {
      if (selected?.data) return reset(selected?.data);
      reset(initial);
   }, []);

   return (
      <StyledContent>
         <TextInput name="name" label="Нэр" control={control} rules={{ required: 'Нэр оруулна уу' }} placeholder="Нэр..." />
      </StyledContent>
   );
};
export default SelectServiceOptions;
const StyledContent = styled.form``;
