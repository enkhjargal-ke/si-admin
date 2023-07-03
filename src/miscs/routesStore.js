import React from "react"
import { BsFillBarChartLineFill } from "react-icons/bs"
import { AiOutlineUser } from "react-icons/ai"
import { MdPermMedia } from "react-icons/md"
import { IoMdSettings } from "react-icons/io"
import { FaLeaf } from "react-icons/fa"
import { RiFileListLine, RiDragDropLine, RiLayoutFill, RiDragDropFill } from "react-icons/ri"
const Pages = React.lazy(() => import("pages/storefront/pages/Index"));
const CollectionType = React.lazy(() => import("pages/storefront/CollectionType/handle/index"));
const PushRoute = React.lazy(() => import("pages/storefront/CollectionType/handle/PushRoute"));
// const Media = React.lazy(() => import("pages/media/Index"));
const MediaIndex = React.lazy(() => import("pages/media/MediaIndex"));
const Users = React.lazy(() => import("pages/storefront/UsersPage/index"));
const Websettings = React.lazy(() => import("pages/storefront/websettings/Index"));
const RolesPage = React.lazy(() => import("pages/storefront/RolesPage/index"));
const Dashboard = React.lazy(() => import("pages/storefront/Dashboard"));
const Builder = React.lazy(() => import("pages/storefront/builder/Index"));
const CollectionTypes = React.lazy(() => import("pages/storefront/CollectionType/exist/index"));
const HandleContent = React.lazy(() => import("pages/storefront/CollectionType/exist/HandleContent"));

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
    { name: 'Media Library', path: 'media', icon: MdPermMedia, Component:MediaIndex, group:groups.plugin },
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
