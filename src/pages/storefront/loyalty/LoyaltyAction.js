import React from 'react'
import Header from 'components/layouts/Header'
import RouteHeader from 'components/RouteHeader'
import { WrapperBox } from 'utils/elements/Styles'
import { useParams, useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { StyledLoyalty } from './MainConfig'
import { Table, Switch } from 'components/custom'
import { Loyalty_Product, Loyalty_Book, Loyalty_Signup } from 'components/svgs/advanced'

// Хөтөлбөрийн удирдлага
const LoyaltyAction = () => {
   const { storeid } = useParams()
   const navigate = useNavigate()
   return (
      <>
         <CustomHeader>
            <RouteHeader
               height="40px"
               data={[
                  { title: 'Өрөөний төрөл', onClick: () => navigate(`/webspaces/${storeid}/mainsetting/loyalty`) },
                  {
                     title: 'Хөтөлбөрийн удирдлага',
                     isActive: true,
                  },
               ]}
               className="custom_header"
            />
            <Header className="header_v2" title="Хөтөлбөрийн удирдлага" />
         </CustomHeader>
         <WrapperBox padding="0px">
            <StyledLoyalty>
               <div className="card_title">
                  <span className="title">Оноо цуглуулсан</span>
                  <span className="description">Хэрэглэгчид хэрхэн оноо авах эсэхийг удирдах</span>
               </div>
               <Table
                  columns={columnDef}
                  action={() => null}
                  hideActionType="delete"
                  data={[
                     {
                        icon: <Loyalty_Product />,
                        title: 'Бүтээгдэхүүн худалдан авахад',
                        description: '₮ 1 - зарцуулах бүрд → 1 оноо',
                        isActive: true,
                     },
                     {
                        icon: <Loyalty_Book />,
                        title: 'Захиалга хийхэд',
                        description: '10  оноо',
                        isActive: true,
                     },

                     {
                        icon: <Loyalty_Signup />,
                        title: 'Веб дээр шинээр бүртгүүлэхэд',
                        description: 'Шинэ бүртгэлд → 50 оноо',
                        isActive: true,
                     },
                  ]}
                  hideHead
                  hidePagination
               />
            </StyledLoyalty>
         </WrapperBox>
      </>
   )
}

export default LoyaltyAction

const columnDef = [
   {
      header: '',
      accessorKey: 'icon',
      cell: ({ getValue }) => getValue(),
      size: 24,
   },
   {
      header: 'Оноо цуглуулах арга замууд',
      accessorKey: 'title',
      cell: ({ getValue, row }) => (
         <StyledTitle>
            <div className="title">{getValue()}</div>
            <div className="description">{row.original.description}</div>
         </StyledTitle>
      ),
   },
   {
      header: 'Идэвхитэй эсэх',
      accessorKey: 'isActive',
      size: 50,
      cell: ({ getValue }) => {
         return <Switch checked={getValue()} />
      },
   },
]

const StyledTitle = styled.div`
   padding: 7px 0px;
   .title {
      color: ${(props) => props.theme.textColor};
      font-size: ${(props) => props.theme.fs3};
      font-weight: ${(props) => props.theme.fontBold};
      margin-bottom: 8px;
   }
   .description {
      color: ${(props) => props.theme.lightTextColor};
   }
`

const CustomHeader = styled.div`
   .header_v2 {
      padding-top: 12px;
   }
   .custom_header {
      padding: 14px 0px 4px 0px;
   }
`
