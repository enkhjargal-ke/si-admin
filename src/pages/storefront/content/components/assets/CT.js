import { ctypes } from 'utils/config/enums'

export default {
   [ctypes.text]: {
      icon: '/content/text.svg',
      title: 'Текст',
      description: 'Урт болон богино текст Гарчиг болон тайлбар гэх мэт',
      type: ctypes.text,
   },
   [ctypes.richtext]: {
      icon: '/content/richtext.svg',
      title: 'Контент',
      description: 'Контент бэлдэх боломжтой (Зураг, бичлэг, текст)',
      type: ctypes.richtext,
   },
   [ctypes.float]: {
      icon: '/content/number.svg',
      title: 'Тоо',
      description: 'Зөвхөн тоон утга оруулах боломжтой',
      type: ctypes.float,
   },
   [ctypes.date]: {
      icon: '/content/date.svg',
      title: 'Өдөр сонгох',
      description: 'Он сар өдөр сонгох боломжтой',
      type: ctypes.date,
   },
   [ctypes.media]: {
      icon: '/content/media.svg',
      title: 'Медиа',
      description: 'Зураг, бичлэг гэх мэт...',
      type: ctypes.media,
   },
   [ctypes.category]: {
      icon: '/content/select.svg',
      title: 'Ангилах',
      description: 'Мэдээллүүдээ ангилах грүплэхэд ашиглана',
      type: ctypes.category,
   },
   [ctypes.array_media]: {
      icon: '/content/media.svg',
      title: 'Медиа олон',
      description: 'Зураг, бичлэг 1ба түүнээс дээш...',
      type: ctypes.array_media,
   },
   [ctypes.form]: {
      icon: '/content/form.svg',
      title: 'Форм',
      description: 'Форм бэлдэх боломжтой',
      type: ctypes.form,
   },
   // [ctypes.boolean]: {
   //    icon: '/content/boolean.svg',
   //    title: 'Тийм ба үгүй',
   //    description: 'Зөвхөн тийм ба үгүй гэсэн утга сонгоно',
   //    type: ctypes.boolean,
   // },
}
