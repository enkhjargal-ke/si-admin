import React from 'react'
import { Checkbox, Accordion } from 'components/custom'
import styled from 'styled-components'

const GroupRoles = ({ data = [], setValue, selected = [] }) => {
   let group = Object.groupBy(data, ({ group }) => group)

   return (
      <Container>
         <Accordion
            defaultValue={0}
            opions={Object.keys(group)?.map((element) => {
               const selectedCount = group?.[element]?.filter((item) => selected.includes(item.name)).length
               return {
                  title: (
                     <StyledTitle>
                        {element}{' '}
                        {selectedCount > 0 && (
                           <div className="count">
                              {selectedCount}
                              {/* <Checkbox size="sm" disabled={true} checked={true} /> */}
                           </div>
                        )}
                     </StyledTitle>
                  ),
                  content: (
                     <div className="handle_container">
                        {group?.[element].map((item, ind) => {
                           return (
                              <div key={ind} className="items">
                                 <Checkbox
                                    label={item.nameMon}
                                    checked={selected?.includes(item.name)}
                                    onChange={() => {
                                       setValue('permissions', selected?.includes(item.name) ? [...selected.filter((s) => s !== item.name)] : [...selected, item.name])
                                    }}
                                 />
                              </div>
                           )
                        })}
                     </div>
                  ),
               }
            })}
            withBorder
         />
      </Container>
   )
}

export default GroupRoles

const StyledTitle = styled.div`
   display: flex;
   justify-content: space-between;
   align-items: center;
   width: 100%;
   .count {
      display: flex;
      align-items: center;
      gap: 10px;
      color: ${(props) => props.theme.mainColor};
      font-weight: ${(props) => props.theme.fontBold};
      font-size: ${(props) => props.theme.fs2};
   }
`

const Container = styled.div`
   background-color: ${(props) => props.theme.boxBackground};
   width: 100%;
   padding: 15px 0px;
   .handle_container {
      color: ${(props) => props.theme.textColor};
      // padding-top: 20px;
      display: flex;
      flex-direction: column;
      gap: 12px;
   }
`
