import React from "react"
import { BsFillBarChartLineFill } from "react-icons/bs"
import { CoreDynamic, coretypes } from "miscs/enums"  
import { MdPermMedia } from "react-icons/md"
import { IoMdSettings } from "react-icons/io"
import { FaListAlt } from "react-icons/fa"
import { RiLayoutFill, RiDragDropFill } from "react-icons/ri"
const Pages = React.lazy(() => import("pages/storefront/pages/Index"));
const CollectionType = React.lazy(() => import("pages/storefront/CollectionType/collectiontype/index"));
const CollectionData = React.lazy(() => import("pages/storefront/CollectionType/collectiondata/index"));
const FormType = React.lazy(() => import("pages/storefront/forms/formtype"));
const FormData = React.lazy(() => import("pages/storefront/forms/formdata/"));
const MediaLibrary = React.lazy(() => import("pages/storefront/MediaLibrary"));
const Users = React.lazy(() => import("pages/storefront/UsersPage/index"));
const Websettings = React.lazy(() => import("pages/storefront/websettings/Index"));
const RolesPage = React.lazy(() => import("pages/storefront/RolesPage/index"));
const Dashboard = React.lazy(() => import("pages/storefront/Dashboard"));
const MainSettings = React.lazy(() => import("pages/storefront/mainsettings/Index"));
const HandleContent = React.lazy(() => import("pages/storefront/CollectionType/collectiondata/HandleContent"));
const InApp = React.lazy(() => import("pages/storefront/inapp/Index"));

const groups = {
    general: "Ерөнхий",
    plugin: "Хэрэглүүрүүд"
}

export default [
    { name: 'Хянах самбар', path: '', icon: BsFillBarChartLineFill, Component:Dashboard, group:"" },
    { name: 'Вэб сайт', path: 'webbuilder', icon: RiDragDropFill, group: "", // webbuilder
        subMenu: [
            { name: 'builder.siro.mn', push:true, path: '_playground', pushLink:`https://www.builder.siro.mn` },

            { name: 'Үндсэн тохиргоо', path: '', Component:Websettings },
            { name: 'Хуудас удирдах',  path: 'pages',  Component:Pages },
            { name: 'Мэдэгдэл илгээх', path: 'inapp', Component:InApp },
        ]
    },
    // text uudiig enum bolgo
    {  name: 'Контент бэлдэх', hide:true, path: 'collectiondata', group:groups.plugin,
        ...CoreDynamic[coretypes.ct],
        subMenu: [
            {...CoreDynamic[coretypes.ct].sub},
            { name: '#',  path: ':typeid', Component:CollectionData },
            { name: '#', path: ':typeid/:handle',  Component:HandleContent },
        ]
    },
    {
        name: 'Контент удирдах', path: 'collectiontype',  icon: RiLayoutFill, group:groups.plugin,
        ...CoreDynamic[coretypes.ct],
        subMenu: [
            {...CoreDynamic[coretypes.ct].sub},
            { name: '#', path: ':typeid', Component:CollectionType },
        ]
    },
    {
        name: 'Форм удирдах', path: 'formtype', icon: FaListAlt, group:groups.plugin,
         ...CoreDynamic[coretypes.ft],
        subMenu: [
            {...CoreDynamic[coretypes.ft].sub},
            { name: '#', path: ':typeid', Component:FormType },
        ]
    },
    {  name: 'Форм дата', hide:true, path: 'formdata', group:groups.plugin,
         ...CoreDynamic[coretypes.ft],
        subMenu: [
            {...CoreDynamic[coretypes.ft].sub},
            { name: '#',  path: ':typeid', Component:FormData },
            // { name: '#', path: ':typeid/:handle',  Component:HandleContent },
        ]
    },
   
    { name: 'Media Library', path: 'media', icon: MdPermMedia, Component:MediaLibrary, group:groups.plugin },

    // { name: 'formbuild', path: 'mediatest', icon: MdPermMedia, Component:TestPage, group:groups.plugin },
   
    {
        name: 'Тохиргоо', path: 'settings', icon: IoMdSettings, group: groups.general,
        subMenu: [
            { name: 'Хэрэглэгчийн эрх', path: '', Component:RolesPage },
            { name: 'Хэрэглэгчид', path: 'users', Component:Users },
            { name: 'Үндсэн тохиргоо', path: 'mainsettings', Component:MainSettings },

        ]
    },
]



// { name: 'Контент удирдах', path: 'collection',  icon: RiLayoutFill, group:groups.plugin, ...CoreDynamic[coretypes.ct]},
// { name: 'Форм удирдах', path: 'formtype', icon: FaListAlt, group:groups.plugin, ...CoreDynamic[coretypes.ft]},
