import React from "react"
import { CoreDynamic, coretypes } from "utils/config/enums"  
import {  Media, Settings, Storage, Form, Dashboard } from 'components/svgs/menu'
const Pages = React.lazy(() => import("pages/storefront/pages/Index"));
// const CollectionType = React.lazy(() => import("pages/storefront/content/collectiontype/index")); //ct ustgagdsan 
const FormType = React.lazy(() => import("pages/storefront/form/formtype"));
const FormData = React.lazy(() => import("pages/storefront/form/formdata"));
const MediaLibrary = React.lazy(() => import("pages/storefront/MediaLibrary"));
const Users = React.lazy(() => import("pages/storefront/UsersPage/index"));
const Websettings = React.lazy(() => import("pages/storefront/websettings/Index"));
const RolesPage = React.lazy(() => import("pages/storefront/RolesPage/index"));
// const DashboardComp = React.lazy(() => import("pages/storefront/Dashboard"));
// const MainSettings = React.lazy(() => import("pages/storefront/mainsettings/Index"));
const HandleContent = React.lazy(() => import("pages/storefront/content/collectiondata/HandleContent"));
const InApp = React.lazy(() => import("pages/storefront/inapp/Index"));
const ContentRoute = React.lazy(() => import("utils/routes/components/ContentRoutes"));
const Content = React.lazy(() => import("pages/storefront/content"));
const FormRoutes = React.lazy(() => import("utils/routes/components/FormRoutes"));
const DynamicForms = React.lazy(() => import("pages/storefront/form"));

export default [
    // { name: 'Хянах самбар', path: '', icon: Dashboard, Component:DashboardComp, group:"" },
    { name: 'Вэб сайт', path: 'mainsetting', icon: Dashboard, // webbuilder
        subMenu: [
            { name: 'Үндсэн тохиргоо', path: '', Component:Websettings },
            { name: 'Хуудас удирдах',  path: 'pages',  Component:Pages },
            { name: 'Мэдэгдэл илгээх', path: 'inapp', Component:InApp },
            { name: 'Web Builder', push:true, path: '_playground', pushLink:`https://www.builder.siro.mn` },
        ]
    },

    { name: 'Контент удирдах', path: 'content/*', icon:Storage, Component:ContentRoute },
    { name: 'Форм удирдах', path: 'form/*', icon:Form, Component:FormRoutes },
    { name: 'Media Library', path: 'media', icon: Media, Component:MediaLibrary },
   
    {
        name: 'Тохиргоо', path: 'settings', icon: Settings,
        subMenu: [
            { name: 'Хэрэглэгчийн эрх', path: '', Component:RolesPage },
            { name: 'Хэрэглэгчид', path: 'users', Component:Users },
            // { name: 'Үндсэн тохиргоо', path: 'mainsettings', Component:MainSettings },

        ]
    },
]


// const CollectionData = React.lazy(() => import("pages/storefront/content/collectiondata/index"));
const CollectionData = React.lazy(() => import("pages/storefront/content/ContentAction"));

export const content = [
    { name: 'Контент', path: '', Component:Content },
    {  name: 'Контент бэлдэх', hide:true, path: 'collectiondata',
     ...CoreDynamic[coretypes.ct],
     subMenu: [
        {...CoreDynamic[coretypes.ct].sub},
        { name: '#',  path: ':typeid', Component:CollectionData },
        { name: '#', path: ':typeid/:handle',  Component:HandleContent },
    ]
    },
    // {
    //     name: 'Контент удирдах', path: 'collectiontype', icon:Storage,
    //     ...CoreDynamic[coretypes.ct],
    //     subMenu: [
    //         {...CoreDynamic[coretypes.ct].sub},
    //         { name: '#', path: ':typeid', Component:CollectionType },
    //     ]
    // },
]

export const forms = [
    { name: 'Форм', path: '', Component:DynamicForms },
    {
        name: 'Форм удирдах', path: 'formtype', icon: Form,
         ...CoreDynamic[coretypes.ft],
        subMenu: [
            {...CoreDynamic[coretypes.ft].sub},
            { name: '#', path: ':typeid', Component:FormType },
        ]
    },
    
    {  name: 'Форм дата', hide:true, path: 'formdata',
         ...CoreDynamic[coretypes.ft],
        subMenu: [
            {...CoreDynamic[coretypes.ft].sub},
            { name: '#',  path: ':typeid', Component:FormData },
            // { name: '#', path: ':typeid/:handle',  Component:HandleContent },
        ]
    },
]
// { name: 'Контент удирдах', path: 'collection',  icon: RiLayoutFill, ...CoreDynamic[coretypes.ct]},
// { name: 'Форм удирдах', path: 'formtype', icon: FaListAlt, ...CoreDynamic[coretypes.ft]},
