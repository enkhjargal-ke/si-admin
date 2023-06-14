import styled from 'styled-components'
import React, { useEffect } from 'react'
import { useForm } from "react-hook-form"
import { useMutation, useQuery } from "@tanstack/react-query"
import { queryClient } from "index"
import request from "miscs/request"
import SetErrorToInput from 'miscs/setErroToInput';
import Button from 'components/library/Button';
import messageAlert from "miscs/MessageAlert"
import Input, { PasswordInput } from 'components/library/Input';
import Select, { OptionComponent } from "components/library/Select"
import { InputStyle } from 'miscs/elements/Styles'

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

// {
//   "phoneNumber": "99285233",
//   "email": "lkhagvadorj0510@gmail.com",
//   "lastName": "B",
//   "firstName": "Lkhagvadorj",
//   "password": "Test123$",
//   "roleIds": ["52ee65f3-6100-487a-b81e-5263d27fa36e"]
// }

// const options = [
//   value
// ];

// for (let i = 10; i < 36; i++) {
//   const value = i.toString(36) + i;
//   options.push({
//     label: `Эзэмшигч: ${value}`,
//     value,
//   });
// }

const initial = { firstName: '', lastName: '', email: '', phoneNumber: '', password: "", roleIds: [], }

const HandleUsers = ({ handle, storeid, selected }) => {
  const { isLoading:roleLoading, data = [] } = useQuery({ queryKey: ['role'], queryFn: () => request({ mainUrl:window.urls.auth, url: `role`, headerBody:{"web-id": storeid} }) })
  const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ mainUrl:window.urls.auth, url: `user`, method: type[selected.type]?.method, body: body }) })
  const { register, handleSubmit, setError, formState: { errors }, clearErrors, setValue, watch, reset } = useForm({
    defaultValues: initial
  })

  useEffect(() =>{
    reset({...selected.data, roleIds: selected.data?.roles?.map(el => el.id) })
  },[selected])

  const userInfo = watch();

  const submitHandle = async (data) => {
    if (userInfo.phoneNumber.length !== 8){
      setError("phoneNumber", { type: 'manual', message: "Утасны дугаар буруу байна" })
    }else if (userInfo.password.length < 4){
      setError("password", { type: 'manual', message: "4-аас дээш урттай байх ёстой" })
    }else{
      mutate(data,
        {
          onSuccess: (data) => {
              queryClient.setQueryData(['user'] , old => [ ...old, data.user ])
              handle(false)
              messageAlert("Амжилттай хадгалагдлаа");
              reset(initial)
          },
          onError: (err) => SetErrorToInput(err, setError)
        })
    }
    
  }

  const handleChange = (name, value) => {
    clearErrors(name)
    setValue(name, value)
  }

  return (
    <Container>
      <form onSubmit={handleSubmit(submitHandle)}>
        <div className='rows'>
          <InputStyle >
              <div className="label">Нэр</div>
              <Input
                {...register("firstName", { required: true })}
                value={userInfo?.firstName}
                status={errors.firstName ? `error` : ``}
                onChange={el => handleChange(el.target.name, el.target.value)}
                placeholder="Нэр..."
              />
            </InputStyle>
          <InputStyle >
            <div className="label">Овог</div>
            <Input
              {...register("lastName", { required: true })}
              value={userInfo?.lastName}
              status={errors.lastName ? `error` : ``}
              onChange={el => handleChange(el.target.name, el.target.value)}
              placeholder="Овог..."
            />
          </InputStyle>
        </div>

        <div className='rows'>
          <InputStyle >
            <div className="label">И-мэйл хаяг</div>
            <Input
              {...register("email", { required: true })}
              value={userInfo?.email}
              style={{ width: `100%` }}
              status={errors.email ? `error` : ``}
              onChange={el => handleChange(el.target.name, el.target.value)}
              placeholder="И-мэйл хаяг..."
              type="email"
            />
            <div className='err_message'>{errors.email?.message}</div>
          </InputStyle>
          <InputStyle >
            <div className="label">Утасны дугаар</div>
            <Input
              {...register("phoneNumber", { required: "Утасны дугаар аа оруулна уу"})}
              type="number"
              value={userInfo?.phoneNumber}
              status={errors.phoneNumber ? `error` : ``}
              onChange={el => handleChange(el.target.name, el.target.value)}
              placeholder="Утасны дугаар..."
            />
            <div className='err_message'>{errors.phoneNumber?.message}</div>
          </InputStyle>
        </div>
        <div className='rows'>
          <InputStyle>
            <div className="label">Хэрэглэгчийн эрх</div>
            <Select
              {...register("roleIds", { required: "Хэрэглэгчийн эрх сонгонуу" })}
              value={userInfo.roleIds}
              mode="multiple"
              loading={roleLoading}
              style={{ width: `100%` }}
              placeholder="Хэрэглэгчийн эрх"
              onChange={(value) => handleChange("roleIds", value)}
              maxTagCount="responsive"
              status={errors.roleIds ? `error` : ``}
            >
              {data.map((el,ind)=>{
                return(
                  <OptionComponent key={ind} name={el.name} value={el.id} >{el.name}</OptionComponent>
                )
              })}
            </Select>
            <div className='err_message'>{errors.roleIds?.message}</div>
          </InputStyle>
          <InputStyle>
            <div className="label">Нууц үг</div>
            <PasswordInput
              {...register("password", { required: true })}
              onChange={el => handleChange(el.target.name, el.target.value)}
              status={errors.password ? `error` : ``}
              placeholder="password"
            />
            <div className='err_message'>{errors.password?.message}</div>
          </InputStyle>
        </div>
        <div className='button_par'>
          <Button loading={isLoading} size="large" htmlType="submit" type="primary" >{type[selected.type]?.button_text??`Хадгалах`}</Button>
        </div>
      </form>
    </Container>
  )
}

export default HandleUsers


const Container = styled.div`
  padding:25px 0px;
  .rows{
    display:flex;
    gap:20px;
  }
  .button_par{
    display:flex;
    justify-content:flex-end;
    padding-top:20px;
  }
`