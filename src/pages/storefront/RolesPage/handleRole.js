import styled from 'styled-components'
import React, { useEffect } from 'react'
import { useForm } from "react-hook-form"
import GroupRoles from './GroupRoles';
import Button from 'components/library/Button';
import DeleteContent from 'components/DeleteContent';
import SetErrorToInput from 'miscs/setErroToInput';
import { useMutation, useQuery } from '@tanstack/react-query';
import request, { afterSuccess } from 'miscs/request';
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
  const { data = [] } = useQuery({ queryKey: ['permission'], queryFn: () => request({ mainUrl:window.urls.auth, url: `permission`}) })
  const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ mainUrl: window.urls.auth, method:type[selected.type].method, url: `role/${selected.data.id??``}`, body: body }) })
  
  const { handleSubmit, control, formState: { errors }, clearErrors, setValue, watch, setError, reset } = useForm({
    defaultValues: initial
  })

  useEffect(() => {
    if(selected.data.id){
      reset({ ...selected.data, permission_ids: selected.data.permissions?.map(item=>item.id) })
    }
  }, [selected])

  const userInfo = watch();

  const userHandle = async (data) => {
    let bodyData = { ...data, webKey: storeid }
    console.log(bodyData, "body")

    mutate(bodyData,
      {
        onSuccess: (resdata) => {
          afterSuccess({ id: 'role', resdata:resdata, type:selected.type, dataid:selected.data.id  })
          handle(false)
          reset(initial)
        },
        onError: (err) => SetErrorToInput(err, setError)
      })
  }

  const handleChange = (name, value) => {
    clearErrors(name)
    setValue(name, value)
  }

  if(selected.type === "delete"){
    return <DeleteContent modal={handle} handle={userHandle} />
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
        {/* selected={userInfo.permission_ids} */}
        <GroupRoles control={control} data={data} selected={userInfo.permission_ids} handleChange={handleChange} />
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