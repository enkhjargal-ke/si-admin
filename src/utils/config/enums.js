export const saveType = Object.freeze({
   published: 'published',
   draft: 'draft',
});

export const ctypes = Object.freeze({
   text: 'text',
   richtext: 'richtext',
   float: 'float',
   date: 'date',
   media: 'media',
   category: 'category',
   boolean: 'boolean',
});

export const saveTypeAsset = Object.freeze({
   published: {
      btnText: 'Мэдээлэл хаах',
      statusText: 'Нээлттэй',
      fontColor: '#328048',
      border: '#c6f0c2',
      color: '#eafbe8',
   },
   draft: {
      btnText: 'Мэдээлэл нээх',
      statusText: 'Хаалттай',
      fontColor: '#0c75af',
      border: '#b8e1ff',
      color: '#eaf5ff',
   },
});

export const booleanType = Object.freeze({
   true: {
      ...saveTypeAsset.published,
      btnText: '',
      statusText: 'Тийм',
   },
   false: {
      ...saveTypeAsset.draft,
      btnText: '',
      statusText: 'Үгүй',
   },
});

export const coretypes = Object.freeze({
   ct:'collection',
   ft:'formtype'
})

import React, { lazy } from "react"
const PushRoute = lazy(() => import("pages/storefront/content/collectiondata/PushRoute"));

//daraa hasaad tsegtsel
export const CoreDynamic = Object.freeze({
   [coretypes.ct]: {
      key: coretypes.ct,
      // mainpath: 'collectiontype',
      // fetchpath: '/collection/ct/listCt',
      // dynamicmenu: true,

      // tabs hereggui // sub ch bas
      tabs: [
         { label: 'Контент удирдах', key: 'collectiontype' },
         { label: 'Контент оруулах', key: 'collectiondata' },
      ],
      sub: { name: 'Контент үүсгэх', path: '', Component:PushRoute },
   },

   [coretypes.ft]: {
      key: coretypes.ft,
      // mainpath: coretypes.ft,
      // fetchpath: '/form',
      // dynamicmenu: true,
      tabs: [
         { label: 'Форм удирдах', key: coretypes.ft },
         { label: 'Форм дата', key: 'formdata' },
      ],
      sub: { name: 'Форм үүсгэх', path: '', Component:PushRoute },
   },
});

import { MdEdit } from 'react-icons/md';
import { PlusOutlined } from '@ant-design/icons';

export const actionTypes = {
   add: {
      button_text: 'Шинээр нэмэх',
      method: 'post',
      icon: <PlusOutlined />,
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