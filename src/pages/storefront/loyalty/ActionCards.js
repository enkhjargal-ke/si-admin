import React from 'react'
import styled from 'styled-components'
import { LoyaltyMail, LoyaltyRevard } from 'components/svgs/advanced'
import { Button, Switch, TooltipWithTrigger } from 'components/custom'

const ActionCards = () => {
   return (
      <StyledCards>
         <div className="card">
            <div className="text_sector">
               <div className="title">Онооны үнэ</div>
               <div className="description">1 оноо = 1 ₮ хөнгөлөлт</div>
               <div className="action_parent">
                  <Button fullradius variant="secondary" >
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
               <div className="title">Е-мэйл илгээх</div>
               <div className="description">Бонус оноо хожих болон ашиглах үед хэрэглэгчид мэйл очих</div>
               <div className="action_parent">
                  <Button fullradius variant="secondary" >
                     Тохируулга
                  </Button>
                  <div className="switch">
                     <Switch />
                     <TooltipWithTrigger content="Нээлттэй эсэх" />
                  </div>
               </div>
            </div>
            <div className="icon_sector">
               <LoyaltyMail />
            </div>
         </div>
        
      </StyledCards>
   )
}

export default ActionCards

const StyledCards = styled.div`
   display: grid;
   grid-template-columns: 1fr 1fr;
   gap: 30px;
   margin-bottom: 25px;
   .card {
      padding: 25px;
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: center;
      gap: 60px;
      background-color: ${(props) => props.theme.boxBackground};
      border-radius: ${(props) => props.theme.borderRadius};
      box-shadow: rgba(33, 33, 52, 0.1) 0px 1px 4px;
      .text_sector {
         .title {
            font-size: ${(props) => props.theme.fs4};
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
            gap: 20px;
            .switch {
               display: flex;
               align-items: center;
               gap: 4px;
            }
         }
      }
      .icon_sector {
         svg {
            width: 65px;
            height: 65px;
         }
      }
      .big_one {
         svg {
            width: 80px;
            height: 80px;
         }
      }
   }
`
