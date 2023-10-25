import styled from 'styled-components'
import TextInput from 'components/Inputs/TextInput'
import { useForm } from "react-hook-form"
import Button from 'components/library/Button';
import { useMutation } from '@tanstack/react-query';
// import SwitchInput from 'components/Inputs/SwitchInput';
import request, { useReFetch } from 'utils/request';
import React, { useEffect } from 'react'

const initial = { label: "", required: false }

const type = {
   add: {
      button_text: 'Нэмэх',
      method: 'post',
      url: 'createCtField',
   },
   edit: {
      button_text: 'Хадгалах',
      method: 'put',
      url: 'updateCtField',
   },
   delete: {
      button_text: 'Устгах',
      method: 'delete',
      url: 'deleteCtField',
   },
};

const HandleCollection = ({ setModalOpen, dataSource, setDataSource, selected }) => {
   const { handleSubmit, control, setError,  reset } = useForm({ defaultValues: initial })
   // setValue, watch,
   const { isLoading, mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/collection/ct/${body.url}`,
            method: body.method,
            body: body.data,
         }),
   });

   useEffect(() => {
      if (selected?.data?.label) return reset(selected?.data)
      reset(initial)
   }, [selected?.data?.label])

   // const state = watch()

   const selectName = (data) => {
      const filtered = dataSource.fields?.filter((item) => item.label !== selected?.data?.label);
      const detect = filtered?.find((item) => item.label === data.label);
      if (detect) {
         return { field: 'label', error: { type: 'manual', message: 'Нэр давхцаж байна' } };
      }

      if (dataSource._id) {
         let bodyData = {
            _id: dataSource._id,
            field: { order: dataSource.fields.length + 1, required: data.required, ...selected.data, ...data },
         };
         if (selected.type === 'delete') {
            bodyData = { _id: dataSource._id, key: selected.data.key }
         }
         mutate({
            method: type[selected.type].method,
            url: type[selected.type].url,
            data: bodyData,
         }, {
            onSuccess: () => {
               useReFetch('collectiontype', dataSource._id)
               setModalOpen(false)
            },
            // onSettled: () =>  setModalOpen(false)
         }
         );
      } else {
         if (selected?.data?.label) {
            setDataSource((prev) => ({
               ...prev,
               fields: [...prev.fields.filter((item) => item.label !== selected?.data?.label), { ...selected.data, ...data }],
            }));
         } else {
            setDataSource((prev) => ({
               ...prev,
               fields: [...prev.fields, { ...selected.data, order: prev.fields.length + 1, ...data }],
            }));
         }
         setModalOpen(false);
      }
   };

   const subhandle = (data) => {
      const final = selectName(data, selected?.data?.label)
      if (final) {
         setError(final.field, { ...final.error })
      }
   }

   return (
      <Container>
         <form onSubmit={handleSubmit(subhandle)}>
            <TextInput
               name="label"
               label="Талбарын нэр"
               control={control}
               rules={{
                  required: "Талбарын нэр",
                  pattern: { value: /^(?=.{3,20}$).*/, message: 'Үсэгний урт 3-20ийн хооронд байх' },
               }}
               disabled={selected.type === "delete"}
               placeholder="Талбарын нэр"
            />

            {/* <div className='required'>
               <label htmlFor="req one_line">Зайлшгүй бөглөх талбар</label>
               <SwitchInput id="req" value={state.required} register={{ name: "required" }} onChange={setValue} />
            </div> */}

            <div className='button_par'>
               <Button danger={selected.type === "delete"} loading={isLoading} htmlType="submit" type="primary">{selected.type === "delete" ? `Устгах` : `Хадгалах`}</Button>
            </div>
         </form>
      </Container>
   )
}

export default HandleCollection

const Container = styled.div`
    padding-top:20px;
    .required{
      display:flex;
      align-item:center;
      font-weight: ${props=>props.theme.fontSemiBold};
      gap:14px;
      text-overflow: ellipsis;
      white-space: nowrap;
      label{
         color:${props => props.theme.lightTextColor};
      }
    }
    .button_par{
      display:flex;
      justify-content:flex-end;
    }
`