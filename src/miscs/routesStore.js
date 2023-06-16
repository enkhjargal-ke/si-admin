// import { AiOutlineHome } from "react-icons/ai"
import { BsImages, BsCollection } from "react-icons/bs"
import { AiOutlineUser,AiOutlineSetting } from "react-icons/ai"
// import { MdOutlineDiscount } from "react-icons/md"
import { RxDashboard } from "react-icons/rx"
import { RiFileListLine, RiDragDropLine } from "react-icons/ri"
import { TbTruckDelivery,TbReportAnalytics } from "react-icons/tb"

import Media from "pages/media/Index"
import Users from 'pages/storefront/UsersPage/index';
import Pages from "pages/storefront/pages/Index";
import Websettings from "pages/storefront/websettings/Index";
import RolesPage from 'pages/storefront/RolesPage/index';
import Dashboard from 'pages/storefront/Dashboard';


export default [
    { name: 'Хянах самбар', path: '', icon: RxDashboard, Component:Dashboard },
    { name: 'Хуудас удирдах', path: 'pages', icon: RiFileListLine, Component:Pages },
    { name: 'Media Library', path: 'media', icon: BsImages, Component:Media  },
    { name: 'Вэб сайт editor', push:true, path: 'https://www.builder.siro.mn', icon: RiDragDropLine},
    { 
        name: 'Тохиргоо', path: 'settings', icon: AiOutlineSetting,
        subMenu: [ 
            { name: 'Вэбийн үндсэн тохиргоо', path: 'websetting', icon: AiOutlineUser, Component:Websettings, },
            { name: 'Хэрэглэгчийн эрх', path: 'roles', icon: AiOutlineUser, Component:RolesPage, },
            { name: 'Хэрэглэгчид', path: 'users', icon: AiOutlineUser, Component:Users,},
        ]
    },
]

//https://builder.siro.mn

// export default [
//     { name: 'Хянах самбар', path: '', icon: RxDashboard },
//     // { name: 'Хуудас удирдах', path: 'pages', icon: RiFileListLine },
//     // { name: 'Бүтээгдэхүүн', path: '#', icon: BsBox },
//     // { name: 'Хүргэлт', path: '#', icon: TbTruckDelivery },
//     // { name: 'Урамшуулал', path: '#', icon: MdOutlineDiscount },
//     { name: 'Media Library', path: 'media', icon: BsImages },
    
    
//     // { name: 'Тайлан', path: 'report', icon: TbReportAnalytics },
//     // { name: 'Гарын авлага', path: '', icon: AiOutlineUser },
//     { name: 'Вэб сайт editor', push:true, path: 'https://www.builder.siro.mn', icon: AiOutlineSetting },
//     { name: 'Тохиргоо', path: 'websettings', icon: AiOutlineSetting },
// ]
