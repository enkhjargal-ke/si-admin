import styled from 'styled-components'
import React, { useEffect } from 'react'
import { useForm } from "react-hook-form"
import GroupRoles from './GroupRoles';
import Button from 'components/library/Button';
import SetErrorToInput from 'miscs/setErroToInput';
import messageAlert from "miscs/MessageAlert"
import { useMutation, useQuery } from '@tanstack/react-query';
import request from 'miscs/request';
import DropDown from 'components/DropDown';
import { queryClient } from "index"
import TextAreaInput from 'components/Inputs/TextAreaInput';
import TextInput from 'components/Inputs/TextInput';

const type = {
  add: {
    button_text: "Нэмэх",
    method: "post",
  },
  edit: {
    button_text: "Хадгалах",
    method: "put",
  },
  delete: {
    button_text: "Устгах",
    method: "delete",
  }
}

const initial = { name: '', description: '', webKey: "", permission_ids: [] }

const HandleRole = ({ handle, storeid, selected }) => {
  const { isLoading: Loading, data = [] } = useQuery({ queryKey: ['permission'], queryFn: () => request({ mainUrl:window.urls.auth, url: `permission`}) })
  const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ mainUrl: window.urls.auth, url: `permission`, body: body }) })
  
  const { register, handleSubmit, control, formState: { errors }, clearErrors, setValue, watch, setError, reset } = useForm({
    defaultValues: initial
  })

  useEffect(() => {
    reset(selected.data)
  }, [selected])



  const userInfo = watch();

  const userHandle = async (data) => {
    let bodyData = { ...data, webKey: storeid }
    mutate(bodyData,
      {
        onSuccess: (resdata) => {
          // messageAlert("Амжилттай хадгалагдлаа")
          // queryClient.setQueryData(['role', data.webKey], data)
          if (selected.type === 'add') {
            queryClient.setQueryData(['role'], old => [...old, resdata])
          } else if (selected.type === 'edit') {
            queryClient.setQueryData(['role'], old => [...old.filter(item => item.id !== resdata.id), resdata])
          } else if (selected.type === "delete") {
            queryClient.setQueryData(['role'], old => [...old.filter(item => item.id !== data.id)])
          }

          handle(false)
          messageAlert("Амжилттай хадгалагдлаа");
          reset(initial)
        },
        onError: (err) => SetErrorToInput(err, setError)
      })
  }

  const handleChange = (name, value) => {
    clearErrors(name)
    setValue(name, value)
  }

  return (
    <Container>
      <form onSubmit={handleSubmit(userHandle)}>
        <div className='rows'>
          <TextInput
            name="name"
            label="Хэрэглэгчийн эрхийн нэр"
            control={control}
            rules={{ required: true }}
            value={userInfo?.name}
            error={errors.name}
            onChange={el => handleChange(el.target.name, el.target.value)}
            placeholder="Хэрэглэгчийн эрхийн нэр"
          />
          <TextAreaInput
            name="description"
            label="Хэрэглэгчийн эрхийн тухай"
            control={control}
            rules={{ required: true }}
            value={userInfo?.description}
            error={errors.description}
            onChange={el => handleChange(el.target.name, el.target.value)}
            placeholder="Хэрэглэгчийн эрхийн тухай"
          />
        </div>
        {/* <DropDown childComp={GroupRoles} /> */}
        <GroupRoles data={data} />
        <div className='button_par'>
          <Button loading={isLoading} size="large" htmlType="submit" type="primary">{type[selected.type]?.button_text ?? `Хадгалах`}</Button>
        </div>
      </form>
    </Container>
  )
}

export default HandleRole


const Container = styled.div`
  padding-top:25px;
  .button_par{
    display:flex;
    justify-content:flex-end;
  }
`