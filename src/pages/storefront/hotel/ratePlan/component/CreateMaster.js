import React, { useEffect } from 'react'
import { useFieldArray } from 'react-hook-form'
import styled from 'styled-components'
import CalculatePrice from '../../roomtype/components/CalculatePrice'
import { HeaderRate } from '../Action'

const CreateMaster = ({ control, roomType, maxGuestCount, padding = '0px' }) => {
   const { fields, update, replace } = useFieldArray({
      control,
      name: 'masterRatePlan.rates',
   })
   useEffect(() => {
      let arr = []
      for (let index = 1; index <= maxGuestCount; index++) {
         arr.push({
            guestCount: index,
            price: 0,
            isDefault: false,
            impactType: 'percentage',
            impactSide: 'increase',
            impactValue: 0,
         })
      }
      replace(arr)
   }, [maxGuestCount])

   useEffect(() => {
      const prevDefaultIndex = fields.findIndex((item) => item.isDefault)
      if (prevDefaultIndex > -1 && prevDefaultIndex !== roomType?.masterRatePlan?.defaultRateIndex) {
         update(prevDefaultIndex, { ...fields[prevDefaultIndex], isDefault: false })
      }
      update(roomType?.masterRatePlan?.defaultRateIndex, { ...fields[roomType?.masterRatePlan?.defaultRateIndex], isDefault: true })
   }, [roomType?.masterRatePlan?.defaultRateIndex])

   return (
      <StyledC padding={padding}>
         <div className="half_row">
            <HeaderRate control={control} priceName="masterRatePlan.price" defaultRateIndexName="masterRatePlan.defaultRateIndex" fields={fields} />
         </div>
         {fields.map((field, index) => (
            <CalculatePrice key={index} field={field} index={index} update={update} basicPrice={roomType?.masterRatePlan?.price} />
         ))}
      </StyledC>
   )
}

export default CreateMaster
const StyledC = styled.div`
   ${(props) => (props.padding ? `padding:${props.padding};` : ``)};
   .half_row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-gap: 40px;
   }
`
