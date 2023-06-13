import styled from 'styled-components'
import React from 'react'
import { useForm } from "react-hook-form"
import axios from 'axios';
import Button from 'components/library/Button';
import messageAlert from "miscs/MessageAlert"
import Input, { PasswordInput } from 'components/library/Input';
import Select from "components/library/Select"
import { InputStyle } from 'miscs/elements/Styles'

// {
//   "phoneNumber": "99285233",
//   "email": "lkhagvadorj0510@gmail.com",
//   "lastName": "B",
//   "firstName": "Lkhagvadorj",
//   "password": "Test123$",
//   "roleIds": ["52ee65f3-6100-487a-b81e-5263d27fa36e"]
// }

const options = [];

for (let i = 10; i < 36; i++) {
  const value = i.toString(36) + i;
  options.push({
    label: `Эзэмшигч: ${value}`,
    value,
  });
}

const initial = { firstName: '', lastName: '', email: '', phoneNumber: '', password: "", roleIds: ['a10', 'c12', 'h17', 'j19', 'k20'] }

const HandleUsers = () => {
  
  const { register, handleSubmit, formState: { errors }, clearErrors, setValue, watch, setError } = useForm({
    defaultValues: initial
  })

  const userInfo = watch();

  const userHandle = async (data) => {
    if (userInfo.phoneNumber.length !== 8) {
      setError("phoneNumber", { type: 'manual', message: "Утасны дугаар буруу байна" })
    } else if (userInfo.password.length < 3) {
      setError("passwordrepeat", { type: 'manual', message: "3-аас дээш урттай байх ёстой" })
    } else {
      try {
        const res = await axios.post(window.urls.auth + 'user', data)
        if (res.data.success === true) {
          messageAlert(res.data.message)
          console.log(res, " ress ---->")

        } else {
          if (res.data.errors && (res.data.errors ?? []).length > 0) {
            res.data.errors.forEach(item => setError(item.field, { type: 'manual', message: item.message }))
          } else {
            messageAlert(res.data.message, 'error')
          }
        }
      } catch (err) {
        messageAlert(err.message, 'error')
      }
    }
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
              {...register("phoneNumber", { required: true })}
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
              {...register("roleIds", { required: "Төрлөө сонгоно уу" })}
              value={userInfo.roleIds}
              mode="multiple"
              style={{ width: `100%` }}
              options={options}
              placeholder="Хэрэглэгчийн эрх"
              onChange={(value) => handleChange("roleIds", value)}
              maxTagCount="responsive"
              status={errors.roleIds ? `error` : ``}
            />
          </InputStyle>
          <InputStyle>
            <div className="label">Нууц үг</div>
            <PasswordInput
              {...register("password", { required: true })}
              onChange={el => handleChange(el.target.name, el.target.value)}
              status={errors.password ? `error` : ``}
              placeholder="password"
            />
          </InputStyle>
        </div>
        <div className='button_par'>
          <Button size="large" htmlType="submit" type="primary" >Бүртгүүлэх</Button>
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