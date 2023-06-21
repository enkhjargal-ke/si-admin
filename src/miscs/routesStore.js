// import { AiOutlineHome } from "react-icons/ai"
import { BsFillBarChartLineFill } from "react-icons/bs"
import { AiOutlineUser } from "react-icons/ai"
import { MdPermMedia } from "react-icons/md"
import { IoMdSettings } from "react-icons/io"
import { FaLeaf } from "react-icons/fa"
import { GrAdd } from "react-icons/gr"
import { RiFileListLine, RiDragDropLine, RiLayoutFill, RiDragDropFill } from "react-icons/ri"
import CollectionType from "pages/storefront/CollectionType/index"
import Media from "pages/media/Index"
import Users from 'pages/storefront/UsersPage/index';
import Pages from "pages/storefront/pages/Index";
import Websettings from "pages/storefront/websettings/Index";
import RolesPage from 'pages/storefront/RolesPage/index';
import Dashboard from 'pages/storefront/Dashboard';

const groups = {
    general: "Ерөнхий",
    plugin: "Хэрэглүүрүүд"
}

export default [
    { name: 'Хянах самбар', path: '', icon: BsFillBarChartLineFill, Component:Dashboard, group:"" },
    { name: 'Контент удирдах', path: 'content-manager', icon: FaLeaf, group:"",
        subMenu: [
            { name: 'Хуудас удирдах', path: '', icon: RiFileListLine, Component:Pages },
        ]
    },
    {
        name: 'Контент бэлдэх', path: 'collectiontype', icon: RiLayoutFill, Component:CollectionType, group:groups.plugin,
        subMenu: [
            { name: 'Контент үүсгэх', path: '', addbtn:true, Component:CollectionType },
            { name: 'Хэрэглэгчид', path: 'users', icon: AiOutlineUser, Component:Users },
            { name: 'Хэрэглэгчид', path: 'users', icon: AiOutlineUser, Component:Users },
            { name: 'Хэрэглэгчид', path: 'users', icon: AiOutlineUser, Component:Users },
            { name: 'Хэрэглэгчид', path: 'users', icon: AiOutlineUser, Component:Users },
        ]
    },
    { name: 'Media Library', path: 'media', icon: MdPermMedia, Component:Media, group:groups.plugin },
    { name: 'Вэб сайт', path: 'builder', icon: RiDragDropFill, group: groups.general,
        subMenu: [
            { name: 'Вэбийн үндсэн тохиргоо', path: '', icon: AiOutlineUser, Component:Websettings },
            { name: 'Вэб сайт editor', push:true, path: 'https://www.builder.siro.mn', icon: RiDragDropLine },
        ]
    },
    {
        name: 'Тохиргоо', path: 'settings', icon: IoMdSettings, group: groups.general,
        subMenu: [
            { name: 'Хэрэглэгчийн эрх', path: '', icon: AiOutlineUser, Component:RolesPage },
            { name: 'Хэрэглэгчид', path: 'users', icon: AiOutlineUser, Component:Users },
        ]
    },
]

//https://builder.siro.mn