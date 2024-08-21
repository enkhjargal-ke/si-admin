import React, { useState, useRef, useMemo } from 'react'
import styled from 'styled-components'
import { Popover, Skeleton, Dialog } from 'components/custom'
import { useQuery } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
import Label from '../component/Label'
import { WrapperBox } from 'utils/elements/Styles'
import { StyledTrigger, StyledSelect } from '../component/Styles'
import CategoryAction from '../category/Action'
import { useController } from 'react-hook-form'
import { SlArrowDown } from 'react-icons/sl'
import { initialAction } from 'utils/config/enums'
import { MdOutlineKeyboardArrowRight } from 'react-icons/md'
import { ParentPath } from '../category/Action'
import AddTextButton from 'pages/storefront/products/component/AddTextButton'
import { EmptySm } from 'components/EmptyState'
import { CgClose } from 'react-icons/cg'

const SelectCategory = ({ name, control, isUpdate, fromFilter }) => {
   const refs = useRef()
   const [select, setSelect] = useState(initialAction)
   const [headNav, setHeadNav] = useState({ id: '0' })
   const [popover, setPopover] = useState(false)

   const {
      field,
      fieldState: { error },
   } = useController({ name, control, rules: { required: 'Ангилалаа сонгоно уу' } })

   const { data, isSuccess, isLoading, isRefetching } = useQuery({
      queryKey: [`${qKey.bookingCategory}/catlist/search`, `${headNav?.id}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'services/catlist/search',
            method: 'post',
            body: {
               parentId: headNav?.id,
               sort: {
                  field: 'createdAt',
                  order: 'desc',
               },
            },
         }),
   })
   const { data: findSelected, isSuccess: successSelect } = useQuery({
      enabled: field.value === '' ? false : true,
      queryKey: [`${qKey.bookingCategory}/find`, field.value],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `services/category/${field.value}`,
         }),
   })
   const {
      data: dataOne,
      isSuccess: successOfOne,
      isFetching,
   } = useQuery({
      enabled: Boolean(headNav?.id) && headNav?.id !== '0',
      queryKey: [`${qKey.bookingCategory}/one`, `${headNav?.id}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `services/category/${headNav?.id}`,
         }),
   })
   const renderData = useMemo(() => {
      return data?.data ?? []
   }, [isSuccess, isRefetching, successOfOne])

   useQuery({
      enabled: isUpdate && Boolean(field.value),
      queryKey: [`${qKey.bookingCategory}/setDefault`, `${field.value}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `services/category/${field.value}`,
         }),
      onSuccess: (resdata) => {
         setHeadNav({ id: resdata?._source?.parent_id })
      },
   })

   const catPats = useMemo(() => {
      return {
         headNav: findSelected?._source?.parent_cat ?? [],
         parentCat: { name: findSelected?._source?.name },
      }
   }, [successSelect])
   // product iin update deer shuud item aa olj orj irj baival duusaa
   return (
      <StyledSelectSearch fromFilter={fromFilter ? `true` : ``}>
         <Label title="Ангилал" required action={<AddTextButton size="sm" padding="3px 10px" onClick={() => setSelect({ isOpen: true, type: 'add' })} text="Ангилал нэмэх" />} />

         <Popover
            open={popover}
            onOpenChange={setPopover}
            content={
               <StyledSelect width={refs?.current?.offsetWidth}>
                  {headNav?.id !== '0' && (
                     <ParentPath
                        withSelect={dataOne?._source?.name}
                        headNav={[...(dataOne?._source?.path_list_name ?? [])]}
                        onClick={() => setHeadNav({ id: dataOne?._source?.parent_id })}
                        parentCat={{ ...dataOne?._source, id: dataOne?._id }}
                     />
                  )}

                  <div className="items">
                     {isLoading || isFetching ? (
                        <Skeleton width="100%" height="34px" range={4} styles={'margin-bottom:10px;'} />
                     ) : renderData?.length === 0 ? (
                        <EmptySm />
                     ) : (
                        renderData.map((item, ind) => {
                           return (
                              <div key={ind} className="item_parent">
                                 <div onClick={() => (field.onChange(item._id), setPopover(false))} className={`item_cat one_line ${item?._id === field.value ? `active_item` : ``} `}>
                                    {item?._source?.name}
                                    {/* {field.value} */}
                                 </div>

                                 {item?._source?.children?.data?.length > 0 ? (
                                    <div onClick={() => setHeadNav({ id: item._id })} className="arrow">
                                       <MdOutlineKeyboardArrowRight /> <div className="count">{item?._source?.children?.data?.length}</div>
                                    </div>
                                 ) : (
                                    <div />
                                 )}
                              </div>
                           )
                        })
                     )}
                  </div>
               </StyledSelect>
            }
         >
            <StyledTrigger witherror={error?.message ?? ''} type="button" ref={refs} className={`select_input`}>
               <span className={`text ${field.value ? `` : `holder`}`}>{findSelected?._source?.name ?? `Ангилал сонгох..`}</span>

               {field.value ? (
                  <StyledClose onClick={() => field.onChange('')}>
                     <CgClose />
                  </StyledClose>
               ) : (
                  <SlArrowDown />
               )}
            </StyledTrigger>
         </Popover>

         <div className="custom_path">{catPats.headNav?.length > 0 ? <ParentPath {...catPats} /> : ''}</div>

         {/* <AddTextButton onClick={() => setSelect({ isOpen: true, type: 'add' })} text="Ангилал нэмэх" /> */}

         <Dialog drawer title="Ангилал" open={select.isOpen} onCancel={(e) => setSelect({ isOpen: e })}>
            <CategoryAction {...{ setSelect, select }} />
         </Dialog>
      </StyledSelectSearch>
   )
}

export default SelectCategory

const StyledClose = styled.button`
   background-color: ${(props) => props.theme.bgHover};
   border-radius: 50%;
   height: auto;
   aspect-ratio: 1/1;
   padding: 5px;
   display: grid;
   place-items: center;
   border: 1px solid ${(props) => props.theme.borderColor};
   &:hover {
      background-color: ${(props) => props.theme.mainColor};
      svg {
         color: #fff;
      }
   }
   svg {
      font-size: 14px;
   }
`
const StyledSelectSearch = styled(WrapperBox)`
   padding: 25px;
   border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
   padding-bottom: 15px;
   ${(props) => (props.fromFilter ? `box-shadow:none;` : ``)}
   .custom_path {
      opacity: 0.7;
      user-select: none;
      .path_header {
         padding: 0px;
         padding-top: 6px;
         margin-bottom: 10px;
         border-bottom: 0px;
         gap: 5px;
         .list_item {
            font-size: 11px;
            cursor: initial;
            &:hover {
               color: ${(props) => props.theme.lightTextColor};
            }
         }
      }
   }
   .select_input {
      margin: 10px 0px;
      height: 38px;
   }
`

// const category = [{ label: 'Гутал' }, { label: 'Хувцас' }, { label: 'Гэр ахуй' }, { label: 'Цахилгаан хэрэгсэл' }, { label: 'Хоол, Хүнс' }];
