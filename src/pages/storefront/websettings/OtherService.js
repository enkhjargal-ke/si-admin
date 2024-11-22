import { Button } from 'components/custom' // Switch
import React from 'react'
import messageAlert from 'utils/MessageAlert'
import { useMutation, useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import styled from 'styled-components'
import { useParams } from 'react-router-dom'
import DeleteWeb from './DeleteWeb'
import { qKey } from 'utils/config/queryKeys'
import { WrapperBox } from 'utils/elements/Styles'
import WebBranch from './branch/index'
// import Accordning from 'components/custom/Accordning';

const OtherService = () => {
   // const { storeid } = useParams()
   // const [webData, setWebData] = useState({})
   // const web = queryData('web', storeid)

   const { data: dataBranch, isLoading: branchLoading } = useQuery({ queryKey: [qKey.web_branch], queryFn: () => request({ url: `web-branch` }) })

   // const { mutate: webMutate } = useMutation({
   //    mutationKey: [qKey.web],
   //    mutationFn: (body) => request({ mainUrl: window.urls.web, body: body, url: `web/${storeid}`, method: 'put' }),
   //    onSuccess: (resdata) => {
   //       setWebData(resdata)
   //       messageAlert(`Preview mode ( ${resdata.previewModeOn ? `ON` : `OFF`} )`)
   //    },
   // })

   // useEffect(() => {
   //    setWebData(web)
   // }, [])
   
   // const switchPreview = (e) => {
   //    webMutate({ ...webData, previewModeOn: e })
   // }

   return (
      <Container>
         <WrapperBox padding="25px" margin="0 0 25px 0" className="row">
            {/* {!dataBranch?.length > 0 && (
               <>
                  <RedepoloyBtn />
                  <div className="btn_par">
                     <div className="label">Preview mode</div>
                     <div>
                        <Switch checked={webData.previewModeOn} onChange={switchPreview} />
                     </div>
                  </div>
               </>
            )} */}
            <DeleteWeb />
         </WrapperBox>
         <WebBranch {...{ dataBranch, branchLoading }} />
      </Container>
   )
}

export default OtherService

export const RedepoloyBtn = ({ isFlexRow, branchname }) => {
   const { storeid } = useParams()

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
      mutationFn: () => request({ mainUrl: window.urls.web, url: `web/redeploy/${storeid}`, method: 'post', body: { branch: branchname } }),
      onSuccess: () => {
         messageAlert('Хүсэлт амжилттай')
         refetch()
      },
   })

   return (
      <div className="btn_par">
         {!isFlexRow && <div className="label">Redeploy</div>}
         <Button loading={isLoading || statusDetail?.deploymentStatus === 'DEPLOYING'} onClick={mutate}>
            Redeploy
         </Button>
      </div>
   )
}

const Container = styled.div`
   .row {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 20px;
      background-color: ${(props) => props.theme.boxBackground};
      border-radius: ${(props) => props.theme.halfBorderRadius};
      box-shadow: rgba(33, 33, 52, 0.1) 0px 1px 4px;
   }
   .btn_par {
      width: 50%;
      display: flex;
      flex-direction: column;
      gap: 12px;
   }
`
