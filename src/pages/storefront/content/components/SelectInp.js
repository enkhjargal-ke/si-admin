import React, { useState } from 'react'
import styled from 'styled-components'
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
// import { queryData } from 'miscs/request';
// import MediaIndex from 'siro-media-library';
import request from 'utils/request'
import { SelectInput, Button } from 'components/custom'
import { components } from 'react-select'
import { IoAddOutline } from 'react-icons/io5'

// SelectInput - 1 dehed eniig hiigeed duusga select uudiig

const SelectInp = (props) => {
   const { typeid } = useParams()
   const [items, setItems] = useState([])
   const [filter, setFilter] = useState({ searchTerm: '', filterCount: 0 })

   const { isLoading } = useQuery({
      queryKey: ['cdcategory', props.register?.name],
      enabled: !!props.register?.name,
      queryFn: () =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/collection/cd/listCategory`,
            method: 'post',
            body: { key: props.register?.name, ctId: typeid },
         }),
      onSuccess: (resdata) => {
         setItems(resdata)
      },
   })

   const handleCreate = (inputValue) => {
      setItems((prev) => [...prev.filter((item) => item.added !== true), { key: inputValue, doc_count: 0, added: true }])
      props.onChange(props?.register?.name, inputValue)
      onInputChange(inputValue)
   }

   //*** example selectinput
   const MenuList = (props) => {
      return (
         <React.Fragment>
            {filter.filterCount === 0 && filter.searchTerm?.length > 0 ? (
               <StyledHead onClick={() => handleCreate(props.selectProps.inputValue)}>
                  <div className="one_line">{props.selectProps.inputValue}</div>{' '}
                  <Button icon={<IoAddOutline />} variant="secondary" sizes="sm">
                     Нэмэх
                  </Button>
               </StyledHead>
            ) : null}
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

   const onInputChange = (input, reason) => {
      const currentInput = input?.toLowerCase()
      const filteredItems = items.filter((user) => user.key?.toLowerCase().match(currentInput))
      if (reason?.action === 'input-change' || reason?.action === 'set-value') {
         setFilter({ searchTerm: input, filterCount: filteredItems.length })
      } else {
         setFilter({ searchTerm: '', filterCount: filteredItems.length })
      }
   }

   return (
      <SelectInput
         {...props}
         onChange={(event) => props.onChange(props?.register?.name, event)}
         onInputChange={onInputChange}
         isLoading={isLoading}
         options={items.map((item) => ({ ...item, label: item.key }))}
         components={{ Option, MenuList }}
         width={props.width ?? '300px'}
         selectValue="key"
         selectLabel="label"
         // onCreateOption={handleCreate}
      />
   )
}

export default SelectInp

// const AddCategoryStyle = styled.div`
//    padding: 12px 4px;
//    display: flex;
//    align-items: center;
//    gap: 15px;
//    position: relative;
//    z-index: 3;
//    .image {
//       min-width: 43px;
//       cursor: pointer;
//       img {
//          width: 43px;
//          height: 43px;
//          border-radius: 50px;
//          object-fit: cover;
//       }
//    }
// `;

const StyledHead = styled.div`
   cursor: pointer;
   padding: 7px 12px;
   display: flex;
   justify-content: space-between;
   align-items: center;
   font-weight: ${(props) => props.theme.fontSemiBold};
   border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
`

const SelectOptionStyle = styled.div`
   display: flex;
   justify-content: space-between;
   .count {
      font-size: 11px;
      font-weight: ${(props) => props.theme.fontSemiBold};
      color: ${(props) => props.theme.lightTextColor};
   }
`
