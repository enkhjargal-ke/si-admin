import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { LoyaltyMail, LoyaltyRevard, LoyaltyTranslate } from 'components/svgs/advanced'
import { initialAction } from 'utils/config/enums'
import { Button, Dialog } from 'components/custom' //, Switch, TooltipWithTrigger
import { useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import { RedeemAction, ExpiryConfig, TranslationAction } from './ConfigActions'
import { qKey } from 'utils/config/queryKeys'
import { MNG } from 'components/svgs/flags'
// import LanguageSelectAction from 'pages/storefront/translate/LanguageSelectAction'

const ActionCards = ({ earnData }) => {
   const [select, setSelect] = useState(initialAction)
   const [selectExpiry, setSelectExpiry] = useState(initialAction)
   const [selectTranslate, setSelectTranslate] = useState(initialAction)

   // const [selectLang, setSelectLang] = useState(initialAction)

   const { data, isFetchedAfterMount, isLoading } = useQuery({
      enabled:!!earnData.tier_id,
      queryKey: [qKey.redeem_config, earnData?.tier_id],
      queryFn: () => request({ mainUrl: window.urls.order, fullResponse: true, url: `loyalty-config/redeem/tier/${earnData?.tier_id}` }),
   })

   const { data: ExpiryData } = useQuery({
      queryKey: [qKey.expiry_config],
      queryFn: () => request({ mainUrl: window.urls.order, fullResponse: true, url: `loyalty-config/config/get` }),
   })

   useEffect(() => {
      if (isFetchedAfterMount && !isLoading) {
         if (!data.data) {
            setSelect({ isOpen: true })
         }
      }
   }, [isFetchedAfterMount, isLoading])

   return (
      <StyledCards>
         <Dialog width={600} title="Онооны харьцаа - тохиргоо" open={select.isOpen} onCancel={() => setSelect({ isOpen: !data.data })}>
            <RedeemAction afterSuccess={() => setSelect({ isOpen: false })} select={select} earnData={earnData} />
         </Dialog>

         <Dialog width={500} title="Дуусах хугацаа тохируулах" open={selectExpiry.isOpen} onCancel={() => setSelectExpiry({ isOpen: !ExpiryData.data })}>
            <ExpiryConfig afterSuccess={() => setSelectExpiry({ isOpen: false })} select={selectExpiry} />
         </Dialog>

         <Dialog width={500} title="Орчуулга" open={selectTranslate.isOpen} onCancel={() => setSelectTranslate({ isOpen: false })}>
            <TranslationAction afterSuccess={() => setSelectTranslate({ isOpen: false })} select={selectTranslate} />
         </Dialog>

         {/* <Dialog width={500} title="Хэл сонгох" open={selectLang.isOpen} onCancel={() => setSelectLang({ isOpen: false })}>
            <LanguageSelectAction afterSuccess={() => setSelectLang({ isOpen: false })} select={selectLang} />
         </Dialog> */}

         <div className="card">
            <div className="text_sector">
               <div className="title">Онооны харьцаа</div>
               <div className="description">{`${!data?.data ? `Жишээ нь` : ``} ${data?.data?.value ?? 1} оноо = ${data?.data?.point ?? 1} ₮ хөнгөлөлт`}</div>
               <div className="action_parent">
                  <Button sizes="sm" onClick={() => setSelect({ isOpen: true, type: 'edit', data: data?.data })} fullradius variant="secondary">
                     Өөрчлөх
                  </Button>
               </div>
            </div>
            <div className="icon_sector big_one">
               <LoyaltyRevard />
            </div>
         </div>
         <div className="card">
            <div className="text_sector">
               <div className="title">Хүчинтэй хугацаа</div>
               <div className="description">{ExpiryData?.data ? `Хүчинтэй хугацаа: ${ExpiryData?.data?.expiry_duration_in_day} өдөр` : `Дуусах хугацааг тохируулах`} </div>
               <div className="action_parent">
                  <Button sizes="sm" onClick={() => setSelectExpiry({ isOpen: true, type: 'edit', data: ExpiryData?.data })} fullradius variant="secondary">
                     Тохируулах
                  </Button>
               </div>
            </div>
            <div className="icon_sector">
               <LoyaltyMail />
            </div>
         </div>

         <div className="card">
            <div className="text_sector">
               <div className="title">Орчуулга</div>
               <div className="description">Хүссэн хэлээрээ орчуулах</div>
               <div className="action_parent">
                  <MNG />
                  <Button
                     sizes="sm"
                     onClick={() => setSelectTranslate({ isOpen: true, type: 'edit', data: { ...earnData?.translation, earn_config_id: earnData?.id } })}
                     // onClick={() => setSelectLang({ isOpen: true, type: 'edit' })}
                     fullradius
                     variant="secondary"
                  >
                     Орчуулах
                  </Button>
               </div>
            </div>
            <div className="icon_sector">
               <LoyaltyTranslate />
            </div>
         </div>
      </StyledCards>
   )
}

export default ActionCards

const StyledCards = styled.div`
   display: grid;
   grid-template-columns: 1fr 1fr 1fr;
   gap: 30px;
   margin-bottom: 18px;
   .card {
      padding: 20px;
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: center;
      gap: 30px;
      background-color: ${(props) => props.theme.boxBackground};
      border-radius: ${(props) => props.theme.borderRadius};
      box-shadow: rgba(33, 33, 52, 0.1) 0px 1px 4px;
      .text_sector {
         .title {
            font-size: ${(props) => props.theme.fs3};
            font-weight: ${(props) => props.theme.fontBold};
            margin-bottom: 8px;
         }
         .description {
            font-size: ${(props) => props.theme.fs2};
            color: ${(props) => props.theme.lightTextColor};
            margin-bottom: 25px;
         }
         .action_parent {
            display: flex;
            align-items: center;
            gap: 10px;
            svg {
               width: 27px;
               height: 27px;
               fill: ${(props) => props.theme.textColor};
            }
            .switch {
               display: flex;
               align-items: center;
               gap: 4px;
            }
         }
      }
      .icon_sector {
         svg {
            width: 60px;
            height: 60px;
         }
      }
      .big_one {
         svg {
            width: 70px;
            height: 70px;
         }
      }
   }
`
