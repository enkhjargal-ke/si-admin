import { useEffect, useState } from 'react'
import RoutesStore from 'utils/routes/routesStore'
import { useQuery } from '@tanstack/react-query'
import request from 'utils/request'

const UseMenu = ({ storeid }) => {
   const [coreMenu, setCoreMenu] = useState([])
   const {
      data,
      isFetchedAfterMount,
      isLoading: menuLoading,
   } = useQuery({ queryKey: ['enabled-menus', storeid], queryFn: () => request({ mainUrl: window.urls.web, url: 'web/enabled-menu/list' }) })

   useEffect(() => {
      if (isFetchedAfterMount) {
         const tempMenu = []
         RoutesStore?.forEach((item) => {
            const foundParent = data?.find((el) => el.menu_key === item.path && !el.parent_key)
            const subMenus = []

            item.subMenu?.forEach((subitem) => {
               let subpath = subitem.path === '' ? item.path : subitem.path
               const foundSub = data?.find((el) => el.menu_key === subpath && el.parent_key === item.path)
               if (!foundSub) {
                  subMenus.push(subitem)
               } else {
                  if (foundSub.status) {
                     subMenus.push(subitem)
                  }
               }
            })

            if (!foundParent) {
               tempMenu.push({ ...item, subMenu: subMenus?.length > 0 ? subMenus : undefined })
            } else {
               if (foundParent.status) {
                  tempMenu.push({ ...item, subMenu: subMenus?.length > 0 ? subMenus : undefined })
               }
            }
         })
         setCoreMenu(tempMenu)
      }
   }, [storeid, isFetchedAfterMount])

   return { enabledMenu: coreMenu, menuLoading }
}

export default UseMenu
