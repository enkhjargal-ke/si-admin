import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import { Button, Dialog, Switch } from 'components/custom'
import { qKey } from 'utils/config/queryKeys'
import { useParams, useNavigate } from 'react-router-dom'
import RouteHeader from 'components/RouteHeader'
import { WrapperBox, CardTitle } from 'utils/elements/Styles'
import styled from 'styled-components'
import MainConfigAction, { getRefConfig } from './MainConfigAction' //, { getRefConfig, rewardType }
import { initialAction } from 'utils/config/enums'
import { SlPencil } from 'react-icons/sl'
import { IoAddOutline } from 'react-icons/io5'
import { Actionstyle } from 'components/custom/Table'
import { BsArrowRight } from 'react-icons/bs'

const ActionPage = (props) => {
   const navigate = useNavigate()
   const { storeid } = useParams()
   const [select, setSelect] = useState(initialAction)
   const { data: ConfigData } = getRefConfig()
   // const { data, isLoading, refetch } = useQuery({ queryKey: [qKey.get_config, typeid], queryFn: () => request({ mainUrl: window.urls.order, url: `${qKey.get_config}/${typeid}` }) })
   const { data, refetch } = useQuery({ queryKey: [qKey.earn_list], queryFn: () => request({ mainUrl: window.urls.order, url: 'loyalty-config/earn/list' }) })

   return (
      <div>
         <RouteHeader
            height="80px"
            data={[
               { title: props?.headerAsset?.name, onClick: () => navigate(`/webspaces/${storeid}/customers`) },
               { title: 'Лояалти хөтөлбөр', onClick: () => navigate(`/webspaces/${storeid}/customers/loyalty`) },
               {
                  title: 'Хөтөлбөрийн удирдлага',
                  isActive: true,
               },
            ]}
         />
         <Dialog width={700} title="Лояалти хөтөлбөрийн тохиргоо" open={select.isOpen} onCancel={() => setSelect(initialAction)}>
            <MainConfigAction
               createdWays={data?.map((item) => item.condition_type) ?? []}
               earnData={select.data}
               actionType={select.type}
               onSuccessed={() => {
                  setSelect(initialAction)
                  refetch()
               }}
            />
         </Dialog>

         <StyledWaysToEarn padding="0">
            <CardTitle className="custom_title">
               Оноо олж авах арга замууд
               <Button icon={<IoAddOutline />} onClick={() => setSelect({ isOpen: true, type: 'add', data: {} })} sizes="sm" fullradius variant="secondary">
                  Дүрэм нэмэх
               </Button>
            </CardTitle>
            {data?.map((item, index) => {
               return (
                  <div onClick={() => setSelect({ isOpen: true, type: 'edit', data: item })} className="item" key={index}>
                     <div className="info_section">
                        <p className="title">{ConfigData?.find((el) => el.trigger_type === item.trigger_type)?.label}</p>
                        <p className="description">
                           {item?.reward_type === 'rate' ? `Бодох хувь:` : `Авах оноо:`}
                           {item.condition_type === 'greater_than' ? <span>{`${item.condition_value} ₮`}</span> : null}
                           <BsArrowRight />
                           {item?.reward_amount} {item?.reward_type === 'rate' ? `%` : ``}
                        </p>
                     </div>
                     <div className="isactive">
                        <Switch label="Төлөв" checked={item.is_active} />
                     </div>
                     <Actionstyle className="active_class">
                        <div className="action">
                           <SlPencil />
                        </div>
                     </Actionstyle>
                  </div>
               )
            })}
         </StyledWaysToEarn>
      </div>
   )
}

export default ActionPage

const StyledWaysToEarn = styled(WrapperBox)`
   .custom_title {
      padding: 22px 25px;
      font-size: ${(props) => props.theme.fs4};
      display: flex;
      align-items: center;
      justify-content: space-between;
   }
   .item {
      border-bottom: 1px solid ${(props) => props.theme.borderColor};
      display: grid;
      align-items: center;
      grid-template-columns: 1fr 30% auto;
      gap: 25px;
      padding: 15px 25px;
      cursor: pointer;
      &:hover {
         background-color: ${(props) => props.theme.bgHover};
         .active_class {
            opacity: 1 !important;
         }import Variants from '../products/container/VariantOptions';

      }
      .title {
         font-size: ${(props) => props.theme.fs3};
         font-weight: ${(props) => props.theme.fontSemiBold};
         color: ${(props) => props.theme.textColor};
         margin-bottom: 10px;
      }
      .description {
         color: ${(props) => props.theme.lightTextColor};
         display: flex;
         align-items: center;
         gap: 10px;
         font-size: ${(props) => props.theme.fs2};
      }
   }
`
