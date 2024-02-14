import { useQuery } from '@tanstack/react-query';
import { SelectInput, TextInput } from 'components/custom';
import DeleteContent from 'components/DeleteContent';
import React, { useEffect } from 'react';
import { useController, useForm } from 'react-hook-form';
import styled from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';
import ChooseData from './ChooseData';
import FooterActions from './FooterActions';

const initial = {
   name: '',
   level: 1,
   branch: '',
   room: '',
   parent_key: '',
   // key : ''
};
const SelectServiceOptions = ({ setModalOpen, selected, append, insert, update, remove }) => {
   const { handleSubmit, control, reset, watch } = useForm({ defaultValues: initial });
   useEffect(() => {
      if (selected?.type === 'addOption') return reset(initial);
      else if (selected?.data) return reset(selected?.data);
      reset(initial);
   }, []);
   const deleteAction = () => {
      remove(selected.index);
      setModalOpen(false);
   };
   if (selected.type === 'delete') {
      return <DeleteContent modal={(e) => setModalOpen(e)} handle={() => deleteAction()} />;
   }

   const option = watch();
   const { data: branches, isLoadingBranch } = useQuery({
      queryKey: [`${qKey.branch}/list`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'branch/list',
            method: 'post',
            body: {
               page: 1,
               pageSize: 10,
            },
         }),
   });
   const submit = (data) => {
      if (selected.type === 'add') {
         console.log(data)
         append(data);
      } else if (selected.type === 'edit') {
         update(selected.index, data);
      } else if (selected.type === 'addOption') {
         insert(selected.index + 1, { ...data, level: selected.data.level + 1, parent_key: selected.data.key });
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
            isLoading={isLoadingBranch}
            name="branch"
            rules={{ required: 'Салбар сонгоно уу' }}
            control={control}
            label="Салбар"
            //  isMulti
            placeholder="Салбар"
            options={branches?.map((el) => ({ id: el._id, ...el._source }))}
            selectValue="id"
            selectLabel="name"
         />
         <SelectRoom key={option.branch} name="room" control={control} branch={option.branch} />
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

const SelectRoom = ({ control, name, branch }) => {
   const { field } = useController({ control: control, name: 'room' });
   const { data: rooms = [], isLoading: isLoadingRooms } = useQuery({
      enabled: branch ? true : false,
      queryKey: [`${qKey.room}/search`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'room/search',
            method: 'post',
            body: {
               page: 1,
               pageSize: 10,
               branch: branch,
            },
         }),
   });
   useEffect(() => {
      if (!branch || branch === '') {
         field.onChange('');
      }
   }, [branch]);
   return (
      <SelectInput
         isLoading={isLoadingRooms}
         name={name}
         rules={{ required: 'Өрөө сонгоно уу' }}
         control={control}
         label="Өрөө"
         //  isMulti
         placeholder="Өрөө"
         options={rooms?.filter((item) => item._source.branch === branch).map((el) => ({ id: el._id, ...el._source }))}
         selectValue="id"
         selectLabel="name"
      />
   );
};
