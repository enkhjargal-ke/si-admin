import React, { useState } from 'react'
import { formatDateToCustomISO } from 'utils/config/CustomTimeZone'
import { Button, Dialog, Table, TextInput } from 'components/custom'
import DeleteContent from 'components/DeleteContent'
import { useParams } from 'react-router-dom'
import { IoMdAdd } from 'react-icons/io'
import { useForm } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import request, { useReFetch } from 'utils/request'
import { qKey } from 'utils/config/queryKeys'

const CouponCodes = ({ data }) => {
   const [select, setSelect] = useState({ isOpen: false })
   return (
      <>
         <Table
            // loading={couponLoading}
            columns={columnDef}
            hideActionType="edit"
            action={(cond, type, data) => setSelect({ isOpen: cond, type: type, data: data })}
            data={data?.couponCodes ?? []}
            headAction={
               <Button onClick={() => setSelect({ isOpen: true })} fullradius variant="secondary">
                  <IoMdAdd /> Купон код нэмэх
               </Button>
            }
            // headAction={<Button sizes='sm' onClick={() => handle(true, 'add')} fullradius icon={<IoAdd />} variant="primary">Нэмэх</Button>}
         />
         <Dialog title="Купон код" open={select.isOpen} onCancel={() => setSelect({ isOpen: false })}>
            <CodesAction select={select} config_id={data?.id} setSelect={setSelect} />
         </Dialog>
      </>
   )
}

export default CouponCodes

const CodesAction = ({ config_id, setSelect, select }) => {
   const { typeid } = useParams()
   const { handleSubmit, control } = useForm({ defaultValues: { code: '', count: 1 } })

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) => request({ mainUrl: window.urls.order, url: `coupon-config/${body.method === 'delete' ? `removeCode` : `addCode`}`, method: 'post', body: body }),
      onSuccess: () => {
         setSelect({ isOpen: false })
         useReFetch(qKey.coupon_config, typeid)
      },
   })

   if (select.type === 'delete') {
      return <DeleteContent modal={() => setSelect({ isOpen: false })} handle={() => mutate({ code: select?.data?.code, config_id:config_id, method: 'delete' })} />
   }

   return (
      <form
         //   onSubmit={handleSubmit(onSubmit)}

         onSubmit={(e) => {
            e.stopPropagation()
            handleSubmit((data) => mutate({ ...data, config_id: config_id }))(e)
         }}
      >
         <TextInput control={control} name="code" label="Код оруулах" rules={{ required: 'Код-оо оруулна уу' }} placeholder="Код оруулах" />
         <Button type="submit" loading={isLoading}>
            Хадгалах
         </Button>
      </form>
   )
}

const columnDef = [
   {
      header: 'Код',
      accessorKey: 'code',
   },
   {
      header: 'Үүсгэсэн',
      accessorKey: 'created_at',
      cell: ({ getValue }) => {
         return formatDateToCustomISO(new Date(getValue()))?.slice(0, 16)?.replace('T', ' / ')
      },
   },
   {
      header: 'Өөрчилсөн',
      accessorKey: 'updated_at',
      cell: ({ getValue }) => {
         return formatDateToCustomISO(new Date(getValue()))?.slice(0, 16)?.replace('T', ' / ')
      },
   },
]
