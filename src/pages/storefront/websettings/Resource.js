import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { webAction } from 'pages/general/components/useQueryFn'
import { afterSuccess } from 'utils/request'
import { CheckSubmit } from './Index'
import DeleteContent from 'components/DeleteContent'
import { Button, TextInput, SelectInput } from 'components/custom'
import { useForm } from 'react-hook-form'
import styled from 'styled-components'

const selectdata = [
   { value: 'js', label: 'js' },
   { value: 'css', label: 'css' },
]

const sub_options = [
   { value: 'script', label: 'script' },
   { value: 'function', label: 'function' },
   { value: 'https', label: 'https' },
]

const initial = { type: '', sub_type: '', url: '' }

const Resource = ({ parentData, handle, selected }) => {
   const { storeid } = useParams()
   const { mutate, isLoading } = webAction({
      storeid: storeid,
      method: 'put',
      onSuccess: (data) => {
         afterSuccess({ isOne: true, key: 'web', id: data.id, data: data })
         handle(false)
      },
   })

   const { handleSubmit, control, setError, reset, watch } = useForm({
      defaultValues: initial,
   })
   // const info = watch()

   useEffect(() => {
      reset(selected.data)
   }, [])

   const submitHandle = (data) => {
      const { success, data: bodyData } = CheckSubmit({ parentData, selected, data, mainKey: 'resource' })
      if (!success) return setError('url', { message: 'Утга давхцаж байна' })

      mutate(bodyData)
   }

   if (selected.type === 'delete') {
      return <DeleteContent modal={handle} handle={submitHandle} />
   }

   return (
      <SettingComp>
         <form onSubmit={handleSubmit(submitHandle)}>
            <div className="handle_body">
               <SelectInput label="Үндсэн төрөл" name="type" control={control} rules={{ required: 'Үндсэн төрлөө сонгоно уу' }} options={selectdata} isClearable={false} />
               {watch('type') === 'js' && (
                  <SelectInput label="Дэд төрөл" name="sub_type" control={control} rules={{ required: 'Дэд төрлөө сонгоно уу' }} options={sub_options} isClearable={false} />
               )}
            </div>

            <TextInput type="textarea" label="Холбоос" name="url" rules={{ required: true }} control={control} placeholder="https://example.com" />

            <div className="button_par">
               <Button loading={isLoading} type="submit">
                  {selected.type === 'delete' ? 'Устгах' : 'Хадгалах'}
               </Button>
            </div>
         </form>
      </SettingComp>
   )
}

export default Resource

const SettingComp = styled.div`
   .handle_body {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 25px;
   }
   .button_par {
      display: flex;
      justify-content: flex-end;
      gap: 15px;
   }
`
