import React, { useState } from 'react'
import { LoyaltyHome } from 'components/svgs/advanced'
import styled from 'styled-components'
import { MdCheck } from 'react-icons/md'
import { Button, Dialog } from 'components/custom'
import { PiShootingStarThin } from 'react-icons/pi'
import MainConfigAction from './MainConfigAction'
import { useNavigate } from 'react-router-dom'

const LoyaltyStarter = () => {
   const navigate = useNavigate()
   const [isOpen, setIsOpen] = useState(false)

   return (
      <StyledStarter>
         <Dialog width={700} title="Лояалти хөтөлбөрийн тохиргоо" open={isOpen} onCancel={() => setIsOpen(false)}>
            <MainConfigAction
               onSuccessed={(resdata) => {
                  setIsOpen(false)
                  navigate(resdata?.id)
               }}
            />
         </Dialog>
         <div className="info_sector">
            <div className="title">Хэрэглэгчидээ лояалти хөтөлбөрөөр урамшуулах</div>
            <div className="list_items">
               <MdCheck /> Үйлчлүүлэгчдэдээ оноо цуглуулж, урамшуулал авах боломж олгоно
            </div>
            <div className="list_items">
               <MdCheck /> Үйлчлүүлэгчдээ урамшуулахын тулд өөр өөр шатлал үүсгэх боломжтой
            </div>
            <div className="list_items">
               <MdCheck /> Өөрийн онлайн дэлгүүр дээр хүссэн загвараараа харуулна
            </div>

            <div className="button_par">
               <Button onClick={() => setIsOpen(true)} sizes="lg" fullradius>
                  Одоо эхлүүлэх <PiShootingStarThin />
               </Button>
            </div>
         </div>
         <div className="image_sector">
            <img src={process.env.PUBLIC_URL + '/img/loyalty_starter.png'} />
            <LoyaltyHome className="home_svg" />
         </div>
      </StyledStarter>
   )
}

export default LoyaltyStarter

const StyledStarter = styled.div`
   display: grid;
   grid-template-columns: 1fr 1fr;
   align-items: center;
   gap: 30px;
   height: 100dvh;
   .info_sector {
      padding-bottom: 50px;
      .button_par {
         margin-top: 50px;
      }
      .title {
         font-size: ${(props) => props.theme.fs5};
         font-weight: ${(props) => props.theme.fontBold};
         color: ${(props) => props.theme.textColor};
         margin-bottom: 30px;
      }
      .list_items {
         display: flex;
         align-items: center;
         margin-bottom: 12px;
         gap: 15px;
         font-size: ${(props) => props.theme.fs3};
         svg {
            font-size: 20px;
         }
      }
   }
   .image_sector {
      position: relative;
      padding-left: 20px;
      img {
         width: 100%;
         height: auto;
         object-fit: contain;
      }
      .home_svg {
         position: absolute;
         top: -1%;
         right: 0;
         width: 350px;
         height: 350px;
         z-index: 0;
      }
   }
`
