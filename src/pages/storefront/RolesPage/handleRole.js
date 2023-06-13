import styled from 'styled-components'
import React from 'react'
import { useForm } from "react-hook-form"
import axios from 'axios';
import Button from 'components/library/Button';
import messageAlert from "miscs/MessageAlert"
import Input, { TextAreaInputComponent } from 'components/library/Input';
import Select from "components/library/Select"
import { InputStyle } from 'miscs/elements/Styles'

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
            <TextAreaInputComponent
              {...register("lastName", { required: true })}
              value={userInfo?.lastName}
              status={errors.lastName ? `error` : ``}
              onChange={el => handleChange(el.target.name, el.target.value)}
              placeholder="Овог..."
            />
          </InputStyle>
        </div>
        <div className='button_par'>
          <Button size="large" htmlType="submit" type="primary" >Хадгалах</Button>
        </div>
      </form>
    </Container>
  )
}

export default HandleRole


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