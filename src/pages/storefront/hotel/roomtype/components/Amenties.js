import { useQuery } from '@tanstack/react-query'
import { Accordion, Checkbox } from 'components/custom'
import React, { useState } from 'react'
import styled from 'styled-components'
import request from 'utils/request'

const Amenties = ({ setValue, roomtype }) => {
   const [features, setFeatures] = useState()
   useQuery({
      queryKey: [`reservation/utils/room-features`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `reservation/utils/room-features`,
            method: 'get',
         }),
      onSuccess: (resdata) => {
         const items = resdata.hits.hits.map((item) => ({ id: item._id, ...item._source }))
         const result = Object.groupBy(items, ({ group }) => group)
         setFeatures(result)
      },
   })

   return (
      <StyledC>
         {features &&
            Object.keys(features).map((key) => (
               <Accordion
                  key={key}
                  defaultValue={0}
                  className="service_items"
                  padding="0"
                  opions={[
                     {
                        title: <div className="">{key}</div>,
                        content: (
                           <Content>
                              <div className="accord_wrapper">
                                 {features[key].map((item, index) => (
                                    <div key={index}>
                                       <Checkbox
                                          onChange={() =>
                                             roomtype?.featureIds.find((value) => item.id === value)
                                                ? setValue(
                                                     'featureIds',
                                                     roomtype?.featureIds.filter((element) => element !== item.id)
                                                  )
                                                : setValue('featureIds', [...(roomtype?.featureIds ?? []), item.id])
                                          }
                                          label={item.name}
                                          checked={roomtype?.featureIds.find((el) => el === item.id) ? true : false}
                                       />
                                    </div>
                                 ))}
                              </div>
                           </Content>
                        ),
                     },
                  ]}
                  withBorder
               />
            ))}
      </StyledC>
   )
}

export default Amenties
const StyledC = styled.form``
const Content = styled.div`
   padding: ${(props) => props.padding ?? '24px'};
   background: ${(props) => props.boxBackground};
   .accord_wrapper {
      // display: flex;
      // flex-direction: column;
      // gap: 10px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-gap: 10px;
   }
`
