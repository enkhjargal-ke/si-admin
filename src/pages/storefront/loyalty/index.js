import React, { useState } from 'react'
import { Skeleton, Button, Dialog } from 'components/custom'
import LoyaltyStarter from './LoyaltyStarter'
import { useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import { useNavigate } from 'react-router-dom'
import { qKey } from 'utils/config/queryKeys'
import Header from 'components/layouts/Header'
import MainConfigAction from './MainConfigAction'
import { WrapperBox } from 'utils/elements/Styles'
import { IoMdAdd } from 'react-icons/io'
import styled from 'styled-components'
import { SlPencil } from 'react-icons/sl'

const index = (props) => {
   const { data, isLoading } = useQuery({ queryKey: [qKey.earn_list], queryFn: () => request({ mainUrl: window.urls.order, url: 'loyalty-config/earn/list' }) })

   if (isLoading) {
      return <Skeleton styles="margin-top:10dvh;" height="80dvh" width="100%" />
   }

   return data.length > 0 ? <LoyaltyList props={props} data={data} isLoading={isLoading} /> : <LoyaltyStarter />
}

export default index

const LoyaltyList = ({ props, data }) => {
   const [isOpen, setIsOpen] = useState(false)
   const nav = useNavigate()
   // isLoading
   return (
      <>
         <Header
            headerAsset={props?.headerAsset}
            title={props.name}
            headAction={
               <>
                  <Button onClick={() => setIsOpen(true)} icon={<IoMdAdd />} fullradius>
                     Нэмэх
                  </Button>
               </>
            }
         />
         <Dialog width={700} title="Лояалти хөтөлбөрийн нэмэх" open={isOpen} onCancel={() => setIsOpen(false)}>
            <MainConfigAction
               onSuccessed={(resdata) => {
                  setIsOpen(false)
                  nav(resdata?.id)
               }}
            />
         </Dialog>
         <StyledCard>
            {data?.map((item, index) => {
               return (
                  <WrapperBox className="custom_wrapper" onClick={() => nav(item.id)} padding="20px 20px 0 20px" key={index}>
                     <MainConfigAction earnData={item} isPreview />
                     <div className="ghost">
                        <SlPencil />
                     </div>
                  </WrapperBox>
               )
            })}
         </StyledCard>
      </>
   )
}

const StyledCard = styled.div`
   display: grid;
   grid-template-columns: 1fr 1fr;
   gap: 25px;
   .custom_wrapper {
      cursor: pointer;
      transition: all 0.3s;
      position: relative;
      .ghost {
         position: absolute;
         top: 0;
         left: 0;
         width: 100%;
         height: 100%;
         background: ${(props) => props.theme.ghostBg};
         display: none;
         justify-content: center;
         align-items: center;
         svg {
            font-size: 30px;
            color: ${(props) => props.theme.textColor};
         }
      }
      &:hover {
         .ghost {
            display: flex;
         }
      }
   }
`
