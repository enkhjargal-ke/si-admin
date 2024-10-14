import { useMutation, useQuery } from '@tanstack/react-query'
import { Dialog, Table, TagActive } from 'components/custom'
import Header from 'components/layouts/Header'
import React, { useState } from 'react'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
import Action from './Action'
import moment from 'moment'
import styled from 'styled-components'
// import { IoMdCloseCircle } from 'react-icons/io'
import { permissionKey } from 'components/PermissionWrapper'
import { SlPencil } from 'react-icons/sl'
import { GoTrash } from 'react-icons/go'
import messageAlert from 'utils/MessageAlert'
import DeleteContent from 'components/DeleteContent'
import ActionStatus from './components/ActionStatus'
import { PiEyeLight } from 'react-icons/pi'
import Show from './components/Show'
import { CommaPrice } from 'utils/CellRenders'

const initialSort = { id: 'created_at', desc: true }
const defaultpag = { pageSize: 10, pageIndex: 0 }
// const now = moment()
function index(props) {
   const [select, setSelect] = useState({ isOpen: false, type: 'add', data: {} })
   const [selectStatus, setSelectStatus] = useState({ isOpen: false, id: '' })
   const [pagination, setPagination] = useState(defaultpag)

   //  const [filters, setFilters] = useState({})
   const [sort, setSort] = useState([initialSort])
   //  const [range, setRange] = useState({
   //     start: now.startOf('month').format('YYYY-MM-DD'),
   //     end: now.endOf('month').format('YYYY-MM-DD'),
   //  })
   //  const [isOpen, setIsOpen] = useState(false)

   const { isLoading, refetch, data } = useQuery({
      queryKey: [`${qKey.trip}-booking`, pagination, sort],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: `${qKey.trip}-booking`,
            method: 'get',
            fullResponse: true,
            searchParams: {
               ...convertSort(sort),
               size: pagination?.pageSize,
               page: pagination?.pageIndex + 1,
            },
         }),
      onSuccess: (resdata) => {
         if (resdata) {
            setPagination((prev) => ({ ...prev, total: resdata.meta?.itemCount }))
         }
      },
   })

   const { mutate: mutateDelete, isLoading: updateLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            method: 'put',
            url: `${qKey.trip}-booking/${body.id}`,
            body: {
               status: 'cancelled',
            },
         }),
      onSuccess: () => {
         setSelect({ isOpen: false, id: '', type: '' })
         messageAlert('Хүсэлт амжилттай')
         refetch()
         // if (pagination.pageIndex > 0) {
         //    setPagination(defaultpag)
         //    return
         // }
      },
   })
   const rowAction = (name, condition, id) => {
      if (name === 'action') {
         setSelect({ isOpen: true, type: condition, id })
      } else if (name === 'status') {
         setSelectStatus({ isOpen: true, id })
      }
   }

   function convertSort(sortData) {
      if (sortData?.[0]) {
         return { sort: `${sortData?.[0].id}:${sortData?.[0].desc ? `desc` : `asc`}` }
      }
      return {}
   }
   //  function convertSort(sortData) {
   //     if (sortData?.[0]) {
   //        return { sort: `${sortData?.[0].id}:${sortData?.[0].desc ? `desc` : `asc`}` }
   //     }
   //     return {}
   //  }

   //  const renderFilters = () => {
   //     return Object.keys(filters).map((item, index) => {
   //        return (
   //           <div className="filtered_button" key={index}>
   //              {filterAsset[item]?.find((element) => element.value === filters[item])?.label}
   //              <IoMdCloseCircle
   //                 onClick={() => {
   //                    delete filters[item]
   //                    setFilters({ ...filters }) // Update the filters state
   //                 }}
   //                 className="custom_icon"
   //              />
   //           </div>
   //        )
   //     })
   //  }

   //  const filterAsset = {
   //     // room_type_id: roomTypeData?.map((item) => ({ value: item._id, label: item?._source?.name })) ?? [],
   //  }

   return (
      <>
         <Header  protectedKey={permissionKey.trip_create} headerAsset={props?.headerAsset} title={props.name} onClick={() => setSelect({ isOpen: true, type: 'add' })} btntext="Захиалга үүсгэх" />
         <Table
            isScroll
            loading={isLoading}
            columns={columnDef}
            // headAction={
            //    <StyledFilter>
            //       {renderFilters()}
            //       {Object.keys(filters)?.length > 2 && (
            //          <div onClick={() => setFilters({})} className="filtered_button v2">
            //             <IoMdCloseCircle /> Цэвэрлэх
            //          </div>
            //       )}

            //       <DateFilterInp>
            //          <DatePicker
            //             onlyInp={true}
            //             radiusfull
            //             sizes="sm"
            //             value={range?.start}
            //             name="start"
            //             onChange={(_, value) => setRange({ ...range, start: moment(value).format('YYYY-MM-DD') })}
            //             width={`100px`}
            //             hideClose
            //          />
            //          <BsArrowRight className="arrow" />
            //          <DatePicker
            //             onlyInp={true}
            //             sizes="sm"
            //             radiusfull
            //             value={range?.end}
            //             onChange={(_, value) => setRange({ ...range, end: moment(value).format('YYYY-MM-DD') })}
            //             width={`100px`}
            //             hideClose
            //          />
            //       </DateFilterInp>

            //       <Button sizes="sm" variant="default" fullradius onClick={() => setIsOpen(true)} className="action" icon={<LuListFilter />}>
            //          Шүүх
            //       </Button>
            //    </StyledFilter>
            // }
            data={data?.data?.map((item) => ({ ...item, rowAction })) ?? []}
            manualPagination
            pagination={pagination}
            setPagination={setPagination}
            manualSorting
            sort={sort}
            setSort={setSort}
            hideAction
         />

         <Dialog
            title={`Захиалга ${select?.type === 'add' ? 'үүсгэх' : select?.type === 'edit' ? 'засах' : select?.type === 'show' ? 'дэлгэрэнгүй' : 'цуцлах'}`}
            width={select?.type === 'add' || select?.type === 'edit' ? 800 : 600}
            open={select.isOpen}
            onCancel={(e) => setSelect((prev) => ({ ...prev, isOpen: e }))}
         >
            {(select?.type === 'add' || select?.type === 'edit') && <Action select={select} setSelect={setSelect} refetch={refetch} />}
            {select?.type === 'show' && <Show selected={select} />}
            {select?.type === 'delete' && (
               <DeleteContent
                  //    protectedKey={permissionKey.ecom_product_delete}
                  handle={() => mutateDelete({ id: select?.id })}
                  modal={(e) => setSelect({ id: '', isOpen: e })}
                  isLoading={updateLoading}
                  useMutation
               />
            )}
         </Dialog>
         <Dialog title={`Төлөв өөрчлөх`} width={800} open={selectStatus.isOpen} onCancel={(e) => setSelectStatus((prev) => ({ ...prev, isOpen: e }))}>
            <ActionStatus select={selectStatus} setSelect={setSelectStatus} refetch={refetch} />
         </Dialog>
      </>
   )
}

