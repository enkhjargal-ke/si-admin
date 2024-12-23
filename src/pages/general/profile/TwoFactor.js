import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { Button, Dialog, TagActive } from 'components/custom'
import { fetchMFAPreference } from 'aws-amplify/auth'
import EnableTwoFactor from 'pages/_auth/EnableTwoFactor'
import { IoQrCodeOutline } from 'react-icons/io5'
import AppLinks from './AppLinks'

const TwoFactor = () => {
   const [open, setOpen] = useState(false)
   const [isActiveTFA, setIsStatusStatus] = useState(false)

   const MFAStatus = async () => {
      const MFAstatus = await fetchMFAPreference()
      setIsStatusStatus(MFAstatus?.enabled?.includes('TOTP'))
   }

   useEffect(() => {
      MFAStatus()
   }, [])

   return (
      <>
         <Container>
            <h2 className="title">
               Давхар баталгаажуулалт
               <TagActive fullRadius isActive={isActiveTFA}>{isActiveTFA?`Идэвхтэй`:`Идэвхгүй`}</TagActive>
            </h2>
            <div className="row_item">
               <IoQrCodeOutline className="main_svg" />
               <div className="info_section">
                  <div className="title_section">Баталгаажуулалт хийдэг АПП - уудын хамтаар нэвтрэх</div>
                  <div className="desc">Та үүнийг идэвхжүүлэхээсээ өмнө баталгаажуулалт хийх Апп-аа утсан дээрээ татна уу.</div>
                  <AppLinks />
               </div>
               <Button
                  onClick={() => {
                     // setIsStatusStatus((prev) => !prev)
                     setOpen(true)
                  }}
                  sizes="lg"
                  fullradius
                  variant={isActiveTFA ? `primary` : `secondary`}
               >
                  {isActiveTFA ? `Унтраах` : `Идэвхжүүлэх`}
               </Button>
            </div>
         </Container>
         <Dialog title="QR-кодыг Апп-дээрээ уншуулна уу" width={670} open={open} onCancel={() => setOpen(false)}>
            <EnableTwoFactor
               isActiveTFA={isActiveTFA}
               onFinish={() => {
                  MFAStatus()
                  setOpen(false)
               }}
            />
         </Dialog>
      </>
   )
}

export default TwoFactor

const Container = styled.div`
   background: ${(props) => props.theme.boxBackground};
   border: 1px solid rgba(5, 5, 5, 0.06);
   border-radius: 15px;
   padding-bottom: 30px;
   display: flex;
   flex-direction: column;
   gap: 30px;
   .row_item {
      padding: 0px 30px;
      display: grid;
      grid-template-columns: auto 1fr auto;
      gap: 30px;
      align-items: center;
      .main_svg {
         color: ${(props) => props.theme.lightTextColor};
         font-size: 40px;
      }
      .info_section {
         display: flex;
         flex-direction: column;
         gap: 12px;
         .title_section {
            font-size: ${(props) => props.theme.fs3};
            font-weight: 600;
         }
         .desc {
            color: ${(props) => props.theme.lightTextColor};
         }
      }
   }
   .title {
      padding: 18px 30px;
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
      font-size: ${(props) => props.theme.fs4};
      display:flex;
      justify-content:space-between;
   }
`
