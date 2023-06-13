// import { AiOutlineHome } from "react-icons/ai"
import { BsBox } from "react-icons/bs"
import { AiOutlineUser,AiOutlineSetting } from "react-icons/ai"
import { MdOutlineDiscount } from "react-icons/md"
import { RxDashboard } from "react-icons/rx"
import { RiFileListLine } from "react-icons/ri"
import { TbTruckDelivery,TbReportAnalytics } from "react-icons/tb"

export default [
    { name: 'Хянах самбар', path: '', icon: RxDashboard },
    { name: 'Хуудас удирдах', path: 'pages', icon: RiFileListLine },
    { name: 'Бүтээгдэхүүн', path: '#', icon: BsBox },
    { name: 'Урамшуулал', path: '#', icon: MdOutlineDiscount },
    { name: 'Хүргэлт', path: '#', icon: TbTruckDelivery },
    { name: 'Хэрэглэгч', path: 'users', icon: AiOutlineUser },
    { name: 'Хэрэглэгчийн эрх', path: 'roles', icon: AiOutlineUser },
    { name: 'Тайлан', path: 'report', icon: TbReportAnalytics },
    // { name: 'Гарын авлага', path: '', icon: AiOutlineUser },
    { name: 'Вэб сайт editor', push:true, path: 'https://www.builder.siro.mn/', icon: AiOutlineSetting },
    { name: 'Тохиргоо', path: 'websettings', icon: AiOutlineSetting },
]

//https://builder.siro.mn