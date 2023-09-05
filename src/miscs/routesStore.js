import React from "react"
import { BsFillBarChartLineFill } from "react-icons/bs"
import { AiOutlineUser } from "react-icons/ai"
import { MdPermMedia } from "react-icons/md"
import { IoMdSettings } from "react-icons/io"
import { FaLeaf } from "react-icons/fa"
import { RiFileListLine, RiLayoutFill, RiDragDropFill } from "react-icons/ri"
const Pages = React.lazy(() => import("pages/storefront/pages/Index"));
const CollectionType = React.lazy(() => import("pages/storefront/CollectionType/collectiontype/index"));
const CollectionData = React.lazy(() => import("pages/storefront/CollectionType/collectiondata/index"));
const FormType = React.lazy(() => import("pages/storefront/forms/formtype"));
const PushRoute = React.lazy(() => import("pages/storefront/CollectionType/collectiontype/PushRoute"));
const MediaLibrary = React.lazy(() => import("pages/storefront/MediaLibrary"));
const Users = React.lazy(() => import("pages/storefront/UsersPage/index"));
const Websettings = React.lazy(() => import("pages/storefront/websettings/Index"));
const RolesPage = React.lazy(() => import("pages/storefront/RolesPage/index"));
const Dashboard = React.lazy(() => import("pages/storefront/Dashboard"));
const MainSettings = React.lazy(() => import("pages/storefront/mainsettings/Index"));
const HandleContent = React.lazy(() => import("pages/storefront/CollectionType/collectiondata/HandleContent"));

const groups = {
    general: "Ерөнхий",
    plugin: "Хэрэглүүрүүд"
}

export default [
    { name: 'Хянах самбар', path: '', icon: BsFillBarChartLineFill, Component:Dashboard, group:"" },
    { name: 'Вэб сайт', path: 'webbuilder', icon: RiDragDropFill, group: "",
        subMenu: [
            { name: 'Хуудас удирдах',  path: '', icon: RiFileListLine, Component:Pages },
            { name: 'Үндсэн тохиргоо', path: 'setting', icon: AiOutlineUser, Component:Websettings },
            { name: 'Web Builder', push:true, path: '_playground', pushLink:`https://www.builder.siro.mn` },
        ]
    },
    {  name: 'Контент бэлдэх', hide:true, contenttype: true, path: 'collectiondata', icon: FaLeaf,  group:groups.plugin,
        subMenu: [
            // { name: 'Хуудас удирдах',  path: '', icon: RiFileListLine, Component:Pages },
            { name: 'Контент үүсгэх', path: '', addbtn:true, Component:PushRoute },
            { name: '#',  path: ':typeid', Component:CollectionData },
            { name: '#', path: ':typeid/:handle',  Component:HandleContent },
        ]
    },
    {
        name: 'Контент удирдах', contenttype: true, path: 'collectiontype', icon: RiLayoutFill, group:groups.plugin,
        subMenu: [
            { name: 'Контент үүсгэх', path: '', addbtn:true, Component:FormType },
            // { name: '#', path: ':typeid', Component:CollectionType },
            // { name: '#', path: ':typeid',  Component:CollectionData },
            // { name: 'richtext', path: 'richtext',  Component:RichText },
        ]
    },

    {
        name: 'Form Удирдах', path: 'formtype', icon: RiLayoutFill, group:groups.plugin,
        subMenu: [
            { name: 'Контент үүсгэх', path: '', addbtn:true, Component:PushRoute },
            { name: '#', path: ':typeid', Component:CollectionType },
            // { name: '#', path: ':typeid',  Component:CollectionData },
            // { name: 'richtext', path: 'richtext',  Component:RichText },
        ]
    },

    { name: 'Media Library', path: 'media', icon: MdPermMedia, Component:MediaLibrary, group:groups.plugin },
   
    {
        name: 'Тохиргоо', path: 'settings', icon: IoMdSettings, group: groups.general,
        subMenu: [
            { name: 'Хэрэглэгчийн эрх', path: '', Component:RolesPage },
            { name: 'Хэрэглэгчид', path: 'users', Component:Users },
            { name: 'Үндсэн тохиргоо', path: 'mainsettings', Component:MainSettings },

        ]
    },
]