export default index
const columnDef = [
   {
      header: 'Хэрэглэгчийн нэр',
      accessorKey: 'user_name',
   },
   {
      header: 'Захиалгын дугаар',
      accessorKey: 'order_number',
      enableHiding: false,
   },
   {
      header: 'Утасны дугаар',
      accessorKey: 'user_phone',
      enableHiding: false,
   },
   {
      header: 'Аялалын эхлэх өдөр',
      accessorKey: 'start_date',
      enableHiding: false,
      cell: ({ getValue }) => moment(getValue()).format('YYYY-MM-DD'),
   },
   {
      header: 'Аялалын дуусах өдөр',
      accessorKey: 'end_date',
      enableHiding: false,
      cell: ({ getValue }) => moment(getValue()).format('YYYY-MM-DD'),
   },

   {
      header: 'Төлөв',
      accessorKey: 'status',
      cell: ({ row, getValue }) => (
         <StatusWrapper>
            <TagActive isActive={getValue() === 'success' ? true : false}>{getValue()}</TagActive>
            {getValue() !== 'canceled' && (
               <Actionstyle className="table_actions">
                  <div onClick={() => row.original?.rowAction('status', 'edit', row?.original?.id)} className="action">
                     <SlPencil />
                  </div>
               </Actionstyle>
            )}
         </StatusWrapper>
      ),
   },
   {
      header: 'Захиалгын дүн',
      accessorKey: 'pmnt_full_amount',
      cell: ({ getValue }) => `₮${CommaPrice(getValue())}`,
   },
   {
      header: 'Төлбөрийн төлөв',
      accessorKey: 'is_paid',
      enableSorting: false,
      cell: ({ row }) => (
         <TagActive isActive={row?.original?.reservation_id?.is_paid ? true : false}>{row?.original?.reservation_id?.is_paid ? 'Төлбөр төлөгдсөн' : 'Хүлээгдэж буй'}</TagActive>
      ),
   },
   {
      header: 'Суваг',
      accessorKey: 'channel',
      enableHiding: false,
      // cell: ({ row }) => (row?.original?.reservation_id?.channel === null ? 'admin' : row?.original?.reservation_id?.channel),
   },
   {
      header: 'Үүсгэсэн огноо',
      accessorKey: 'created_at',
      cell: ({ getValue }) => moment(getValue()).format('YYYY-MM-DD / HH:mm'),
   },

   {
      header: '',
      accessorKey: 'action',
      size: 150,
      enableSorting: false,
      cell: ({ row }) => {
         return (
            row.original?.status !== 'canceled' && (
               <Actionstyle className="table_actions">
                  <div className="action" onClick={() => row.original?.rowAction('action', 'show', row?.original?.id)}>
                     <PiEyeLight />
                  </div>
                  {/* <div className="action" onClick={() => row.original?.rowAction('action', 'edit', row?.original?.id)}>
                     <SlPencil />
                  </div> */}
                  <div className="action" onClick={() => row.original?.rowAction('action', 'delete', row?.original?.id)}>
                     <GoTrash />
                  </div>
               </Actionstyle>
            )
         )
      },
   },
]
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
// const StyledFilter = styled.div`
//    display: flex;
//    align-items: center;
//    gap: 14px;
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
const StatusWrapper = styled.div`
   display: flex;
   gap: 12px;
`
const Actionstyle = styled.div`
   display: flex;
   align-items: center;
   justify-content: center;
   gap: 8px;
   opacity: 0;
   .action {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 1px solid ${(props) => props.theme.borderColor};
      background-color: ${(props) => props.theme.boxBackground};
      cursor: pointer;
      display: grid;
      place-items: center;
      svg {
         transition: all 0.2s ease;
         // color: ${(props) => props.theme.lightTextColor};
         color: ${(props) => props.theme.mainColor};
         font-size: 16px;
      }
      &:hover {
         background-color: ${(props) => props.theme.mainColor};
         svg {
            transform: scale(1.1);
            color: #fff;
         }
      }
   }
`
