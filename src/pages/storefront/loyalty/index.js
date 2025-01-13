import React, { useState } from 'react'
import { Skeleton, Button, Dialog } from 'components/custom'
import LoyaltyStarter from './LoyaltyStarter'
import { useQuery, useMutation } from '@tanstack/react-query'
import request from 'utils/request'
import { useNavigate } from 'react-router-dom'
import { qKey } from 'utils/config/queryKeys'
import Header from 'components/layouts/Header'
import MainConfigAction from './MainConfigAction'
import { WrapperBox } from 'utils/elements/Styles'
import { IoMdAdd } from 'react-icons/io'
import styled from 'styled-components'
import { SlPencil } from 'react-icons/sl'
import DeleteContent from 'components/DeleteContent'
import { GoTrash } from 'react-icons/go'

const index = (props) => {
   const { data, isLoading, refetch } = useQuery({ queryKey: [qKey.earn_list], queryFn: () => request({ mainUrl: window.urls.order, url: 'loyalty-config/earn/list' }) })

   if (isLoading) {
      return <Skeleton styles="margin-top:10dvh;" height="80dvh" width="100%" />
   }

   return data?.length > 0 ? <LoyaltyList refetch={refetch} props={props} data={data} /> : <LoyaltyStarter />
}

export default index

const LoyaltyList = ({ props, data, refetch }) => {
   const [selected, setSelected] = useState({ isOpen: false, data: {} })
   const [isOpen, setIsOpen] = useState(false)
   const nav = useNavigate()

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            url: `loyalty-config/earn/delete/${body?.id}`,
            method: 'delete',
            successAlert: true,
         }),
      onSuccess: () => {
         setSelected({ isOpen: false })
         refetch()
      },
   })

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

         <Dialog title={data?._source?.name ?? ``} open={selected.isOpen} onCancel={() => setSelected({ isOpen: false })}>
            <DeleteContent isLoading={isLoading} modal={() => setSelected({ isOpen: false })} handle={() => mutate(selected.data)} />
         </Dialog>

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
                  <WrapperBox className="custom_wrapper" padding="20px 20px 0 20px" key={index}>
                     <MainConfigAction earnData={item} isPreview />
                     <div className="ghost">
                        <Button onClick={() => nav(item.id)} fullradius sizes="lg" variant="secondary">
                           <SlPencil />
                        </Button>
                        <Button onClick={() => setSelected({ isOpen: true, data: item })} fullradius sizes="lg" variant="secondary">
                           <GoTrash />
                        </Button>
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
         gap: 20px;
         button {
            height: 44px;
            width: 44px;
            padding: 0;
         }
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
