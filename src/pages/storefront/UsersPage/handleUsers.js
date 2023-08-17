import styled from 'styled-components'
import React, { useEffect } from 'react'
import { useForm } from "react-hook-form"
import { SendOutlined } from '@ant-design/icons';
import { useMutation } from "@tanstack/react-query"
import request, { afterSuccess } from "miscs/request"
import SetErrorToInput from 'miscs/setErroToInput';
import Button from 'components/library/Button';
import DeleteContent from 'components/DeleteContent';
import SelectComp, { Option } from "components/Inputs/SelectInput"
import { olyMnText, validEmail, validPhoneNum } from 'miscs/setErroToInput';
import PasswordInput from 'components/Inputs/InputPassword'
import InputComp from "components/Inputs/TextInput"

const type = {
  add: {
    button_text: "Шинээр нэмэх",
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

const initial = { firstName: '', lastName: '', email: '', phoneNumber: '', password: "", roleIds: [], }

const HandleUsers = ({ handle, selected, rolesData, handleInvite }) => {
  const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ mainUrl: window.urls.auth, url: `user${type[selected.type]?.method !== "post" ? `/${selected.data.id}` : ""}`, method: type[selected.type]?.method, body: body }) })
  const { handleSubmit, control, setError, formState: { errors }, watch, reset } = useForm({
    defaultValues: initial
  })

  useEffect(() => {
    if(selected.data?.id){
      reset({ ...selected.data, roleIds: selected.data?.roles?.map(el => el.id) })
    }else{
      reset(initial)
    }
  }, [selected.data?.id, selected.type])

  const userInfo = watch();
  
  const submitHandle = (data) => {
    mutate(data,
      {
        onSuccess: (resdata) => {
          afterSuccess({ id: 'user', resdata: resdata, type: selected.type, dataid: selected?.id })
          handle(false)
          reset(initial)
        },
        onError: (err) => SetErrorToInput(err, setError)
      })
  }

  const DeleteHandle = () =>{
    mutate({},{ onSuccess: () => {
      afterSuccess({ id: 'user', type: selected.type, dataid: selected?.id })
      handle(false)
      reset(initial)
    },})
  }

  if(selected.type === "delete") return <DeleteContent handle={DeleteHandle} isLoading={isLoading} />

  return (
    <Container>
      <form onSubmit={handleSubmit(submitHandle)}>
        <div className='rows'>
          <InputComp
            name="firstName"
            rules={{
                required: "Өөрийн нэр ээ оруулна уу",
                validate: (value, { lastName }) => (value === lastName ? 'Нэр болон овог адил байна' : null),
                ...olyMnText
            }}
            control={control}
            label="Нэр"
            value={userInfo?.firstName}
            error={errors.firstName}
            placeholder="Нэр..."
          />

          <InputComp
            name="lastName"
            rules={{
                required: "Өөрийн овог оо оруулна уу",
                validate: (value, { firstName }) => (value === firstName ? 'Нэр болон овог адил байна' : null),
                ...olyMnText
            }}
            control={control}
            label="Овог"
            value={userInfo?.lastName}
            error={errors.lastName}
            placeholder="Овог..."
          />
        </div>

        <div className='rows'>
          <InputComp
            name="email"
            rules={{ 
                required: "Е-мэйл хаяг аа оруулна уу",
                ...validEmail
            }}
            control={control}
            label="И-мэйл хаяг"
            value={userInfo?.email}
            error={errors.email}
            placeholder="И-мэйл хаяг..."
            type="email"
          />

          <InputComp
            name="phoneNumber"
            rules={{
                required: 'Утасны дугаараа оруулна уу',
                ...validPhoneNum
            }}
            control={control}
            label="Утасны дугаар"
            value={userInfo?.phoneNumber}
            error={errors.phoneNumber}
            placeholder="Утасны дугаар..."
          />
        </div>
        <div className='rows'>
          <SelectComp
            name="roleIds"
            rules={{ required: "Хэрэглэгчийн эрх сонгонуу" }}
            control={control}
            label="Хэрэглэгчийн эрх"
            value={userInfo.roleIds}
            mode="multiple"
            style={{ width: `100%` }}
            placeholder="Хэрэглэгчийн эрх"
            maxTagCount="responsive"
            error={errors.roleIds}
          >
            {rolesData.map((el, ind) => {
              return (
                <Option key={ind} name={el.name} value={el.id} >{el.name}</Option>
              )
            })}
          </SelectComp>
          {selected.type === "add"&&<PasswordInput
            name="password"
            rules={{
                required: true,
                pattern: { value: /^(?=.{6,}$).*/, message: '6 ба түүнээс дээш урттай байх ёстой' },
            }}
            control={control}
            // disabled={selected.type !== "add"}
            error={errors.password}
            label="Нууц үг"
            placeholder="Нууц үг..."
          />}
        </div>
        <div className='button_par'>
          {selected.type === "add" ? <Button onClick={() => (handle(false), handleInvite(true))} loading={isLoading} icon={<SendOutlined />} size="large" type="default" >Хэрэглэгч урих</Button> : <div></div>}
          <Button loading={isLoading} size="large" htmlType="submit" type="primary" >{type[selected.type]?.button_text ?? `Хадгалах`}</Button>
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
    justify-content:space-between;
    padding-top:20px;
  }
`