import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Button, SelectInput } from 'components/custom'
import styled from 'styled-components'
import { VscFilter } from 'react-icons/vsc'

const initial = {
   category: '',
   collection: '',
   brand: '',
}

const FilterComponent = ({ filters, setFilters, brandData, category, collection, setIsOpen }) => {
   const { watch, control, reset } = useForm({ mode: 'onChange', defaultValues: initial })
   const filterData = watch()

   useEffect(() => {
      if (Object.keys(filters)?.length > 2) {
         reset(filters)
      }
   }, [])

   const filterProducts = () => {
      let values = {}
      Object.keys(filterData ?? {}).forEach((item) => {
         if (filterData[item] !== '' && filterData[item] !== 'undefined' && !!filterData[item]) {
            values[item] = filterData[item]
         }
      })
      setFilters(values)
      setIsOpen(false)
   }

   return (
      <StyledFilterContent>
         <div>
            <SelectInput label="Ангилал" control={control} name="category" options={category?.filter((item) => item.parentId !== '0')} />
            {/* <SelectInput label="Дэд ангилал" control={control} name="category" options={category?.filter(item=>item.parentId!=='0')?.filter(item=>item.path?.includes(watch('category')))} /> */}
            <SelectInput label="Брэнд" control={control} name="brand" options={brandData} />
            <SelectInput label="Коллекц" control={control} name="collection" options={collection} />
         </div>
         <Button sizes="lg" fullradius onClick={filterProducts} width="100%">
            <VscFilter /> Шүүх
         </Button>
      </StyledFilterContent>
   )
}

export default FilterComponent

const StyledFilterContent = styled.div`
   padding: 34px;
   display: flex;
   flex-direction: column;
   justify-content: space-between;
   height: 100%;
   .row {
      margin-bottom: 25px;
   }
`
