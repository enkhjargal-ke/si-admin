import React, { useEffect, useState } from 'react'
import Header from 'components/layouts/Header'
import request from 'utils/request'
import { useMutation, useQuery } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import { Dialog, Table, SelectInput } from 'components/custom'
import Action from './Action'
import { permissionKey } from 'components/PermissionWrapper'
import { initialAction } from 'utils/config/enums'
import styled from 'styled-components'
import DeleteContent from 'components/DeleteContent'
import messageAlert from 'utils/MessageAlert'
// const initialSort = { id: 'created_at', desc: true }
// const defaultpag = { pageSize: 10, pageIndex: 0 }

function index(props) {
   const [tripId, setTripId] = useState('')
   const [select, setSelect] = useState(initialAction)
   // const [pagination, setPagination] = useState(defaultpag)

   const {
      data: trips,
      isLoading: isLoadingTrips,
      isFetchedAfterMount,
   } = useQuery({
      queryKey: [`${qKey.trip}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.trip}`,
            searchParams: {
               page: 1,
               size: 1000,
            },
            method: 'get',
         }),
   })

   useEffect(() => {
      if (isFetchedAfterMount) {
         setTripId(trips?.[0]?._id ?? '')
      }
   }, [isFetchedAfterMount])

   //  const [filters, setFilters] = useState({})
   //  const [sort, setSort] = useState([initialSort])

   const {
      data: tripsSchedule,
      isLoading: isLoadingSchedule,
      refetch: refetchTrips,
   } = useQuery({
      enabled: !!tripId,
      queryKey: [
         `${qKey.trip_schedule}`,
         [
            tripId,
            // pagination?.pageSize, pagination?.pageIndex,
         ],
      ],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `trip-schedule`,
            fullResponse: true,
            searchParams: {
               // page: pagination?.pageIndex + 1,
               // size: pagination.pageSize,
               tripId: tripId,
            },
            method: 'get',
         }),
   })

   const { mutate, isLoading: updateLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: 'delete',
            url: `${qKey.trip}-schedule/${body.id}`,
         }),
      onSuccess: () => {
         setSelect({ isOpen: false })
         messageAlert('Хүсэлт амжилттай')
         refetchTrips()
      },
   })

   // const rowAction = (name, condition, data) => {
   //    if (name === 'action') {
   //       setSelect({ isOpen: true, type: condition, data })
   //    }
   // }
   const handle = (isOpen, type, data) => {
      setSelect({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
   }

   return (
      <>
         <Header protectedKey={permissionKey.trip_create} onClick={() => setSelect({ isOpen: true, type: 'add', data: {} })} title={props.name} />
         <Table
            isScroll
            action={handle}
            loading={isLoadingSchedule}
            columns={columnDef}
            data={tripsSchedule?.data?.map((item) => ({ id: item?._id, ...item?._source })) ?? []}
            // manualPagination
            // pagination={pagination}
            // setPagination={setPagination}
            // isHideColumnAction
            headAction={
               <StyledHead>
                  <div className="label">Аялал сонгох:</div>
                  <SelectInput
                     isLoading={isLoadingTrips}
                     value={tripId}
                     onChange={setTripId}
                     width="200px"
                     onlyInp
                     isClearable={false}
                     options={trips?.map((item) => ({ value: item._id, label: item?._source?.name })) ?? []}
                  />
               </StyledHead>
            }
            // manualSorting
            // sort={sort}
            // setSort={setSort}
         />
         {/* <Dialog width={500} title={props.name} open={select.isOpen && select?.type === 'show'} drawer onCancel={() => setSelect((prev) => ({ ...prev, isOpen: false }))}>
            <Schedules setSelect={setSelect} select={select} />
         </Dialog> */}
         <Dialog
            width={500}
            title={props.name}
            open={select.isOpen && select?.type !== 'show'}
            drawer={select?.type !== 'delete'}
            onCancel={() => setSelect((prev) => ({ ...prev, isOpen: false }))}
         >
            {select?.type !== 'delete' && <Action setSelect={setSelect} select={select} refetch={refetchTrips} />}
            {select?.type === 'delete' && <DeleteContent handle={() => mutate({ id: select?.data?.id })} modal={(e) => setSelect({ isOpen: e })} isLoading={updateLoading} useMutation />}
         </Dialog>
      </>
   )
}

const StyledHead = styled.div`
   display: flex;
   align-items: center;
   gap: 12px;
   .label {
      width: 160px;
   }
`

// const Schedules = ({ select, setSelect }) => {
//    const [range, setRange] = useState({
//       startDate: now.startOf('month').format('YYYY-MM-DD'),
//       endDate: now.endOf('month').format('YYYY-MM-DD'),
//    })
//    const { isLoading, data } = useQuery({
//       queryKey: [qKey.trip, range, select],
//       queryFn: () =>
//          request({
//             url: `${qKey.trip}-schedule`,
//             mainUrl: window.urls.product,
//             searchParams: {
//                tripId: select?.data?.id,
//                ...range,
//             },
//          }),
//    })

//    const handle = (isOpen, type, data) => {
//       setSelect({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
//    }

//    return (
//       <StyledSchdule>
//          <StyledFilter>
//             <DateFilterInp>
//                <DatePicker
//                   onlyInp={true}
//                   radiusfull
//                   sizes="sm"
//                   value={range?.startDate}
//                   name="startDate"
//                   onChange={(_, value) => setRange({ ...range, startDate: moment(value).format('YYYY-MM-DD') })}
//                   width={`100px`}
//                   hideClose
//                />
//                <BsArrowRight className="arrow" />
//                <DatePicker
//                   onlyInp={true}
//                   sizes="sm"
//                   radiusfull
//                   value={range?.endDate}
//                   onChange={(_, value) => setRange({ ...range, endDate: moment(value).format('YYYY-MM-DD') })}
//                   width={`100px`}
//                   hideClose
//                />
//             </DateFilterInp>
//          </StyledFilter>

//          <Table hideHead isScroll loading={isLoading} columns={columnDefSchedule} action={handle} data={data?.map((item) => ({ id: item?._id, ...item?._source })) ?? []} />
//       </StyledSchdule>
//    )
// }

export default index
// const StyledSchdule = styled.div`
//    //  align-items: center;
//    padding: 10px 25px;
// `
// const StyledFilter = styled.div`
//    display: flex;
//    align-items: center;
//    gap: 14px;
//    margin-bottom: 25px;
//    .filtered_button {
//       max-width: 200px;
//       width: max-content;
//       border-radius: 50px;
//       padding: 6px 10px;
//       border: 1px solid ${(props) => props.theme.borderColor};
//       background-color: ${(props) => props.theme.lightMainColor};
//       color: ${(props) => props.theme.mainColor};
//       position: relative;
//       display: flex;
//       align-items: center;
//       gap: 6px;
//       .custom_icon {
//          position: absolute;
//          right: -6px;
//          top: -40%;
//          opacity: 0;
//          scale: 0.5;
//          transition: all 0.2s ease;
//          cursor: pointer;
//          font-size: 20px;
//          color: red;
//          &:hover {
//             color: ${(props) => props.theme.dangerColor};
//          }
//       }
//       &:hover {
//          .custom_icon {
//             opacity: 1;
//             scale: 1;
//          }
//       }
//    }
//    .v2 {
//       cursor: pointer;
//       &:hover {
//          background-color: ${(props) => props.theme.bgHover};
//       }
//       svg {
//          font-size: 16px;
//       }
//    }
// `
// const DateFilterInp = styled.div`
//    display: flex;
//    align-items: center;
//    gap: 8px;
//    .custom_inp {
//       display: flex;
//       flex-direction: row;
//       align-items: center;
//       gap: 2px;
//       .label {
//          margin-bottom: 0;
//       }
//    }
//    .label {
//       border-bottom: none;
//       padding-bottom: 0px;
//       margin-bottom: 8px;
//    }
//    .arrow {
//       font-size: 36px;
//       color: ${(props) => props.theme.mainColor};
//    }
// `
// const columnDefSchedule = [
//    {
//       header: 'Эхлэх огноо',
//       accessorKey: 'startDate',
//       size: 50,
//       enableHiding: false,
//    },
//    {
//       header: 'Дуусах огноо',
//       accessorKey: 'endDate',
//       size: 50,
//       enableHiding: false,
//    },
// ]
const columnDef = [
   {
      header: 'Эхлэх огноо',
      accessorKey: 'startDate',
      enableHiding: false,
   },
   {
      header: 'Дуусах огноо',
      accessorKey: 'endDate',
      enableHiding: false,
   },
   {
      header: 'Боломжит суудал',
      accessorKey: 'slots',
   },
   {
      header: 'Үлдсэн суудал',
      accessorKey: 'remainingSlots',
   },
]

// const Actionstyle = styled.div`
//    display: flex;
//    align-items: center;
//    justify-content: start;
//    gap: 8px;
//    opacity: 0;
//    .action {
//       width: 34px;
//       height: 34px;
//       border-radius: 50%;
//       border: 1px solid ${(props) => props.theme.borderColor};
//       background-color: ${(props) => props.theme.boxBackground};
//       cursor: pointer;
//       display: grid;
//       place-items: center;
//       svg {
//          transition: all 0.2s ease;
//          // color: ${(props) => props.theme.lightTextColor};
//          color: ${(props) => props.theme.mainColor};
//          font-size: 16px;
//       }
//       &:hover {
//          background-color: ${(props) => props.theme.mainColor};
//          svg {
//             transform: scale(1.1);
//             color: #fff;
//          }
//       }
//    }
// `
