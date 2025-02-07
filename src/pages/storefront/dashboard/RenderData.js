import React from 'react'
import { CommaPrice } from 'utils/CellRenders'
import { FaArrowRightLong } from 'react-icons/fa6'
import { Table } from 'components/custom'
import styled from 'styled-components'
import { useNavigate, useParams } from 'react-router-dom'

const RenderData = ({ data, name, isFetching, isDetail = false }) => {
   const { storeid } = useParams()
   const navigate = useNavigate()
   return (
      <Container>
         <Table hideHead={!isDetail} loading={isFetching} columns={columnDef} data={data ?? []} hideAction hidePagination={!isDetail} hideTh />
         {!isDetail && (
            <div className="more" onClick={() => (name === 'country' ? navigate(`/webspaces/${storeid}/analytics/city`) : navigate(`/webspaces/${storeid}/analytics/devices`))}>
               Дэлгэрэнгүй
               <FaArrowRightLong />
            </div>
         )}
      </Container>
   )
}

export default RenderData
const Container = styled.div`
   display: flex;
   flex-direction: column;
   height: 100%;
   justify-content: space-between;
   .more {
      margin: 6px;
      display: flex;
      gap: 8px;
      cursor: pointer;
      width: max-content;
      align-self: center;
      padding: 10px 20px;
      :hover {
         background: #f5f5f5;
         border-radius: 8px;
      }
   }
   .info_wrap {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
   }
   .info_section {
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 18px;
      .info_item {
         display: flex;
         align-items: center;
         justify-content: space-between;
         font-size: ${(props) => props.theme.fs3};
         font-weight: ${(props) => props.theme.fontSemiBold};
         color: ${(props) => props.theme.textColor};
      }
   }
   .field {
      display: flex;
      align-items: center;
      gap: 14px;
      .label {
         // text-overflow: ellipsis;
         // text-transform: capitalize;
         // width: 280px;
         // white-space: nowrap;
         // overflow: hidden;
      }
      .icon {
         width: 16px;
         height: 16px;
      }
   }
   .stats {
      display: flex;
      gap: 4px;
      justify-content: flex-end;
      .divider {
         border-left: 1px solid #6e6e6e;
      }
      .per {
         color: #6e6e6e;
      }
   }
`
const columnDef = [
   {
      header: 'Нэр',
      accessorKey: 'key',
      enableSorting: true,
      size: 150,
      cell: ({ getValue, row }) => {
         return (
            <div className="field">
               {row.original?.icon && row.original?.icon}
               <span className="label">{getValue()}</span>
            </div>
         )
      },
   },
   {
      header: 'Үзүүлэлт',
      accessorKey: 'count',
      cell: ({ getValue, row }) => {
         return (
            <div className="stats">
               <span className="value">{CommaPrice(getValue())}</span>
               <div className="divider"></div>
               <span className="per">{CommaPrice(row.original?.percentage)}%</span>
            </div>
         )
      },
   },
]
