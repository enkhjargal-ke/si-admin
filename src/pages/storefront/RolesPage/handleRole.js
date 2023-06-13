import styled from 'styled-components'
import React from 'react'
import { useForm } from "react-hook-form"
import Button from 'components/library/Button';
import messageAlert from "miscs/MessageAlert"
import Input, { TextAreaInputComponent } from 'components/library/Input';
import { InputStyle } from 'miscs/elements/Styles'
import { useParams } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import request from 'miscs/request';
import { queryClient } from "index"

const options = [];

for (let i = 10; i < 36; i++) {
  const value = i.toString(36) + i;
  options.push({
    label: `Эзэмшигч: ${value}`,
    value,
  });
}

const initial = { name: '', description: '', webKey: "", permission_ids: [] }

const HandleRole = () => {
  const { storeid } = useParams()
  const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ mainUrl: window.urls.auth, url: `role`, method: "post", body: body }) })
  const { register, handleSubmit, formState: { errors }, clearErrors, setValue, watch, setError } = useForm({
    defaultValues: initial
  })

  const userInfo = watch();

  const userHandle = async (data) => {
    console.log(data, "testttttt")
    let bodyData;
    bodyData = { ...userInfo, webKey: storeid }
    mutate(bodyData,
      {
        onSuccess: (data) => {
          messageAlert("Амжилттай хадгалагдлаа")
          // queryClient.setQueryData(['role', data.webKey], data)
        }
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
          <Button loading={isLoading} size="large" htmlType="submit" type="primary">Хадгалах</Button>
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