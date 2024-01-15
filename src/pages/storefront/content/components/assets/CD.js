import React from 'react';
import { DatePicker, TextInput, TagActive } from 'components/custom'; //Switch,
import { RenderImage } from 'pages/storefront/content/components/RenderColumns';
import MediaInp from 'pages/storefront/content/components/MediaInp';
import RichText from 'pages/storefront/content/components/RichText';
import SelectInp from 'pages/storefront/content/components/SelectInp';
import { HtmlToText, DateRender, Comma } from 'utils/CellRenders';
import { saveType } from 'utils/config/enums';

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
};

export const ttypes = ['text', 'richtext', 'media'];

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
};

export const _blank = ['', null, 'null', undefined, 'undefined'];

export const addType = (data, field, state) => {
   let obj = {};
   const found = data?._source?.fields?.find((item) => item.key === field);

   if (found?.type === 'richtext') {
      obj['text'] = HtmlToText(state[field]);
   }
   if (found?.type === 'float') {
      obj['text'] = state[field]?.toString();
   }

   // if (found?.type === 'date') {
   //    // obj['text'] = state[field]?.toString();

   //    console.log(state, "its date")
   // }

   return { ...found, value: { [found?.type]: state[field], ...obj } };
};
