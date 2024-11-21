import React from 'react'
import { DatePicker, TextInput, TagActive } from 'components/custom' //Switch,
import { RenderImage } from 'pages/storefront/content/components/RenderColumns'
import MediaInp from 'pages/storefront/content/components/MediaInp'
import RichText from 'pages/storefront/content/components/RichText'
import ContentImage from 'components/ImageContent'
import styled from 'styled-components'
import SelectInp from 'pages/storefront/content/components/SelectInp'
import { ImageHolder, TooltipComponent } from 'components/custom'
import { HtmlToText, DateRender, Comma } from 'utils/CellRenders'
import { saveType } from 'utils/config/enums'
import ImagesAction from 'pages/storefront/products/container/ImagesAction'
import FormInp from '../FormInp'

// 35000.2455.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2,style: 'currency', currency: 'USD' })

export const tableAddition = {
   createdAt: { header: 'Үүсгэсэн огноо', accessorKey: 'createdAt', type: 'date', cell: (item) => item?.slice(0, 10), ellipsis: true },
   updatedAt: { header: 'Өөрчилсөн огноо', accessorKey: 'updatedAt', type: 'date', cell: (item) => item?.slice(0, 10), ellipsis: true },
   status: {
      header: 'Төлөв',
      accessorKey: 'status',
      type: 'text',
      cell: (item) => TagActive({ isActive: item === saveType.published, children: item === saveType.published ? `Нээлттэй` : `Хаалттай` }),
      width: `100px`,
   },
}

export const ttypes = ['text', 'richtext', 'media'] // zowhon orchuulga deer ashiglaj baigaa

export default {
   text: {
      Component: TextInput,
      defaultValue: '',
      ellipsis: true,
      className: 'min_width_text',
      // width: `200px`,
      // cell: (item) => RenderText(item)
   },
   richtext: {
      Component: RichText,
      defaultValue: '<p><br></p>',
      // defaultValue: null,
      ellipsis: true,
      cell: (item) => HtmlToText(item ?? ''),
   },
   float: {
      Component: (props) => <TextInput {...props} type="number" />,
      defaultValue: null,
      ellipsis: true,
      className: 'flex_right',
      cell: (item) => Comma(item),
   },
   date: {
      Component: DatePicker,
      defaultValue: null,
      cell: (item) => DateRender(item),
      // width: `120px`,
      ellipsis: true,
   },
   media: {
      className: 'flex_center',
      Component: MediaInp,
      cell: (item) => RenderImage(item),
      width: `100px`,
      ellipsis: true,
   },
   category: {
      Component: SelectInp,
      defaultValue: undefined,
      ellipsis: true,
   },
   form: {
      Component: FormInp,
      defaultValue: undefined,
      ellipsis: true,
   },
   // <ImagesAction onlyImages state={additionDesc} setValue={setImageValue} onChange={setImageValue} />
   array_media: {
      // Component: DatePicker,
      Component: (props) => {
         return (
            <StyledImagesComp>
               <div className="label">{props.label}</div>
               <ImagesAction
                  onlyImages
                  state={{ images: props.value?.length > 0 ? props.value : [] }}
                  setValue={(_, value) => props.onChange(props.register.name, value)}
                  onChange={(_, value) => props.onChange(props.register.name, value)}
               />
            </StyledImagesComp>
         )
      },
      defaultValue: [],
      cell: (getValue) => {
         return (
            <StyledImages>
               {getValue?.length === 0 || !getValue ? (
                  <img src={ImageHolder} alt="img" />
               ) : (
                  getValue?.slice(0, 3)?.map((item, index) => {
                     return (
                        <TooltipComponent padding="0px" borderRadius="50%" side="bottom" sideOffset={10} width="200px" key={index} content={<ContentImage value={item} />}>
                           <img key={index} src={item.url} alt="img" />
                        </TooltipComponent>
                     )
                  })
               )}
            </StyledImages>
         )
      },
      // width: `120px`,
      ellipsis: true,
   },

   //zas ajillahgui bga ** true yvuulah ued ajillahgui baigaa
   // boolean: {
   //    Component: (props) => (
   //       <Switch
   //          {...props.register}
   //          {...props}
   //          checked={props.checked}
   //          onChange={(checked) => props.onChange(props.register.name, checked)}
   //       />
   //    ),
   //    // cell: (item) => Status({ status: item, rendertype: 'boolean' }),
   //    cell: (item) => TagActive({ isActive: item, children: item ? `Нээлттэй` : `Хаалттай` }),
   //    defaultValue: false,
   // },
}

export const _blank = ['', null, 'null', undefined, 'undefined', []]

export const addType = (data, field, state) => {
   let obj = {}
   const found = data?._source?.fields?.find((item) => item.key === field)

   if (found?.type === 'richtext') {
      obj['text'] = HtmlToText(state[field])
   }
   if (found?.type === 'float') {
      obj['text'] = state[field]?.toString()
   }

   if (found?.type === 'array_media') {
      obj['array_media'] = state[field]?.map((item) => ({ url: item }))
   }

   // if (found?.type === 'date') {
   //    // obj['text'] = state[field]?.toString();

   //    console.log(state, "its date")
   // }

   return { ...found, value: { [found?.type]: state[field], ...obj } }
}

const StyledImagesComp = styled.div`
   .label {
      margin-bottom: 12px;
   }
`

const StyledImages = styled.div`
   display: flex;
   align-items: center;
   gap: 5px;
   img {
      border-radius: 50%;
      width: 30px;
      height: 30px;
      min-width: 30px;
      overflow: hidden;
      object-fit: cover;
   }
`
