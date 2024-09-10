import React from 'react'
import {  Skeleton } from 'components/custom'
import LoyaltyStarter from './LoyaltyStarter'
import LoyaltyHome from './LoyaltyHome'
import { useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import { qKey } from 'utils/config/queryKeys'

// {
//    "trigger_type": "signup",
//    "condition_type": "confirm"
//  },
//  {
//    "trigger_type": "paid",
//    "condition_type": "every_instance"
//  },
//  {
//    "trigger_type": "paid",
//    "condition_type": "greater_than"
//  },
//  {
//    "trigger_type": "paid",
//    "condition_type": "sequence_order"
//  },
//  {
//    "trigger_type": "paid",

const index = (props) => {
   const { data, isLoading } = useQuery({ queryKey: [qKey.earn_list], queryFn: () => request({ mainUrl: window.urls.order, url: 'loyalty-config/earn/list' }) })

   if (isLoading) {
      return <Skeleton styles="margin-top:10dvh;" height="80dvh" width="100%" />
   }

   return data.length > 0 ? <LoyaltyHome earnData={data?.[0]} props={props} /> : <LoyaltyStarter />
}

export default index

