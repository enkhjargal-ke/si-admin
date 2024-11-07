import { Button, Switch } from 'components/custom'
import React, { useEffect, useState } from 'react'
import messageAlert from 'utils/MessageAlert'
import { useMutation, useQuery } from '@tanstack/react-query'
import styled from 'styled-components'
import request, { queryData } from 'utils/request'
import { useParams } from 'react-router-dom'
import DeleteWeb from './DeleteWeb'
import { qKey } from 'utils/config/queryKeys'
// import Accordning from 'components/custom/Accordning';

const OtherService = () => {
   const { storeid } = useParams()
   const [webData, setWebData] = useState({})
   const web = queryData('web', storeid)

   const { data: statusDetail, refetch } = useQuery({
      queryKey: [qKey.web, storeid],
      enabled: !!storeid,
      queryFn: () => request({ url: `web/${storeid}` }),
      // onError:() => removeCookie('defaultLang'),
      refetchOnWindowFocus: true,
      refetchInterval: 3000,
   })

   const { isLoading, mutate } = useMutation({
      mutationKey: ['redeploy'],
      mutationFn: () => request({ mainUrl: window.urls.web, url: `web/redeploy/${storeid}`, method: 'post' }),
      onSuccess: () => {
         messageAlert('Хүсэлт амжилттай')
         refetch()
      },
   })

   const { mutate: webMutate } = useMutation({
      mutationKey: [qKey.web],
      mutationFn: (body) => request({ mainUrl: window.urls.web, body: body, url: `web/${storeid}`, method: 'put' }),
      onSuccess: (resdata) => {
         setWebData(resdata)
         messageAlert(`Preview mode ( ${resdata.previewModeOn ? `ON` : `OFF`} )`)
      },
   })

   useEffect(() => {
      setWebData(web)
   }, [])

   const switchPreview = (e) => {
      webMutate({ ...webData, previewModeOn: e })
   }

   return (
      <Container>
         <div className="row">
            <div className="btn_par">
               <div className="label">Redeploy</div>
               <div>
                  <Button loading={isLoading || statusDetail?.renderData?.mainconfig?.deploymentStatus === 'DEPLOYING'} onClick={mutate}>
                     Redeploy
                  </Button>
               </div>
            </div>
            <div className="btn_par">
               <div className="label">Preview mode</div>
               <div>
                  <Switch checked={webData.previewModeOn} onChange={switchPreview} />
               </div>
            </div>
         </div>

         <DeleteWeb />
      </Container>
   )
}

export default OtherService

const Container = styled.div`
   background-color: ${(props) => props.theme.boxBackground};
   border-radius: ${(props) => props.theme.halfBorderRadius};
   box-shadow: rgba(33, 33, 52, 0.1) 0px 1px 4px;
   padding: 30px 50px;
   .row {
      display: flex;
   }
   .btn_par {
      width: 50%;
      display: flex;
      flex-direction: column;
      gap: 10px;
   }
`
