import React, { useEffect, useState } from 'react'
import Header from 'components/layouts/Header'
import { useParams } from 'react-router-dom'
import { Empty as EmptySVG } from 'components/svgs/advanced'
import EmptyState from 'components/EmptyState'
import { WrapperBox } from 'utils/elements/Styles'
// import { useWarning } from 'utils/hooks/useZustand';
import { TextInput, Button } from 'components/custom'
import { useForm } from 'react-hook-form'
import styled from 'styled-components'
import { useMutation } from '@tanstack/react-query'
import request, { queryData, useReFetch } from 'utils/request'
import { CommaToPrice } from '../../../utils/CellRenders'
import { qKey } from 'utils/config/queryKeys'
import PermissionWrapper, { permissionKey } from 'components/PermissionWrapper'

const initial = { delivery_price: '', delivery_price_threshold: '' }

const MainConfig = (props) => {
   const [success, setSuccess] = useState(false)
   const { storeid } = useParams()
   const data = queryData(qKey.orderconfig, storeid)

   const {
      control,
      handleSubmit,
      reset,
      formState: { isDirty },
   } = useForm({ defaultValues: initial })
   // const { setWarnAssets } = useWarning();

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            url: `config${data?.data ? `/${storeid}` : ``}`,
            method: data?.data ? 'put' : 'post',
            body: body,
            fullResponse: true,
            successAlert: true,
         }),
      onSuccess: (resdata) => {
         // setOrderConfig({ data: resdata.data, isCreated: true });
         useReFetch(qKey.orderconfig, storeid)
         // setWarnAssets({ key: 'orderconfig', isActive: false });
         reset(resdata.data)
      },
   })

   useEffect(() => {
      reset(data?.data ?? initial)
   }, [data?.data])

   function submitAction(data) {
      mutate({
         ...data,
         web_id: storeid,
         order_number_prefix: data.order_number_prefix ?? 'BB',
         delivery_price: CommaToPrice(data.delivery_price),
         delivery_price_threshold: CommaToPrice(data.delivery_price_threshold),
      })
   }

   const propsValue = !data?.data && !success ? { btntext: `${props.name} оруулах`, onClick: () => setSuccess(true) } : {}

   // delivery_price_threshold - 0 ued yahiig medehgui bn
   // left menu deer anhaaruulga hii

   return (
      <>
         <Header protectedKey={permissionKey.order_config} headerAsset={props?.headerAsset} title={props.name} {...propsValue} />
         <PermissionWrapper size="lg" accessKey={permissionKey.order_config}>
            {!data?.data && !success ? (
               <EmptyState icon={<EmptySVG />} action={() => setSuccess(true)} title={`${props.name} байхгүй байна`} actionTitle={`${props.name} оруулах`} />
            ) : (
               <WrapperBox padding="25px 40px">
                  <StyledForm onSubmit={handleSubmit(submitAction)}>
                     <div className="row">
                        <TextInput control={control} isNumeric name="delivery_price" label="Хүргэлтийн үнэ" placeholder="Хүргэлтийн үнэ" rules={{ required: 'Хүргэлтийн үнэ оруулна уу' }} />
                        <TextInput
                           control={control}
                           isNumeric
                           name="delivery_price_threshold"
                           label="Үнэгүй хүргэлгэх боломжтой доод үнийн дүн"
                           placeholder="Үнэгүй хүргэлгэх боломжтой доод үнийн дүн"
                           tooltip="Энэхүү оруулсан дүнгээс дээш захиалга хийхэд хүргэлт үнэгүй болно"
                           rules={{
                              required: 'Үнэгүй хүргэлгэх боломжтой доод үнийн дүн оруулна уу',
                           }}
                        />
                     </div>

                     <Button disabled={!isDirty} loading={isLoading} type="submit">
                        Хадгалах
                     </Button>
                  </StyledForm>
               </WrapperBox>
            )}
         </PermissionWrapper>
      </>
   )
}

export default MainConfig

const StyledForm = styled.form`
   display: flex;
   flex-direction: column;
   align-items: flex-end;
   .row {
      width: 100%;
      display: flex;
      gap: 40px;
   }
`
