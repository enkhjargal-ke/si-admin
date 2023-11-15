import { ctypes } from "utils/config/enums";

export default {
   [ctypes.text]: {
      icon: '/assets/content/text.svg',
      title: 'Текст',
      description: 'Урт болон богино текст Гарчиг болон тайлбар гэх мэт',
      type: ctypes.text,
   },
   [ctypes.richtext]: {
      icon: '/assets/content/richtext.svg',
      title: 'Контент',
      description: 'Контент бэлдэх боломжтой (Зураг, бичлэг, текст)',
      type: ctypes.richtext,
   },
   [ctypes.float]: {
      icon: '/assets/content/number.svg',
      title: 'Тоо',
      description: 'Зөвхөн тоон утга оруулах боломжтой',
      type: ctypes.float,
   },
   [ctypes.date]: {
      icon: '/assets/content/date.svg',
      title: 'Өдөр сонгох',
      description: 'Он сар өдөр сонгох боломжтой',
      type: ctypes.date,
   },
   [ctypes.media]: {
      icon: '/assets/content/media.svg',
      title: 'Медиа',
      description: 'Зураг, бичлэг гэх мэт...',
      type: ctypes.media,
   },
   [ctypes.category]: {
      icon: '/assets/content/select.svg',
      title: 'Ангилах',
      description: 'Мэдээллүүдээ ангилах грүплэхэд ашиглана',
      type: ctypes.category,
   },
   [ctypes.boolean]: {
      icon: '/assets/content/boolean.svg',
      title: 'Тийм ба үгүй',
      description: 'Зөвхөн тийм ба үгүй гэсэн утга сонгоно',
      type: ctypes.boolean,
   },
};