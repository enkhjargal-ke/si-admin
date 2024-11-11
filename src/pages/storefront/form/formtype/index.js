import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import Header from 'components/layouts/Header'
import styled from 'styled-components'
import { Skeleton, StyledSelectBody, StyledCard, BorderLeft, TopBorder } from '../components/Styles'
import { BsDatabase } from 'react-icons/bs'
import { PiDotsSixVerticalBold } from 'react-icons/pi'
import { IoCopyOutline, IoClose } from 'react-icons/io5'
import { RxPlus } from 'react-icons/rx'
import { qKey } from 'utils/config/queryKeys'
import { Switch, Button, Dialog } from 'components/custom'
import request, { useReFetch } from 'utils/request'
import { useParams, useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { useGetFT } from 'utils/hooks/useQueries'
import { BsTrash3 } from 'react-icons/bs'
import SelectWithIcon from 'components/SelectWithIcon'
import { columns, StyledItem, selectTypes, ftAssets } from '../components/SelectItems'
import { Properties } from 'pages/storefront/products/container'
import { WrapperBox } from 'utils/elements/Styles'
import { Sortable, SortableDragHandle, SortableItem } from 'components/custom/Sortable'

import DeleteContent from 'components/DeleteContent'

const initialchoice = { value: 'Сонголт 1', label: 'Сонголт 1', focus: true }
const initial = { title: '', description: '', properties: {} }
const initalcard = { label: '', type: 'stringInput', required: false, order: 0, focus: true, choice: [initialchoice] }
// const = [ 'active', 'inactive', 'exceeded', 'expired' ]

const chAction = (length) => {
   return { value: `Сонголт ${length + 1}`, label: `Сонголт ${length + 1}`, focus: true }
}
// custom states = [ 'focus', delete, error, errMessage ]
const Forms = () => {
   const navigate = useNavigate()
   const { typeid, storeid } = useParams()
   // const isNew = typeid === 'new'
   const [confirm, setConfirm] = useState({ isOpen: false })
   const [cardlist, setCardlist] = useState([])
   const {
      watch,
      register,
      formState: { errors },
      setValue,
      handleSubmit,
      reset,
      setError,
      clearErrors,
   } = useForm({ defaultValues: initial })

   const setdata = (title, result) => {
      title.forEach((_, index) => {
         let str = title.slice(0, index + 1)
         setTimeout(() => {
            setValue('title', str.join(''))
         }, index * 70)
      })
      if (result?._source?.fields?.length > 0) {
         setCardlist(
            result?._source?.fields
               .map((item, index) => (index === 0 ? { ...item, focus: true } : item))
               ?.sort((a, b) => a?.order - b?.order)
               ?.map((item, index) => ({ ...item, order: index + 1 }))
         )
         return
      }
      //only when fields length zero
      setTimeout(() => setCardlist([initalcard]), 500)
   }

   const { isLoading: loading } = useGetFT({
      qId: typeid,
      options: {
         onSuccess: (resdata) => {
            reset({ _id: resdata._id, description: resdata?._source?.description, properties: resdata?._source?.properties })
            setdata(resdata?._source?.title?.split(''), resdata)
         },
      },
   })
   // .[getDefaultLang()]

   const mainState = watch()

   const { isLoading, mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/form${body.url}`,
            body: body.data,
            method: body.method,
         }),
      onSuccess: () => {
         useReFetch(qKey.ft)
      },
   })

   const saveAction = (data) => {
      const withError = cardlist
         ?.map((item) => {
            if (!item.label || item.label === '') {
               if (selectTypes.includes(item.type) || item.key || cardlist.length === 1) {
                  return { ...item, focus: true, error: true } // only work on selecttype && with key
               } else {
                  return { ...item, delete: true, focus: false, error: false }
               }
            } else {
               return { ...item, focus: false, error: false }
            }
         })
         .filter((item) => !item.delete)

      const countErr = withError.filter((item) => item.error)

      if (countErr.length > 0) {
         setCardlist(withError)
         return
      }

      const bodyData = { ...data, onlyAuth: false, status: 'active', fields: withError?.map((item, index) => ({ ...item, order: index + 1 })) }

      mutate({ url: '/full', method: 'patch', data: bodyData }, { onSuccess: () => navigate(`/webspaces/${storeid}/form`) })
   }

   const rowDelete = (key) => {
      setCardlist((prev) =>
         prev.map((item, ind) => (key !== ind ? (prev.length === 2 ? { ...item, focus: true } : item) : { ...item, closed: true }))?.map((item, index) => ({ ...item, order: index + 1 }))
      )
      setTimeout(() => setCardlist((prev) => prev.filter((_, ind) => key !== ind)), 290)
   }

   const deleteAction = (type, key) => {
      if (type === 'row') {
         rowDelete(key)
         setConfirm({ isOpen: false })
         return
      }
      mutate({ url: `?id=${typeid}`, method: 'delete', data: {} }, { onSuccess: () => navigate(`/webspaces/${storeid}/form`) })
      setConfirm({ isOpen: false })
   }

   const onChange = (name, value /* type */) => {
      // if (type === 'select') {
      //    return;
      // }
      setValue(name, value)
   }

   const onChangeContent = (name, value, key) => {
      if (name === 'delete') return rowDelete(key)

      setCardlist(
         (prev) =>
            // prev.map((item, ind) => (key === ind ? { ...item, [name]: value, choice: selectType ? initialchoice : [] } : item))
            prev.map((item, ind) => (key === ind ? { ...item, [name]: value } : item))
         // error: value === '' ? true : false,
      )
   }

   const Actions = (type, data) => {
      if (!mainState.title || mainState.title === '') {
         setError('title', { message: 'Гарчиг оруулна уу' }, { shouldFocus: true })
         return
      }
      clearErrors()
      setCardlist((prev) => [...prev.map((item) => ({ ...item, focus: false })), type === 'add' ? initalcard : data]?.map((item, index) => ({ ...item, order: index + 1 })))
   }

   const onFocusCard = (index) => {
      setCardlist((prev) => prev.map((item, ind) => ({ ...item, error: false, focus: index === ind })))
   }

   const selectOnChange = (value, index, parentIndex, type) => {
      const btype = type === 'blur'
      setCardlist((prev) =>
         prev.map((item, ind) =>
            parentIndex === ind
               ? {
                    ...item,
                    choice: item.choice.map((choiceitem, inds) => {
                       if (inds === index) {
                          return btype && value === '' ? chAction(inds) : { value: value, label: value }
                       } else {
                          return choiceitem
                       }
                    }),
                 }
               : item
         )
      )
   }

   const checkKeyDown = (e) => {
      if (e.key === 'Enter') e.preventDefault()
   }

   const Buttons = () => {
      return (
         <>
            <Button variant="default" loading={isLoading} onClick={() => setConfirm({ isOpen: true })} icon={<BsTrash3 />} />
            <Button variant="default" onClick={() => Actions('add')} icon={<RxPlus />}>
               Талбар нэмэх
            </Button>
         </>
      )
   }

   return (
      <Container>
         <form form="submit" onSubmit={handleSubmit(saveAction)} onKeyDown={(e) => checkKeyDown(e)} className="form_container">
            <Header className="header_v2" isLoading={isLoading} headAction={<Buttons />} Icon={BsDatabase} btntext="Хадгалах" htmlType="submit" />
            <div className="form_parent">
               <div className="card_sector">
                  {loading ? (
                     <Skeleton />
                  ) : (
                     <>
                        <StyledCard className="form_header">
                           <TopBorder />
                           <div className="title">
                              <StyledInput>
                                 <div className={`input_par ${errors?.title?.message ? `error` : ``}`}>
                                    <input
                                       {...register('title', {
                                          required: 'Нэр ээ оруулна уу',
                                          maxLength: {
                                             value: 20,
                                             message: 'Үсэгний урт 20-аас ихгүй байх',
                                          },
                                          minLength: {
                                             value: 3,
                                             message: 'Үсэгний урт 3-аас багагүй байх',
                                          },
                                       })}
                                       value={mainState?.title ?? ''}
                                       onChange={(e) => onChange(e.target.name, e.target.value)}
                                       autoFocus={!mainState?.title || mainState?.title === ''}
                                       // onFocus={isNew ? e=> e.target.select() : null}
                                       placeholder="Гарчиг"
                                    />
                                    <div className="line" />
                                 </div>
                                 <div className="error_message">{errors?.title?.message} </div>
                              </StyledInput>
                           </div>
                           <div className="description">
                              <StyledInput>
                                 <div className="input_par">
                                    <input
                                       {...register('description', { required: false })}
                                       value={mainState.description}
                                       onChange={(e) => onChange(e.target.name, e.target.value)}
                                       placeholder="Нэмэлт тайлбар"
                                    />
                                    <div className="line" />
                                 </div>
                              </StyledInput>
                           </div>
                        </StyledCard>

                        <Sortable
                           value={cardlist.map((item, index) => ({ ...item, id: index+1 }))}
                           onMove={({ activeIndex, overIndex }) => {
                              setCardlist((prev) => {
                                 const sortedArray = prev?.map((element, index) => ({
                                    ...element,
                                    // order: index+1 === overIndex ? activeIndex : index+1 === activeIndex ? overIndex : index+1,
                                    order: index === overIndex ? activeIndex : index === activeIndex ? overIndex : index,
                                 }))
                                 return sortedArray
                              })
                           }}
                           // overlay={
                           //    <StyledDragGhost>
                           //       <Skeleton className="h-8 w-8 rounded-sm" />
                           //       <Skeleton className="h-11 w-full rounded-sm" />
                           //       <Skeleton className="size-8 shrink-0 rounded-sm" />
                           //       {/* <Skeleton className="size-8 shrink-0 rounded-sm" /> */}
                           //    </StyledDragGhost>
                           // }
                        >
                           {cardlist
                              ?.sort((a, b) => a.order - b.order)
                              .map((item, index) => {
                                 const findedCol = columns(ftAssets)?.find((el) => el.value === item.type)
                                 const isFocus = item.focus && cardlist.length > 1
                                 return (
                                    // <QueueAnimate key={index}>
                                    <SortableItem
                                       key={index}
                                       value={index + 1}
                                       className="dragable_content"
                                       // asChild
                                    >
                                       <SortableDragHandle className="drag_button">
                                          <PiDotsSixVerticalBold />
                                       </SortableDragHandle>
                                       <StyledCard
                                          onFocusCapture={() => onFocusCard(index)}
                                          onClick={() => (item.focus ? false : onFocusCard(index))}
                                          // key={index}
                                          // data-state={item.closed ? 'closed' : 'open'}
                                          data-focused={item.focus ? 'true' : 'false'}
                                          className="content_card"
                                       >
                                          <div className="header_card">
                                             <div className="title">
                                                {item.focus ? (
                                                   <InputComponent item={item} onChangeContent={onChangeContent} index={index} />
                                                ) : (
                                                   <div className="text">
                                                      {item.label}
                                                      {item.required && <span className="req">*</span>}
                                                   </div>
                                                )}
                                             </div>
                                             <div className="action">
                                                {item.focus && (
                                                   <SelectWithIcon
                                                      onValueChange={(value) => onChangeContent('type', value, index)}
                                                      isGroup
                                                      defaultValues={item.type}
                                                      value={item.type}
                                                      disabled={!!item.key}
                                                      options={columns(ftAssets)}
                                                   />
                                                )}
                                             </div>
                                          </div>

                                          <div className="content_parent">
                                             {findedCol.group === 'select' ? (
                                                <StyledSelectBody>
                                                   {item.choice.map((el, ind) => {
                                                      return (
                                                         <div className="choice_items" key={ind}>
                                                            <div className="tag_svg">{findedCol?.icon}</div>
                                                            <StyledInput className="styled_input">
                                                               <div className={`input_par ${item.focus ? `` : `blurred`} `}>
                                                                  <input
                                                                     name="label" // must be label
                                                                     autoFocus={item.focus && el.focus}
                                                                     onFocus={(e) => e.target.select()}
                                                                     value={el.label} // must be label
                                                                     onChange={(e) => selectOnChange(e.target.value, ind, index)}
                                                                     onBlur={(e) => selectOnChange(e.target.value, ind, index, 'blur')}
                                                                     placeholder="Гарчиг"
                                                                  />
                                                                  <div className="line" />
                                                               </div>
                                                            </StyledInput>

                                                            {item.focus && (
                                                               <Button
                                                                  disabled={item.choice?.length < 2}
                                                                  onClick={() =>
                                                                     setCardlist((prev) =>
                                                                        prev.map((item, inds) => (inds === index ? { ...item, choice: item.choice.filter((_, keys) => keys !== ind) } : item))
                                                                     )
                                                                  }
                                                                  className={`close_button ${item.choice?.length < 2 ? `hide` : ``}`}
                                                                  variant="default"
                                                               >
                                                                  <IoClose />
                                                               </Button>
                                                            )}
                                                         </div>
                                                      )
                                                   })}
                                                   {item.focus && (
                                                      <div className="choice_items last_one">
                                                         <div className="tag_svg">{findedCol?.icon}</div>
                                                         <Button
                                                            sizes="sm"
                                                            onClick={() =>
                                                               setCardlist((prev) =>
                                                                  prev.map((item, ind) => (index === ind ? { ...item, choice: [...item.choice, chAction(item.choice?.length)] } : item))
                                                               )
                                                            }
                                                            variant="default"
                                                         >
                                                            Сонголт нэмэх
                                                         </Button>
                                                      </div>
                                                   )}
                                                </StyledSelectBody>
                                             ) : (
                                                <StyledContent>
                                                   {/* {findedCol?.icon} */}
                                                   <span className="text one_line">{findedCol.label}</span>
                                                </StyledContent>
                                             )}
                                          </div>

                                          {item.focus && (
                                             <div className="content_footer">
                                                {/* <Tooltip title="Хуулах"> */}
                                                <Button onClick={() => Actions('copy', item)} icon={<IoCopyOutline />} variant="default" className="action_button" />
                                                {/* </Tooltip> */}
                                                {(index !== 0 || cardlist.length > 1) && (
                                                   // <Tooltip title="Устгах">
                                                   <Button
                                                      onClick={() => (item.key ? setConfirm({ isOpen: true, index: index }) : onChangeContent('delete', null, index))}
                                                      icon={<BsTrash3 />}
                                                      variant="default"
                                                      className="action_button"
                                                   />
                                                   // {/* </Tooltip> */}
                                                )}
                                                <div className="required">
                                                   <label htmlFor="req" className="label">
                                                      Заавал бөглөх
                                                   </label>
                                                   <Switch checked={item.required} onChange={(checked) => onChangeContent('required', checked, index)} id="req" />
                                                </div>
                                             </div>
                                          )}
                                          {isFocus && <BorderLeft />}
                                       </StyledCard>
                                    </SortableItem>

                                    // </QueueAnimate>
                                 )
                              })}
                        </Sortable>

                        <WrapperBox padding="0px" className="wrap_box">
                           <Properties {...{ setValue, product: mainState, isFromForm: true }} />
                        </WrapperBox>
                     </>
                  )}
               </div>
            </div>
         </form>
         <Dialog title="Мэдээлэл устгах" open={confirm.isOpen} onCancel={() => setConfirm({ isOpen: false })}>
            <DeleteContent
               handle={() => (confirm.index || confirm.index === 0 ? deleteAction('row', confirm.index) : deleteAction())}
               modal={(e) => setConfirm({ isOpen: e })}
               isLoading={isLoading}
            />
         </Dialog>
      </Container>
   )
}

export default Forms

const InputComponent = ({ item, onChangeContent, index }) => {
   const refs = React.useRef(null)

   useEffect(() => {
      if (item.error || item.focus) {
         refs.current.focus()
      }
   }, [item.error, item.focus])

   return (
      <StyledInput>
         <div className={`input_par ${item.focus ? `` : `blurred`} ${item.error ? `error` : ``}`}>
            <input
               name="label"
               // autoFocus={(mainState.title && item.focus) || item.error}
               value={item.label}
               onChange={(e) => onChangeContent(e.target.name, e.target.value, index)}
               placeholder="Гарчиг"
               ref={refs}
            />
            <div className="line" />
         </div>
         <div className="error_message">{(!item.label || item.label === '') && (item.key || selectTypes.includes(item.type)) ? `Гарчигаа оруулна уу` : ``}</div>
      </StyledInput>
   )
}

// const StyledDragGhost = styled.div`
//    grid grid-cols-[auto_1fr_auto] items-center gap-3
// `

const Container = styled.div`
   display: flex;
   justify-content: center;
   .header_v2 {
      // padding: 5px 0px 34px 0px;
      padding: 18px 0px;
      position: sticky;
      top: 0;
      z-index: 3;
      background: ${(props) => props.theme.bodyBackground};
   }
   .form_container {
      width: 100%;
      max-width: 700px;
   }
   .wrap_box {
      width: 100%;
      margin-bottom: 0px;
   }
   .form_parent {
      display: flex;
      justify-content: center;
      gap: 15px;
      margin-bottom: 50px;
      .card_sector {
         display: flex;
         flex-direction: column;
         align-items: center;
         width: 100%;
         gap: 15px;
         transition: all 0.3s ease;
         .form_header {
            padding:25px;
            .title {
               font-size: ${(props) => props.theme.xl};
            }
            .description {
               font-size: ${(props) => props.theme.fs2};
            }
            input {
               background-color: ${(props) => props.theme.boxBackground};
               border-bottom: none;
            }
         }
         .dragable_content {
            position: relative;
            .drag_button {
               position: absolute !important;
               top: 48%;
               left: -44px;
               z-index:2;
               cursor:grab;
               aspect-ratio:1/1;
               padding:0px;
            }
         }
         .content_card {
            transition: all 0.3s ease;
            // transform: scale(0.98);
            padding:20px 25px; 

            &:hover {
               border: 1px solid ${(props) => props.theme.mainColor};
            }

            &[data-focused='true'] {
               // transform: scale(1);
               box-shadow: 0 2px 1px -1px rgba(0, 0, 0, 0.2), 0 1px 1px 0 rgba(0, 0, 0, 0.141), 0 1px 3px 0 rgba(0, 0, 0, 0.122);
               &:hover {
                  border: 1px solid ${(props) => props.theme.sectionBorderColor};
               }
            }

            .header_card {
               display: flex;
               align-items: center;
               justify-content: space-between;
               .title {
                  font-size: ${(props) => props.theme.fs2};
                  // font-weight:  ${(props) => props.theme.fontSemiBold};
                  width: 55%;
                  margin-bottom: 6px;
               }
               .action {
                  height: 100%;
               }
               .req {
                  color: #d93025;
               }
            }
            .content_parent {
               padding: 6px 0px;
            }
            .content_footer {
               border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
               padding-top: 15px;
               display: flex;
               align-items: center;
               justify-content: flex-end;
               gap: 14px;
               .action_button {
                  border: none;
               }
               .required {
                  display: flex;
                  gap: 14px;
                  align-items: center;
                  border-left: 1px solid ${(props) => props.theme.sectionBorderColor};
                  padding-left: 12px;
                  .label {
                     font-weight: ${(props) => props.theme.fontSemiBold};
                     user-select: none;
                     color: ${(props) => props.theme.lightTextColor};
                  }
               }
            }
         }
      }
   }
`

const StyledInput = styled.div`
   position: relative;
   .input_par {
      position: relative;
      width: 100%;
      input {
         all: unset;
         width: calc(100% - 20px);
         height: 100%;
         border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
         padding: 10px 10px;
         transition: all 0.3s ease;
         background-color: ${(props) => props.theme.inputBackground};
         color: ${(props) => props.theme.textColor};
         &:focus {
            background-color: ${(props) => props.theme.inputBackground};
            // border-bottom: 2px solid ${(props) => props.theme.mainColor};
         }
         &::placeholder {
            color: ${(props) => props.theme.sectionBorderColor};
         }
      }
      .line {
         position: absolute;
         background-color: ${(props) => props.theme.mainColor};
         left: 50%;
         bottom: 0;
         height: 2px;
         width: 0%;
         transition: all 0.2s ease;
      }
      input:focus ~ .line {
         left: 0;
         width: 100%;
      }
   }
   .blurred {
      input {
         background-color: transparent;
         border: none;
      }
   }
   .error {
      .line {
         left: 0;
         width: 100%;
         background-color: #dc3c1e;
      }
   }
   .error_message {
      font-size: 12px;
      font-weight: ${(props) => props.theme.fontSemiBold};
      color: #dc3c1e;
      text-align: right;
      padding-top: 5px;
      position: absolute;
      right: 0;
      top: 100%;
   }
`

const StyledContent = styled(StyledItem)`
   opacity: 0.6;
   // border-bottom: 1px dashed ${(props) => props.theme.sectionBorderColor};
   // padding-bottom: 18px;
`
