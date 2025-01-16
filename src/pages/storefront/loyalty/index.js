import React from 'react'
import {  Skeleton } from 'components/custom'
import LoyaltyStarter from './LoyaltyStarter'
import LoyaltyAction from './LoyaltyAction'
import { useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import { qKey } from 'utils/config/queryKeys'

const index = (props) => {
   const { data, isLoading, refetch } = useQuery({ queryKey: [qKey.earn_list], queryFn: () => request({ mainUrl: window.urls.order, url: 'loyalty-config/earn/list' }) })

   if (isLoading) {
      return <Skeleton styles="margin-top:10dvh;" height="80dvh" width="100%" />
   }

   return data.length > 0 ? <LoyaltyAction refetch={refetch} earnData={data?.[0]} props={props} /> : <LoyaltyStarter />
}

export default index
