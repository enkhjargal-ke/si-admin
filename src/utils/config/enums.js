import React from 'react';
import { MdEdit } from 'react-icons/md';
import { IoAdd } from 'react-icons/io5';

export const saveType = Object.freeze({
   published: 'published',
   draft: 'draft',
});

export const bfields = Object.freeze({
   tr: 'translations',
});

export const ctypes = Object.freeze({
   text: 'text',
   richtext: 'richtext',
   float: 'float',
   date: 'date',
   media: 'media',
   category: 'category',
   boolean: 'boolean',
   array_media: 'array_media',
   form: 'form'
});

// export const saveTypeAsset = Object.freeze({
//    published: {
//       btntext: 'Мэдээлэл хаах',
//       statustext: 'Нээлттэй',
//       fontcolor: '#328048',
//       border: '#c6f0c2',
//       color: '#eafbe8',
//    },
//    draft: {
//       btntext: 'Мэдээлэл нээх',
//       statustext: 'Хаалттай',
//       fontcolor: '#0c75af',
//       border: '#b8e1ff',
//       color: '#eaf5ff',
//    },
// });

// export const booleanType = Object.freeze({
//    true: {
//       ...saveTypeAsset.published,
//       btntext: '',
//       statustext: 'Тийм',
//    },
//    false: {
//       ...saveTypeAsset.draft,
//       btntext: '',
//       statustext: 'Үгүй',
//    },
// });

// export const coretypes = Object.freeze({
//    ct:'collection',
//    ft:'formtype'
// })

// const PushRoute = lazy(() => import("pages/storefront/content/collectiondata/PushRoute"));

export const actionTypes = {
   add: {
      button_text: 'Шинээр нэмэх',
      method: 'post',
      icon: <IoAdd />,
   },
   edit: {
      button_text: 'Хадгалах',
      method: 'put',
      icon: <MdEdit />,
   },
   delete: {
      button_text: 'Устгах',
      method: 'delete',
   },
};

export const initialAction = Object.freeze({ isOpen: false, type: 'add', data: {} });
