import React from 'react'
import styled from 'styled-components'
import { useForm } from "react-hook-form"
import { useMutation } from "@tanstack/react-query"
import request, { afterSuccess } from "utils/request"
import SetErrorToInput from 'utils/setErroToInput';
import { validPhoneNum } from 'utils/setErroToInput';
import Button from 'components/library/Button';
import InputComp from "components/Inputs/TextInput"
import SelectComp, { Option } from "components/Inputs/SelectInput"

const initial = { phoneNumber: "", roleIds: [] }

const InviteUser = ({ rolesData, handleInvite }) => {
    const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ mainUrl: window.urls.auth, url: `user/invite`, body: body, method: "post" }) })
    const { handleSubmit, control, setError, formState: { errors }, watch, reset } = useForm({
        defaultValues: initial
    })

    const userInfo = watch();

    const submitHandle = async (data) => {
        if (userInfo.phoneNumber.length !== 8) {
            setError("phoneNumber", { type: 'manual', message: "Утасны дугаар буруу байна" })
        } else {
            mutate(data,
                {
                    onSuccess: (resdata) => {
                        afterSuccess({ id: 'user', resdata: resdata, type: "add" })
                        handleInvite(false)
                        reset(initial)
                    },
                    onError: (err) => SetErrorToInput(err, setError)
                })
        }
    }

    return (
        <Container>
            <form onSubmit={handleSubmit(submitHandle)}>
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
                <div className='button_par'>
                    <Button loading={isLoading} size="large" htmlType="submit" type="primary" >{`Урилга илгээх`}</Button>
                </div>
            </form>

        </Container>
    )
}

export default InviteUser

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