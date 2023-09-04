import TextInput from 'components/Inputs/TextInput';
import DateInput from 'components/Inputs/DateInput';
import SwitchComponent from 'components/Inputs/SwitchInput';
import { RenderImage } from 'pages/storefront/CollectionType/components/RenderColumns';
// import TextArea from 'components/Inputs/TextAreaInput'
import MediaInp from 'pages/storefront/CollectionType/components/MediaInp';
import NumberInput from 'components/Inputs/NumberInput';
import RichText from 'pages/storefront/CollectionType/components/RichText';
import SelectInp from 'pages/storefront/CollectionType/components/SelectInp';
import Status from 'pages/storefront/CollectionType/components/Status';

export const HtmlToText = (html) => {
   var text = html?.replace(/(<([^>]+)>)/g, '');
   if (text?.replace(/\s/g, '').length === 0) {
      return null;
   } else {
      return text;
   }
};

const DateRender = (date) => {
   return date ? date?.slice(0, 10) : '';
};

const Comma = (el) => {
   if(el){
      let number = parseFloat(parseFloat(el).toFixed(2)).toFixed(2) ;
      number=number.toLocaleString('mn'); 
      return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
   }else{
       return ''
   }
}

// 35000.2455.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2,style: 'currency', currency: 'USD' })

export const tableAddition = {
   createdAt: { title: 'Үүсгэсэн огноо', key: 'createdAt', type:'date', render: (item) => item?.slice(0, 19), ellipsis: true },
   updatedAt: { title: 'Өөрчилсөн огноо', key: 'updatedAt', type:'date', render: (item) => item?.slice(0, 19), ellipsis: true },
   status: { title: 'Төлөв', key: 'status', type:'text', render: (item) => Status({ status:item, rendertype:'status' }), width: `100px`, },
};
{
   /* <span>
   {roles.map((item, ind) => {
      let color = item.name !== 'web-owner' ? 'geekblue' : 'green';
      return (
         <Tag color={color} key={ind}>
            {item.name.toUpperCase()}
         </Tag>
      );
   })}
</span>; */
}
export default {
   text: {
      Component: TextInput,
      defaultValue: '',
      ellipsis: true,
      className:"min_width_text",
      // width: `200px`,
      // render: (item) => RenderText(item)
   },
   richtext: {
      Component: RichText,
      defaultValue: '<p><br></p>',
      // defaultValue: null,
      ellipsis: true,
      render: (item) => HtmlToText(item),
   },
   float: {
      Component: NumberInput,
      defaultValue: null,
      ellipsis: true,
      className: 'flex_right',
      render: (item) => Comma(item)
   },
   date: {
      Component: DateInput,
      defaultValue: null,
      render: (item) => DateRender(item),
      // width: `120px`,
      ellipsis: true,
   },
   media: {
      className: 'flex_center',
      Component: MediaInp,
      render: (item) => RenderImage(item),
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
      Component: SwitchComponent,
      render: (item) => Status({ status:item, rendertype:'boolean' }),
      defaultValue: false,
   },
};

