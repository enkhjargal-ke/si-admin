import TextInput from 'components/Inputs/TextInput';
import DateInput from 'components/Inputs/DateInput';
import SwitchComponent from 'components/Inputs/SwitchInput';
import { RenderImage } from 'pages/storefront/CollectionType/components/RenderColumns';
// import TextArea from 'components/Inputs/TextAreaInput'
import MediaInp from 'pages/storefront/CollectionType/components/MediaInp';
import NumberInput from 'components/Inputs/NumberInput';
import RichText from 'pages/storefront/CollectionType/components/RichText';
import SelectInp from 'pages/storefront/CollectionType/components/SelectInp';

export const HtmlToText = (html) => {
   var text = html?.replace(/(<([^>]+)>)/g, '');
   if (text?.replace(/\s/g, '').length === 0) {
      return null;
   } else {
      return text;
   }
};

const DateRender = (date) => {
   // return new Date(date)
   return date ? date?.slice(0, 10) : '';
};

// const tableData = {

// }

// width ogj table iin hargadatsiig ynzal
// zas bugdiin 2 object iig salgaj tsegtsleh 
export const tableAddition = {
   createdAt: { title: 'Үүсгэсэн огноо', key: 'createdAt', render: (item) => item?.slice(0, 19) },
   updatedAt: { title: 'Өөрчилсөн огноо', key: 'updatedAt', render: (item) => item?.slice(0, 19) },
   status: { title: 'Төрөл', key: 'status', render: (item) => item },
};

export default {
   text: {
      icon: '/img/icon/text.svg',
      title: 'Текст',
      description: 'Урт болон богино текст Гарчиг болон тайлбар гэх мэт',
      type: 'text',
      Component: TextInput,
      defaultValue: '',
      ellipsis: true,
      // render: (item) => RenderText(item)
   },
   richtext: {
      icon: '/img/icon/richtext.svg',
      title: 'Контент',
      description: 'Контент бэлдэх боломжтой (Зураг, бичлэг, текст)',
      type: 'richtext',
      Component: RichText,
      defaultValue: '<p><br></p>',
      // defaultValue: null,
      ellipsis: true,
      render: (item) => HtmlToText(item),
   },
   float: {
      icon: '/img/icon/number.svg',
      title: 'Тоо',
      description: 'Зөвхөн тоон утга оруулах боломжтой',
      type: 'float',
      Component: NumberInput,
      defaultValue: null,
   },
   date: {
      icon: '/img/icon/date.svg',
      title: 'Өдөр сонгох',
      description: 'Он сар өдөр сонгох боломжтой',
      type: 'date',
      Component: DateInput,
      defaultValue: null,
      render: (item) => DateRender(item),
   },
   boolean: {
      icon: '/img/icon/boolean.svg',
      title: 'Тийм ба үгүй',
      description: 'Зөвхөн тийм ба үгүй гэсэн утга сонгоно',
      type: 'boolean',
      Component: SwitchComponent,
      defaultValue: false,
   },
   media: {
      icon: '/img/icon/media.svg',
      title: 'Медиа',
      description: 'Зураг, бичлэг гэх мэт...',
      type: 'media',
      defaultValue: null,
      className: 'flex_center',
      Component: MediaInp,
      render: (item) => RenderImage(item),
   },
   category: {
      icon: '/img/icon/select.svg',
      title: 'Ангилах',
      description: 'Мэдээллүүдээ ангилах грүплэхэд ашиглана',
      type: 'category',
      Component: SelectInp,
      defaultValue: undefined,
   },
};
