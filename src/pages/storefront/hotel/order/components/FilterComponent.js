import { DatePicker, SelectInput } from 'components/custom'
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import styled from 'styled-components'
export const initial = {
   room_type_id: '',
   checkin_date: '',
   checkout_date: '',
}
const FilterComponent = ({ filters, setFilters, roomTypeData }) => {
   const { watch, control, reset } = useForm({ mode: 'onChange', defaultValues: initial })
   const filterData = watch()
   useEffect(() => {
      reset(filters)
   }, [])

   useEffect(() => {
      let values = {}
      Object.keys(filterData ?? {}).forEach((item) => {
         if (filterData[item] !== '' && filterData[item] !== 'undefined' && !!filterData[item]) {
            values[item] = filterData[item]
         }
      })
      setFilters(values)
   }, [filterData?.checkin_date, filterData?.checkout_date, filterData?.room_type_id])

   return (
      <StyledFilterContent>
         <div className="half_row">
            <DatePicker label="Эхлэх огноо" name="checkin_date" control={control} />
            <DatePicker label="Дуусах огноо" name="checkout_date" control={control} />
         </div>
         <SelectInput label="Өрөөний төрөл" control={control} name="room_type_id" options={roomTypeData} />
      </StyledFilterContent>
   )
}

export default FilterComponent
const StyledFilterContent = styled.div`
   padding: 34px;
   .half_row {
      display: flex;
      justify-content: space-between;
      gap: 24px;
   }
`
