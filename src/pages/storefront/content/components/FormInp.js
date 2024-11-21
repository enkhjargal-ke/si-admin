import React, { useState } from 'react'
import styled from 'styled-components'
// import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { SelectInput } from 'components/custom'
import { components } from 'react-select'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'

export const formBody = {
   mainUrl: window.urls.mainservice,
   url: '/form',
   method: 'post',
   body: { pagination: { size: 50, number: 0 } },
}

const FormInp = (props) => {
   // const { typeid } = useParams()
   const [items, setItems] = useState([])

   const { isLoading } = useQuery({
      queryKey: [qKey.ft],
      // enabled: !!'formtype',
      queryFn: () => request(formBody),
      onSuccess: (resdata) => {
         setItems(resdata)
      },
   })

   //*** example selectinput
   const MenuList = (props) => {
      return (
         <React.Fragment>
            <components.MenuList {...props}>{props.children}</components.MenuList>
         </React.Fragment>
      )
   }

   function Option({ children, ...rest }) {
      return (
         <components.Option {...rest}>
            <SelectOptionStyle>
               {children} <span className="count">{rest.data?.doc_count}</span>
            </SelectOptionStyle>
         </components.Option>
      )
   }

   return (
      <SelectInput
         {...props}
         onChange={(event) => props.onChange(props?.register?.name, event)}
         onInputChange={() => {}}
         isLoading={isLoading}
         options={items.map((item) => ({ ...item, label: item._source.title }))}
         components={{ Option, MenuList }}
         width={props.width ?? '300px'}
         selectValue="_id"
         selectLabel="label"
         // onCreateOption={handleCreate}
      />
   )
}

export default FormInp

const SelectOptionStyle = styled.div`
   display: flex;
   justify-content: space-between;
   .count {
      font-size: 11px;
      font-weight: ${(props) => props.theme.fontSemiBold};
      color: ${(props) => props.theme.lightTextColor};
   }
`
