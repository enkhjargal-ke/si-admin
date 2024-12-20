import React, { useEffect, useState } from 'react'
import { useTheme } from 'utils/hooks/useZustand'
import styled from 'styled-components'
import { InputStyle } from 'utils/elements/Styles'
import { Dialog, Switch } from 'components/custom'
import { fetchMFAPreference } from 'aws-amplify/auth'
import EnableTwoFactor from 'pages/_auth/EnableTwoFactor'
import { SiWebauthn } from 'react-icons/si'

const ThemeSettings = () => {
   const [open, setOpen] = useState(false)
   const [isActiveTFA, setIsStatusStatus] = useState(false)
   const { darkMode, setDarkMode } = useTheme()

   const MFAStatus = async () => {
      const MFAstatus = await fetchMFAPreference()
      setIsStatusStatus(MFAstatus?.enabled?.includes('TOTP'))
   }

   useEffect(() => {
      MFAStatus()
   }, [])

   return (
      <Container>
         <Dialog open={open} onCancel={() => setOpen(false)}>
            <EnableTwoFactor
               isActiveTFA={isActiveTFA}
               onFinish={() => {
                  MFAStatus()
                  setOpen(false)
               }}
            />
         </Dialog>
         <h3 className="title">Үндсэн тохиргоо</h3>
         <div className="row">
            <div className="input_style">
               <InputStyle>
                  <div className="label">Шөнийн горим</div>
                  <Switch checked={darkMode} onChange={(e) => setDarkMode({ darkMode: e })} />
               </InputStyle>
            </div>

            <div className="input_style">
               <InputStyle>
                  <div className="label">
                     <SiWebauthn />
                     Authenticator App - {isActiveTFA?`Унтраах`:`Асаах`}
                  </div>
                  <Switch
                     checked={isActiveTFA}
                     onChange={(e) => {
                        setIsStatusStatus(!e)
                        setOpen(true)
                     }}
                  />
               </InputStyle>
            </div>
         </div>
      </Container>
   )
}

export default ThemeSettings

const Container = styled.div`
   border: 1px solid rgba(5, 5, 5, 0.06);
   border-radius: 15px;
   padding: 30px 30px 15px 30px;
   display: flex;
   flex-direction: column;
   gap: 30px;
   background: ${(props) => props.theme.boxBackground};
   .row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
   }
   .input_style {
      .label {
         margin-bottom: 18px;
      }
   }
   .title {
      font-size: ${(props) => props.theme.fs3};
   }
`
