import { Button, SelectInput, TextInput } from 'components/custom'
import React from 'react'
import { CiTrash } from 'react-icons/ci'
import styled from 'styled-components'

const ServiceItem = ({ control, order, index, remove, services }) => {
   const roomTypeIds = [...new Set(order?.items.map((room) => room.room_type_id))]
   return (
      <StyledC>
         <div className="half_row">
            <SelectInput
               label="Үйлчилгээ"
               control={control}
               name={`services.${index}.id`}
               isClearable={false}
               rules={{ required: true }}
               options={
                  services?.map((item) => ({ value: item._id, label: item?._source?.name, isDisabled: !item?._source?.roomTypeIds.some((element) => roomTypeIds.includes(element)) })) ?? []
               }
            />
            <TextInput type="number" rules={{ required: 'Оруулна уу' }} name={`services.${index}.quantity`} control={control} placeholder="Тоо хэмжээ" label="Тоо хэмжээ" />
         </div>
         <div className="action">
            <Button icon={<CiTrash />} onClick={() => remove(index)} danger>
               Устгах
            </Button>
         </div>
      </StyledC>
   )
}

export default ServiceItem
const StyledC = styled.div`
   .half_row {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      grid-gap: 40px;
   }
`
