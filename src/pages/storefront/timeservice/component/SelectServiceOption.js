import { SelectInput, TextInput } from 'components/custom';
import DeleteContent from 'components/DeleteContent';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import styled from 'styled-components';
// import { qKey } from 'utils/config/queryKeys';
// import request from 'utils/request';
// import ChooseData from './ChooseData';
import FooterActions from './FooterActions';
import { v4 as uuidv4 } from 'uuid';
const initial = {
   name: '',
   level: 1,
   branch: '',
   room: '',
   parent_key: '',
};
const SelectServiceOptions = ({ setModalOpen, selected, append, insert, update, remove, branches, rooms }) => {
   const { handleSubmit, control, reset, watch, setValue } = useForm({ defaultValues: selected?.data ?? initial });
   useEffect(() => {
      if (selected?.type === 'addOption')
         return reset({ ...selected?.data, level: selected?.data?.level + 1, name: '', parent_key: selected.data.key, key: uuidv4() });
      // else if (selected?.data) return reset(selected?.data);
      // reset(initial);
   }, []);
   const deleteAction = () => {
      remove(selected.index);
      setModalOpen(false);
   };
   if (selected.type === 'delete') {
      return <DeleteContent modal={(e) => setModalOpen(e)} handle={() => deleteAction()} />;
   }
   const option = watch();

   useEffect(() => {
      if (option.branch !== selected?.data?.branch) {
         setValue('room', '');
      }
   }, [option.branch]);

   const submit = (data) => {
      if (selected.type === 'add') {
         append({ ...data, key: uuidv4() });
      } else if (selected.type === 'edit') {
         update(selected.index, data);
      } else if (selected.type === 'addOption') {
         insert(selected.index + 1, data);
      }
      setModalOpen(false);
   };
   return (
      <StyledContent
         onSubmit={(e) => {
            e.stopPropagation();
            handleSubmit((data) => submit(data))(e);
         }}
      >
         <TextInput name="name" label="Нэр" control={control} rules={{ required: 'Нэр оруулна уу' }} placeholder="Нэр..." />
         <SelectInput
            // isLoading={isLoadingBranch}
            name="branch"
            rules={{ required: 'Салбар сонгоно уу' }}
            control={control}
            label="Салбар"
            //  isMulti
            placeholder="Салбар"
            options={branches}
            selectValue="id"
            selectLabel="name"
            isDisabled={option.level !== 1}
         />
         <SelectInput
            name={'room'}
            control={control}
            label="Өрөө"
            placeholder="Өрөө"
            rules={{ required: 'Өрөө сонгоно уу' }}
            options={rooms?.filter((item) => item.branch === option.branch)}
            selectValue="id"
            selectLabel="name"
            isDisabled={option.level !== 1}
         />
         <FooterActions
            cancel={() => {
               setModalOpen(false);
            }}
         />
      </StyledContent>
   );
};
export default SelectServiceOptions;
const StyledContent = styled.form``;
