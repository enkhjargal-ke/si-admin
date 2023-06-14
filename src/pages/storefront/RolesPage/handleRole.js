import styled from 'styled-components'
import React, { useEffect } from 'react'
import { useForm } from "react-hook-form"
import Button from 'components/library/Button';
import SetErrorToInput from 'miscs/setErroToInput';
import messageAlert from "miscs/MessageAlert"
import Input, { TextAreaInputComponent } from 'components/library/Input';
import { InputStyle } from 'miscs/elements/Styles'
import { useMutation } from '@tanstack/react-query';
import request from 'miscs/request';
import { queryClient } from "index"

const type = {
  add: {
    button_text: "Нэмэх",
    method:"post",
  },
  edit: {
    button_text: "Хадгалах",
    method:"put",
  },
  delete:{
    button_text: "Устгах",
    method:"delete",
  }
}

const initial = { name: '', description: '', webKey: "", permission_ids: [] }

const HandleRole = ({ handle, storeid, selected }) => {
  const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ mainUrl: window.urls.auth, url: `role/${selected.data.id??``}`, method: type[selected.type]?.method, body: body }) })
  const { register, handleSubmit, formState: { errors }, clearErrors, setValue, watch, setError, reset } = useForm({
    defaultValues: initial
  })

  useEffect(() =>{
    reset(selected.data)
  },[selected])


  const userInfo = watch();

  const userHandle = async (data) => {
    let bodyData = { ...data, webKey: storeid }
    mutate(bodyData,
      {
        onSuccess: (resdata) => {
          // messageAlert("Амжилттай хадгалагдлаа")
          // queryClient.setQueryData(['role', data.webKey], data)
          if(selected.type === 'add'){
            queryClient.setQueryData(['role'] , old => [ ...old, resdata ])
          }else if(selected.type === 'edit'){
            queryClient.setQueryData(['role'] , old => [ ...old.filter(item => item.id !== resdata.id),  resdata ])
          }else if(selected.type === "delete"){
            queryClient.setQueryData(['role'] , old => [ ...old.filter(item => item.id !== data.id)])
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
          <InputStyle >
            <div className="label">Эрхийн нэр</div>
            <Input
              {...register("name", { required: true })}
              value={userInfo?.name}
              status={errors.name ? `error` : ``}
              onChange={el => handleChange(el.target.name, el.target.value)}
              placeholder="Хэрэглэгчийн эрхийн нэр"
            />
          </InputStyle>
          <InputStyle >
            <div className="label">Эрхийн тухай</div>
            <TextAreaInputComponent
              {...register("description", { required: true })}
              value={userInfo?.description}
              status={errors.description ? `error` : ``}
              onChange={el => handleChange(el.target.name, el.target.value)}
              placeholder="Хэрэглэгчийн эрхийн тухай"
            />
          </InputStyle>
        </div>
        <div className='button_par'>
          <Button loading={isLoading} size="large" htmlType="submit" type="primary">{type[selected.type]?.button_text??`Хадгалах`}</Button>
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