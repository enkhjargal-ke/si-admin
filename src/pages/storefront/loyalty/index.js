import React from 'react'
import Header from 'components/layouts/Header'
import { BsArrowRight } from 'react-icons/bs'
// import { WrapperBox } from 'utils/elements/Styles'
import { useNavigate } from 'react-router-dom'
// import MainConfig from './MainConfig'
import { WrapperBox } from 'utils/elements/Styles'
import { Button, TagActive, Table } from 'components/custom'
import { Settings } from 'components/svgs/menu' // Monitoring
import styled from 'styled-components'
import ActionCards from './ActionCards'

const index = (props) => {
   const navigate = useNavigate()
   return (
      <>
         <Header
            // Icon={BsArrowRight}
            headerAsset={props?.headerAsset}
            //  onClick={() => handle()}
            // htmlType="submit"
            // btntext="hadgal2"
            title={props.name}
            headAction={
               <Button onClick={() => navigate('1')} icon={<Settings />} sizes="lg" fullradius variant="secondary">
                  Хөтөлбөрийн удирдлага
               </Button>
            }
         />

         <WrapperBox padding="0px" margin="0px 0px 26px 0px">
            <StyledCard>
               <div className="title_section">
                  <span className="title">Хөтөлбөрийн тойм</span>
                  <Button onClick={() => navigate('1')} sizes="sm" fullradius variant="secondary">
                     Удирдлага <BsArrowRight />
                  </Button>
               </div>

               <div className="row">
                  <div className="items">
                     <div className="field">Хөтөлбөрийн нэршил</div>
                     <div className="value">Loyalty</div>
                  </div>
                  <div className="items">
                     <div className="field">Онооны нэршил</div>
                     <div className="value">Оноо</div>
                  </div>
                  <div className="items">
                     <div className="field">Онооны дуусах хугацаа</div>
                     <div className="value">Хэзээ ч дуусахгүй</div>
                  </div>
                  <div className="items">
                     <div className="field">Э-мэйл илгээх эсэх</div>
                     <div className="value">
                        <TagActive isActive="active">Асаалттай</TagActive>
                     </div>
                  </div>
               </div>
            </StyledCard>
         </WrapperBox>

         <ActionCards />
         <Table columns={columnDef} data={[]} headAction={<h2>Хэрэглэгчид</h2>} isHideColumnAction headerReverse />
         {/* <MainConfig title={props.name} /> */}
      </>
   )
}

export default index

const columnDef = [
   {
      header: 'Хэрэглэгчийн нэр',
      accessorKey: 'name',
   },
   {
      header: 'Цуглуулсан оноо',
      accessorKey: 'point',
   },
]

const StyledCard = styled.div`
   .row {
      padding: 25px;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr 1fr;
      .items {
         padding-left: 30px;
         border-right: 1px solid ${(props) => props.theme.sectionBorderColor};
         .field {
            color: ${(props) => props.theme.lightTextColor};
            margin-bottom: 7px;
         }
         .value {
            color: ${(props) => props.theme.textColor};
            font-weight: ${(props) => props.theme.fontBold};
         }
         &:first-child {
            padding-left: 0px;
         }
         &:last-child {
            border-right: none;
         }
      }
   }
   .title_section {
      padding: 15px 25px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
      .title {
         font-size: ${(props) => props.theme.fs4};
         font-weight: ${(props) => props.theme.fontBold};
      }
   }
`
