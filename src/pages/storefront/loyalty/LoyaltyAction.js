import React, { useState } from 'react'
import { WrapperBox } from 'utils/elements/Styles'
import { Button, TagActive, Table, Dialog, Tabs } from 'components/custom'
import { useParams, useNavigate } from 'react-router-dom'
import { Settings } from 'components/svgs/menu' // Monitoring
import styled from 'styled-components'
import ActionCards from './ActionCards'
import MainConfigAction, { getRefConfig, rewardType } from './MainConfigAction'
import { useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import { CgDetailsMore } from 'react-icons/cg'
import Transaction, { convertSort, items } from './Transaction'
import { initialAction } from 'utils/config/enums'
import { RiUser3Line } from 'react-icons/ri'
import UserSelect from './UserSelect'
import RouteHeader from 'components/RouteHeader'

const defaultpag = { pageSize: 10, pageIndex: 0 }

const initialSort = { id: 'created_at', desc: true }

const tabItems = [{ key: 'users', label: 'Хэрэглэгчид' }, ...items]

const LoyaltyAction = ({ props, earnData, refetch }) => {
   //earnData
   const navigate = useNavigate()
   const { storeid } = useParams()
   const [isOpen, setIsOpen] = useState(false)
   const [select, setSelect] = useState(initialAction)
   const [selectUser, setSelectUser] = useState(false)
   const [sort, setSort] = useState([initialSort])
   const [pagination, setPagination] = useState(defaultpag)
   const [currentTab, setCurrentTab] = useState('users')
   // const [search, setSearch] = useState('gang')

   // const { data: earnData, refetch } = useQuery({
   //    queryKey: ['loyalty-config/earn/id', typeid],
   //    queryFn: () =>
   //       request({
   //          mainUrl: window.urls.order,
   //          url: `loyalty-config/earn/id/${typeid}`,
   //       }),
   // })

   const {
      data: userList,
      isLoading,
      refetch: usersRefetch,
      isRefetching
   } = useQuery({
      queryKey: ['wallet/list', { ...pagination, ...sort }], //, search: search
      queryFn: () =>
         request({
            fullResponse: true,
            mainUrl: window.urls.order,
            url: 'loyalty-txn/wallet/list',
            searchParams: { size: pagination?.pageSize, page: pagination?.pageIndex + 1, ...convertSort(sort) }, //search: search,
         }),
      onSuccess: (resdata) => {
         if (resdata) {
            setPagination({ pageSize: resdata.meta?.size, pageIndex: resdata.meta?.page - 1, total: resdata.meta?.itemCount })
         }
      },
   })

   const { data } = getRefConfig()

   return (
      <>
         <RouteHeader
            height="80px"
            data={[
               { title: props?.headerAsset?.name, onClick: () => navigate(`/webspaces/${storeid}/customers`) },
               // { title: 'Лояалти жагсаалт', onClick: () => navigate(`/webspaces/${storeid}/customers/loyalty`) },
               {
                  title: 'Лояалти хөтөлбөр',
                  isActive: true,
               },
            ]}
            rightAction={
               <>
                  <Button onClick={() => setSelectUser(true)} icon={<RiUser3Line />} fullradius variant="secondary">
                     Хэрэглэгч оруулах
                  </Button>
                  <Button onClick={() => navigate(`controller`)} icon={<Settings />} fullradius>
                     Хөтөлбөрийн удирдлага
                  </Button>
                  {/* <Button onClick={() => setIsOpen(true)} icon={<Settings />} fullradius>
                     Хөтөлбөрийн удирдлага
                  </Button> */}
               </>
            }
         />

         <Dialog padding="10px 25px 25px 25px" width={800} title="Хэрэглэгч сонгох" open={selectUser} onCancel={() => setSelectUser(false)}>
            <UserSelect
               onSuccess={() => {
                  usersRefetch()
                  setSelectUser(false)
                  
               }}
            />
         </Dialog>

         <Dialog
            padding="10px 25px 25px 25px"
            width={900}
            title={select?.data?.user?.email + ' - ' + 'Онооны гүйлгээний түүх'}
            open={select.isOpen}
            onCancel={() => setSelect({ isOpen: false })}
         >
            <Transaction select={select} />
         </Dialog>

         <Dialog width={700} title="Лояалти хөтөлбөрийн тохиргоо" open={isOpen} onCancel={() => setIsOpen(false)}>
            <MainConfigAction
               earnData={earnData}
               onSuccessed={() => {
                  setIsOpen(false)
                  refetch()
               }}
            />
         </Dialog>

         <WrapperBox padding="0px" margin="0px 0px 26px 0px">
            <StyledCard>
               <div className="title_section">
                  <span className="title">Хөтөлбөрийн тойм</span>
                  {/* <Button onClick={() => navigate('1')} sizes="sm" fullradius variant="secondary">
                     Удирдлага <BsArrowRight />
                  </Button> */}
               </div>
               <div className="row">
                  <div className="items">
                     <div className="field">Дүрэмний төрөл</div>
                     <div className="value">{data?.find((item) => item.condition_type === earnData?.condition_type)?.label}</div>
                  </div>
                  <div className="items">
                     <div className="field">Онооны төрөл</div>
                     <div className="value">{rewardType?.find((item) => item.value === earnData?.reward_type)?.label}</div>
                  </div>
                  <div className="items">
                     <div className="field"> {earnData?.reward_type === 'rate' ? `Бодох хувь` : `Авах оноо`} </div>
                     <div className="value">
                        {earnData?.reward_amount} {earnData?.reward_type === 'rate' ? `%` : ''}
                     </div>
                  </div>
                  <div className="items">
                     <div className="field">Төлөв</div>
                     <div className="value">
                        <TagActive isActive={earnData?.is_active ? 'active' : ''}>{earnData?.is_active ? `Асаалттай` : `Хаалттай`}</TagActive>
                     </div>
                  </div>
               </div>
            </StyledCard>
         </WrapperBox>

         {earnData && <ActionCards earnData={earnData} />}

         <Tabs className="tab" items={tabItems} activeKey={currentTab} onChange={setCurrentTab} />
         {currentTab === 'users' ? (
            <Table
               additionalBtn={({ data }) => {
                  return (
                     <div onClick={() => setSelect({ isOpen: true, data: data })} className="action">
                        <CgDetailsMore />
                     </div>
                  )
               }}
               action={(cond, type, data) => setSelect({ isOpen: cond, type: type, data: data })}
               hideHead
               hideAction
               loading={isLoading}
               columns={columnDef}
               data={userList?.data?.filter((item) => !!item?.user) ?? []}
               manualPagination
               pagination={pagination}
               setPagination={setPagination}
               manualSorting
               sort={sort}
               setSort={setSort}
               // searchValue={search}
               // setSearch={setSearch}
            />
         ) : (
            <Transaction isRefetching={isRefetching} userList={userList?.data} transType={currentTab} />
         )}
      </>
   )
}

export default LoyaltyAction

const columnDef = [
   {
      header: 'Хэрэглэгчийн э-мэйл',
      accessorKey: 'user.email',
   },
   {
      header: 'Утасны дугаар',
      accessorKey: 'user.phoneNumber',
   },
   {
      header: 'Оноо',
      accessorKey: 'balance',
   },
   {
      header: 'Барилт хийгдсэн оноо',
      accessorKey: 'on_hold',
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
