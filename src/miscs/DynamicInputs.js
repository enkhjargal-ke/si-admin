
import TextInput from 'components/Inputs/TextInput'
import DateInput from 'components/Inputs/DateInput'
import SwitchComponent from 'components/Inputs/SwitchInput'
// import TextArea from 'components/Inputs/TextAreaInput'
import NumberInput from 'components/Inputs/NumberInput'
import RichText from 'pages/storefront/CollectionType/components/RichText'

const HtmlToText = (html) => {
    var text = html.replace(/(<([^>]+)>)/g, "");
    return text.slice(0, 70)
}

const DateRender = (date) => {
    return date ? date?.slice(0, 10) : ''
}
// item.type === "richtext" ? HtmlToText(rowItem) : rowItem
export default {
    text: {
        icon: "/img/icon/text.svg",
        title: "Текст",
        description: "Урт болон богино текст Гарчиг болон тайлбар гэх мэт",
        type: "text",
        Component: TextInput,
        defaultValue: '',
    },
    richtext: {
        icon: "/img/icon/richtext.svg",
        title: "Контент",
        description: "Контент бэлдэх боломжтой (Зураг, бичлэг, текст)",
        type: "richtext",
        Component: RichText,
        defaultValue: '<p><br></p>',
        render: item => HtmlToText(item)
    },
    float: {
        icon: "/img/icon/number.svg",
        title: "Тоо",
        description: "Зөвхөн тоон утга оруулах боломжтой",
        type: "float",
        Component: NumberInput,
        defaultValue: 0,
    },
    date: {
        icon: "/img/icon/date.svg",
        title: "Өдөр сонгох",
        description: "Он сар өдөр сонгох боломжтой",
        type: "date",
        Component: DateInput,
        defaultValue: null,
        render: item => DateRender(item)
    },
    boolean: {
        icon: "/img/icon/boolean.svg",
        title: "Тийм ба үгүй",
        description: "Зөвхөн тийм ба үгүй гэсэн утга сонгоно",
        type: "boolean",
        Component: SwitchComponent,
        defaultValue: false,
    },
    // {
    //   icon: "/img/icon/media.svg",
    //   title: "Media",
    //   description: "Files like images, videos, etc",
    //   type: "media",
    //   Component: DateInput
    // },
}