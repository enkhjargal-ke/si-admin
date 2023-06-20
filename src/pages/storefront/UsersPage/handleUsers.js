import styled from 'styled-components'
import React, { useEffect } from 'react'
import { useForm } from "react-hook-form"
import { useMutation, useQuery } from "@tanstack/react-query"
import request, { afterSuccess } from "miscs/request"
import SetErrorToInput from 'miscs/setErroToInput';
import Button from 'components/library/Button';
import { Select } from "antd"
import InputComp, { PasswordInput } from "components/Inputs/TextInput"
import SelectComp from "components/Inputs/SelectInput"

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

const initial = { firstName: '', lastName: '', email: '', phoneNumber: '', password: "", roleIds: [], }

const HandleUsers = ({ handle, storeid, selected }) => {
  const { isLoading: roleLoading, data = [] } = useQuery({ queryKey: ['role'], queryFn: () => request({ mainUrl: window.urls.auth, url: `role`, headerBody: { "web-id": storeid } }) })
  const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ mainUrl: window.urls.auth, url: `user${type[selected.type]?.method!=="post" ? `/${selected.data.id}`:""}`, method: type[selected.type]?.method, body: body }) })
  const { handleSubmit, control, setError, formState: { errors }, clearErrors, setValue, watch, reset } = useForm({
    defaultValues: initial
  })

  useEffect(() => {
    reset({ ...selected.data, roleIds: selected.data?.roles?.map(el => el.id) })
  }, [selected])

  const userInfo = watch();

  const submitHandle = async (data) => {
    if (userInfo.phoneNumber.length !== 8) {
      setError("phoneNumber", { type: 'manual', message: "Утасны дугаар буруу байна" })
    } else if (userInfo.password.length < 4) {
      setError("password", { type: 'manual', message: "4-аас дээш урттай байх ёстой" })
    } else {
      mutate(data,
        {
          onSuccess: (resdata) => {
            afterSuccess({ id: 'user', resdata:resdata.user, type:selected.type, dataid:selected?.id  })
            handle(false)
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
          <InputComp
            name="firstName"
            rules={{ required: true }}
            control={control}
            label="Нэр"
            value={userInfo?.firstName}
            error={errors.firstName}
            onChange={el => handleChange(el.target.name, el.target.value)}
            placeholder="Нэр..."
          />

          <InputComp
            name="lastName"
            rules={{ required: true }}
            control={control}
            label="Овог"
            value={userInfo?.lastName}
            error={errors.lastName}
            onChange={el => handleChange(el.target.name, el.target.value)}
            placeholder="Овог..."
          />
        </div>

        <div className='rows'>
          <InputComp
            name="email"
            rules={{ required: true }}
            control={control}
            label="И-мэйл хаяг"
            value={userInfo?.email}
            error={errors.email}
            onChange={el => handleChange(el.target.name, el.target.value)}
            placeholder="И-мэйл хаяг..."

            type="email"
          />

          <InputComp
            name="phoneNumber"
            rules={{ required: "Утасны дугаар аа оруулна уу" }}
            control={control}
            label="Утасны дугаар"
            value={userInfo?.phoneNumber}
            error={errors.phoneNumber}
            onChange={el => handleChange(el.target.name, el.target.value)}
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
            loading={roleLoading}
            style={{ width: `100%` }}
            placeholder="Хэрэглэгчийн эрх"
            onChange={(value) => handleChange("roleIds", value)}
            maxTagCount="responsive"
            error={errors.roleIds}
          >
            {data.map((el, ind) => {
              return (
                <Select.Option key={ind} name={el.name} value={el.id} >{el.name}</Select.Option>
              )
            })}

          </SelectComp>

          <PasswordInput
            name="password"
            rules={{ required: true }}
            control={control}
            error={errors.password}
            label="Нууц үг"
            onChange={el => handleChange(el.target.name, el.target.value)}
            placeholder="Нууц үг..."
          />
        </div>
        <div className='button_par'>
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
    justify-content:flex-end;
    padding-top:20px;
  }
`