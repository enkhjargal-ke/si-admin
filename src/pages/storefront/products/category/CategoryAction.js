import React, { useEffect, useState } from 'react'
import { TextInput, Button, Switch, Dialog, Skeleton } from 'components/custom'
import { slugify, SlugOnContent, onlySlug } from 'utils/Slugify'
import { useForm, Controller } from 'react-hook-form'
import { useMutation, useQuery } from '@tanstack/react-query'
import request, { useReFetch } from 'utils/request'
import styled from 'styled-components'
import SetErrorToInput from 'utils/setErroToInput'
import MediaInp from 'pages/storefront/content/components/MediaInp'
import { IoIosAdd } from 'react-icons/io'
import { CiTrash } from 'react-icons/ci'
import { MdCheck } from 'react-icons/md'
import { HiMiniChevronRight } from 'react-icons/hi2'
import { qKey } from 'utils/config/queryKeys'
import DeleteContent from 'components/DeleteContent'
import PermissionWrapper, { permissionKey } from 'components/PermissionWrapper'

const initial = { name: '', image: '', icon: '', slug: '', description: '', published: true, order: 0, toggleSortOrder: false }
const CategoryAction = ({ setSelect, select }) => {
   // const fromRef = useRef();
   const [headNav, setHeadNav] = useState({ paths: [], parentId: '0' })
   const isUpdate = select?.type !== 'add'
   // const [actionType, setActionType] = useState({ type: "default", data:{} });
   const [confirm, setConfirm] = useState(false)
   const {
      handleSubmit,
      control,
      reset,
      watch,
      setError,
      setValue,
      formState: { isDirty },
   } = useForm({ mode: 'onChange', defaultValues: initial })

   const parentCat = watch()

   useEffect(() => {
      if (!isUpdate) {
         reset(initial)
      }
   }, [select?.type])

   const { isLoading: fetchLoad, data: dataOne } = useQuery({
      enabled: Boolean(select?.data?.id),
      queryKey: [`${qKey.category}/${select?.data?.id}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `category/${select?.data?.id}`,
         }),
      onSuccess: (resdata) => {
         reset({ ...resdata?._source, id: resdata?._id })
         setHeadNav({ paths: resdata?._source?.parents, parentId: resdata?._source?.parentId })
      },
   })

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: isUpdate ? body.method ?? 'put' : 'post',
            url: `category${isUpdate ? `/${select.data.id}` : ``}`,
            body: isUpdate ? body : { ...body, parentId: headNav?.parentId },
            successAlert: true,
         }),
      onError: (err) => SetErrorToInput(err, setError),
      onSuccess: () => {
         useReFetch(`${qKey.category}/search`)
         setConfirm(false)
         if (headNav.parentId === '0') {
            setSelect({ isOpen: false })
            return
         }
         setSelect({ isOpen: true, type: 'edit', data: { id: headNav?.parentId } })
      },
   })

   return (
      <>
         <ParentPath headNav={headNav?.paths?.map((item) => item) ?? []} parentCat={parentCat} onClick={() => setSelect({ isOpen: true, type: 'edit', data: { id: headNav?.parentId } })} />

         <StyledCategory
            // onSubmit={handleSubmit((data) => mutate(data))}
            onSubmit={(e) => {
               e.stopPropagation()
               handleSubmit((data) => mutate(data))(e)
            }}
         >
            <div className="button_header">
               {select?.data?.id ? (
                  <PermissionWrapper accessKey={permissionKey.ecom_category_delete}>
                     <Button onClick={() => setConfirm(true)} icon={<CiTrash />} danger>
                        Устгах
                     </Button>
                  </PermissionWrapper>
               ) : (
                  <div />
               )}
               <Button icon={<MdCheck />} disabled={!isDirty} loading={isLoading} type="submit">
                  Хадгалах
               </Button>
            </div>
            {isUpdate && fetchLoad ? (
               <div className="loading">
                  <Skeleton width="100%" height="40px" />
                  <Skeleton width="100%" height="220px" />
               </div>
            ) : (
               <PermissionWrapper size="lg" accessKey={permissionKey.ecom_category_update}>
                  <div className="row">
                     <TextInput
                        // label="Ангилалын нэр"
                        onlyInp
                        name="name"
                        control={control}
                        onChange={(value) => {
                           setValue('slug', slugify(value))
                           // if (!isUpdate) {
                           //    setValue('slug', slugify(value))
                           // }
                        }}
                        rules={{ required: 'Ангилалын нэр ээ оруулна уу' }}
                        placeholder="Ангилалын нэр..."
                     />

                     <Controller
                        name="published"
                        control={control}
                        rules={{ required: false }}
                        render={({ field }) => {
                           return <Switch checked={field.value} onChange={(e) => field.onChange(e)} label="Нээлттэй эсэх" />
                        }}
                     />
                  </div>

                  <div className="row">
                     <Switch onlyInp onChange={(e) => setValue('toggleSortOrder', e)} checked={parentCat.toggleSortOrder} label="Эрэмбэ оруулах эсэх" padding="0px 0px 30px 0px" />
                     {parentCat?.toggleSortOrder && (
                        <TextInput onlyInp control={control} type="number" step="0.1" name="order" rules={{ required: 'Эрэмбэ' }} label="Эрэмбэ" placeholder="Эрэмбэ оруулах" />
                     )}
                  </div>

                  <TextInput
                     control={control}
                     name="slug"
                     // disabled={isUpdate}
                     rules={{ required: 'Slug - оруулна уу', ...onlySlug }}
                     label="Холбоос (slug):"
                     placeholder="Slug"
                     tooltipStyle="max-width:100%; padding:5px;"
                     tooltip={<SlugOnContent route="category" slug={parentCat.slug} />}
                  />

                  <TextInput
                     control={control}
                     name="description"
                     // disabled={isUpdate}
                     // rules={{ required: 'Тайлбар - оруулна уу' }}
                     rules={{ required: false }}
                     label="Тайлбар"
                     placeholder="Тайлбар"
                     type="textarea"
                  />

                  <Controller
                     name="image"
                     control={control}
                     rules={{ required: false }}
                     render={({ field }) => {
                        return <MediaInp label="Ковер зураг" width={'100%'} value={{ url: field.value }} onChange={(_, data) => field.onChange(data?.url ?? '')} />
                     }}
                  />
               </PermissionWrapper>
            )}

            {parentCat?.depth < 2 && (
               <div className="nested_par">
                  {isUpdate && (
                     <div className="header">
                        <div className="self">
                           {parentCat.name} <HiMiniChevronRight />
                        </div>
                        <PermissionWrapper accessKey={permissionKey.ecom_category_update}>
                           <Button
                              onClick={() => (setHeadNav((prev) => ({ parentId: parentCat.id, paths: [...prev.paths, parentCat.name] })), setSelect({ isOpen: true, type: 'add' }))}
                              loading={isLoading}
                              sizes="sm"
                              icon={<IoIosAdd />}
                              variant="secondary"
                           >
                              Дотор ангилал нэмэх
                           </Button>
                        </PermissionWrapper>
                     </div>
                  )}

                  <ul className="child_list">
                     {dataOne?._source?.children?.categories_by_depth?.buckets
                        ?.find((item) => item.key === parentCat.depth + 1)
                        ?.categories_by_parent?.buckets?.at(0)
                        ?.categories?.hits?.hits?.sort((a, b) => a._source?.order - b._source?.order)
                        ?.map((item, ind) => {
                           return (
                              <li onClick={() => setSelect({ isOpen: true, type: 'edit', data: { id: item?._id } })} key={ind} className="child_item">
                                 {item._source?.name}
                              </li>
                           )
                        })}
                  </ul>
               </div>
            )}

            <Dialog depth={1} open={confirm} onCancel={() => setConfirm(false)}>
               <DeleteContent
                  isLoading={isLoading}
                  // modal={setConfirm}
                  handle={() =>
                     mutate(
                        { method: 'delete' },
                        {
                           onSuccess: () => {
                              if (parentCat?.depth === 0) {
                                 setSelect({ isOpen: false })
                                 return
                              }
                              // NavLink(parentCat.depth - 1);
                           },
                        }
                     )
                  }
               />
            </Dialog>
         </StyledCategory>
      </>
   )
}

export default CategoryAction

export const ParentPath = ({ headNav, parentCat, onClick, withSelect }) => {
   return (
      headNav?.length > 0 && (
         <StyledHeader className="path_header" withselect={withSelect}>
            {headNav?.map((item, index) => {
               return (
                  <React.Fragment key={index}>
                     <div onClick={index + 1 === headNav?.length ? onClick : () => null} className={`list_item ${withSelect === item ? `active_item` : ``}`} key={index}>
                        {item}
                     </div>
                     {index < headNav?.length ? <span className="slash">/</span> : <span className="slash">{`<`}</span>}
                     {/* {withSelect === item ? `...` : ''} */}
                  </React.Fragment>
               )
            })}

            {parentCat?.name && <div className="list_item active_item">{parentCat?.name}</div>}
         </StyledHeader>
      )
   )
}

const StyledHeader = styled.div`
   padding: 15px 25px;
   padding-bottom: 30px;
   color: ${(props) => props.theme.lightTextColor};
   display: flex;
   align-items: center;
   gap: 10px;
   max-width: 100%;
   .list_item {
      cursor: pointer;
      &:hover {
         color: ${(props) => props.theme.textColor};
      }
   }
   .active_item {
      color: ${(props) => props.theme.textColor};
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
   .slash {
      font-weight: 400;
      font-size: 17px;
      opacity: 0.5;
   }
   ${(props) =>
      props.withselect
         ? `
      border-bottom:1px solid ${props.theme.borderColor};
      background-color:${props.theme.bgHover};
      font-size:${props.theme.fs2};
      font-weight:${props.theme.fontSemiBold};
      padding: 15px 25px;
   `
         : ``}
`

const StyledCategory = styled.form`
   padding: 20px 30px;
   padding-top: 0;
   .nested_par {
      .child_list {
         padding: 20px 25px;
         .child_item {
            margin-bottom: 10px;
            padding: 4px;
            font-size: ${(props) => props.theme.fs3};
            color: ${(props) => props.theme.lightTextColor};
            cursor: pointer;
            &:hover {
               font-weight: ${(props) => props.theme.fontSemiBold};
               color: ${(props) => props.theme.textColor};
            }
            &::marker {
               font-size: 10px;
            }
         }
      }
      .header {
         display: flex;
         align-items: center;
         justify-content: space-between;
         padding-top: 25px;
         gap: 8px;
         .self {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: ${(props) => props.theme.fs2};
            color: ${(props) => props.theme.lightTextColor};
            font-weight: ${(props) => props.theme.fontSemiBold};
            svg {
               font-size: 20px;
            }
         }
      }
   }
   .loading {
      display: flex;
      flex-direction: column;
      gap: 25px;
   }
   .row {
      display: grid;
      align-items: center;
      grid-template-columns: 1fr auto;
      gap: 25px;
      margin-bottom: 25px;
   }
   .button_header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20px 0px 30px 0px;
      background-color: ${(props) => props.theme.boxBackground};
      // border-bottom:1px solid ${(props) => props.theme.sectionBorderColor};
   }
`
