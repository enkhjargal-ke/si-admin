// import { AiOutlineHome } from "react-icons/ai"
import { BsFillBarChartLineFill } from "react-icons/bs"
import { AiOutlineUser } from "react-icons/ai"
import { MdPermMedia } from "react-icons/md"
import { IoMdSettings } from "react-icons/io"
import { FaLeaf } from "react-icons/fa"
import { RiFileListLine, RiDragDropLine, RiLayoutFill, RiDragDropFill } from "react-icons/ri"
import CollectionType from "pages/storefront/CollectionType/handle/index"
import Media from "pages/media/Index"
import Users from 'pages/storefront/UsersPage/index';
import Pages from "pages/storefront/pages/Index";
import Websettings from "pages/storefront/websettings/Index";
import RolesPage from 'pages/storefront/RolesPage/index';
import Dashboard from 'pages/storefront/Dashboard';
import Builder from "pages/storefront/builder/Index"
// import RichText from "pages/storefront/CollectionType/components/RichText"
import CollectionTypes from "pages/storefront/CollectionType/exist/index"
import HandleContent from "pages/storefront/CollectionType/exist/HandleContent"
import PushRoute from "pages/storefront/CollectionType/handle/PushRoute"

const groups = {
    general: "Ерөнхий",
    plugin: "Хэрэглүүрүүд"
}

export default [
    { name: 'Хянах самбар', path: '', icon: BsFillBarChartLineFill, Component:Dashboard, group:"" },

    {   name: 'Контент бэлдэх',  contenttype: true, path: 'content-manager', icon: FaLeaf, group:"",
        subMenu: [
            { name: 'Хуудас удирдах',  path: '', icon: RiFileListLine, Component:Pages },
            { name: '#',  path: ':typeid',  Component:CollectionTypes },
            { name: '#', path: ':typeid/:handle',  Component:HandleContent },
        ]
    },
    {
        name: 'Контент удирдах', contenttype: true, path: 'collectiontype', icon: RiLayoutFill, group:groups.plugin,
        subMenu: [
            { name: 'Контент үүсгэх', path: '', addbtn:true, Component:PushRoute },
            { name: '#', path: ':typeid', addbtn:true, Component:CollectionType },
            // { name: '#', path: ':typeid',  Component:CollectionTypes },
            // { name: 'richtext', path: 'richtext',  Component:RichText },
        ]
    },
    { name: 'Media Library', path: 'media', icon: MdPermMedia, Component:Media, group:groups.plugin },
    { name: 'Вэб сайт', path: 'builder', icon: RiDragDropFill, group: groups.plugin,
        subMenu: [
            { name: 'Вэбийн үндсэн тохиргоо', path: '', icon: AiOutlineUser, Component:Websettings },
            { name: 'Вэб сайт editor', push:true, path: '_playground', pushLink:`https://www.builder.siro.mn`, icon: RiDragDropLine, Component:Builder },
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