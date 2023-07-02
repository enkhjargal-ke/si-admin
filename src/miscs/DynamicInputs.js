
import TextInput from 'components/Inputs/TextInput'
import DateInput from 'components/Inputs/DateInput'
import SwitchComponent from 'components/Inputs/SwitchInput'
// import TextArea from 'components/Inputs/TextAreaInput'
import NumberInput from 'components/Inputs/NumberInput'
import RichText from 'pages/storefront/CollectionType/components/RichText'


export default {
    text: {
        icon: "/img/icon/text.svg",
        title: "Текст",
        description: "Урт болон богино текст Гарчиг болон тайлбар гэх мэт",
        type: "text",
        Component: TextInput
    },
    richtext: {
        icon: "/img/icon/richtext.svg",
        title: "Контент",
        description: "Контент бэлдэх боломжтой (Зураг, бичлэг, текст)",
        type: "richtext",
        Component: RichText
    },
    float: {
        icon: "/img/icon/number.svg",
        title: "Тоо",
        description: "Зөвхөн тоон утга оруулах боломжтой",
        type: "float",
        Component: NumberInput
    },
    date: {
        icon: "/img/icon/date.svg",
        title: "Өдөр сонгох",
        description: "Он сар өдөр сонгох боломжтой",
        type: "date",
        Component: DateInput
    },
    boolean: {
        icon: "/img/icon/boolean.svg",
        title: "Тийм ба үгүй",
        description: "Зөвхөн тийм ба үгүй гэсэн утга сонгоно",
        type: "boolean",
        Component: SwitchComponent
    },
    // {
    //   icon: "/img/icon/media.svg",
    //   title: "Media",
    //   description: "Files like images, videos, etc",
    //   type: "media",
    //   Component: DateInput
    // },
}