import React from 'react';
import { DatePicker, TextInput, Switch } from 'components/custom';
import { RenderImage } from 'pages/storefront/content/components/RenderColumns';
import MediaInp from 'pages/storefront/content/components/MediaInp';
import RichText from 'pages/storefront/content/components/RichText';
import SelectInp from 'pages/storefront/content/components/SelectInp';
import Status from 'pages/storefront/content/components/Status';
import { HtmlToText, DateRender, Comma } from 'utils/CellRenders';

// 35000.2455.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2,style: 'currency', currency: 'USD' })

export const tableAddition = {
   createdAt: { header: 'Үүсгэсэн огноо', accessorKey: 'createdAt', type: 'date', cell: (item) => item?.slice(0, 10), ellipsis: true },
   updatedAt: { header: 'Өөрчилсөн огноо', accessorKey: 'updatedAt', type: 'date', cell: (item) => item?.slice(0, 10), ellipsis: true },
   status: {
      header: 'Төлөв',
      accessorKey: 'status',
      type: 'text',
      cell: (item) => Status({ status: item, rendertype: 'status' }),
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
   //zas ajillahgui bga
   boolean: {
      Component: (props) => (
         <Switch
            {...props.register}
            {...props}
            checked={props.checked}
            onChange={(checked) => props.onChange(props.register.name, checked)}
         />
      ),
      cell: (item) => Status({ status: item, rendertype: 'boolean' }),
      defaultValue: false,
   },
};
// export const tableAddition = {
//    createdAt: { title: 'Үүсгэсэн огноо', key: 'createdAt', type:'date', render: (item) => item?.slice(0, 10), ellipsis: true },
//    updatedAt: { title: 'Өөрчилсөн огноо', key: 'updatedAt', type:'date', render: (item) => item?.slice(0, 10), ellipsis: true },
//    status: { title: 'Төлөв', key: 'status', type:'text', render: (item) => Status({ status:item, rendertype:'status' }), width: `100px`, },
// };

// export const ttypes = [ 'text', 'richtext', 'media' ]

// export default {
//    text: {
//       Component: TextInput,
//       defaultValue: '',
//       ellipsis: true,
//       className:"min_width_text",
//       // width: `200px`,
//       // render: (item) => RenderText(item)
//    },
//    richtext: {
//       Component: RichText,
//       defaultValue: '<p><br></p>',
//       // defaultValue: null,
//       ellipsis: true,
//       render: (item) => HtmlToText(item),
//    },
//    float: {
//       Component: NumberInput,
//       defaultValue: null,
//       ellipsis: true,
//       className: 'flex_right',
//       render: (item) => Comma(item)
//    },
//    date: {
//       Component: DateInput,
//       defaultValue: null,
//       render: (item) => DateRender(item),
//       // width: `120px`,
//       ellipsis: true,
//    },
//    media: {
//       className: 'flex_center',
//       Component: MediaInp,
//       render: (item) => RenderImage(item),
//       width: `100px`,
//       ellipsis: true,
//    },
//    category: {
//       Component: SelectInp,
//       defaultValue: undefined,
//       ellipsis: true,
//    },
//    //zas ajillahgui bga
//    boolean: {
//       Component: SwitchComponent,
//       render: (item) => Status({ status:item, rendertype:'boolean' }),
//       defaultValue: false,
//    },
// };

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
