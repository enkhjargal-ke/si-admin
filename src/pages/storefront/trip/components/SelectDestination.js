import { useQuery } from '@tanstack/react-query'
import { Dialog, SelectInput } from 'components/custom'
import AddTextButton from 'pages/storefront/products/component/AddTextButton'
import Label from 'pages/storefront/timeservice/component/Label'
import React, { useState } from 'react'
import styled from 'styled-components'
import { initialAction } from 'utils/config/enums'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
import Action from '../Destination/Action'

const SelectDestination = ({ control, name }) => {
   const [select, setSelect] = useState(initialAction)
   const { data, isLoading, refetch } = useQuery({
      queryKey: [`${qKey.trip}-destination`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.trip}-destination`,
            method: 'get',
         }),
   })
   return (
      <StyledC>
         <Label title="Очих газарууд" required action={<AddTextButton size="sm" padding="3px 10px" onClick={() => setSelect({ isOpen: true, type: 'add' })} text="Очих газар нэмэх" />} />
         <SelectInput
            isLoading={isLoading}
            control={control}
            name={name}
            isClearable={false}
            rules={{ required: true }}
            options={data?.map((item) => ({ value: item._id, label: item?._source?.name })) ?? []}
            isMulti
         />

         <Dialog drawer title="Очих газар" open={select.isOpen} onCancel={(e) => setSelect({ isOpen: e })}>
            <Action {...{ setSelect, select, refetch }} />
         </Dialog>
      </StyledC>
   )
}

export default SelectDestination
const StyledC = styled.div``
