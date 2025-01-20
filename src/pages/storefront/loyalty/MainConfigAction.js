import React, { useEffect, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import styled from 'styled-components'
import { useQuery, useMutation } from '@tanstack/react-query'
import request, { useReFetch } from 'utils/request'
import { SelectInput, Switch, TextInput, Table, Button, Dialog } from 'components/custom'
import { Loyalty_Product, Loyalty_Book, Loyalty_Signup } from 'components/svgs/advanced'
import { qKey } from 'utils/config/queryKeys'
import DeleteContent from 'components/DeleteContent'

export const rewardType = [
   { value: 'fixed', label: 'Тогтмол оноогоор' },
   { value: 'rate', label: 'Үнийн дүнгийн хувиар' },
]

const initial = {
   trigger_type: '',
   condition_type: '',
   is_active: true,
   reward_type: '', // fixed | rate
   reward_amount: '',
   on_order: true,
   on_res: true,
   on_book: true,
   on_trip: true,
   reward_rate: 100, // togtmol 100% aar yvj bga odoogoor
   condition_value: 0, //  sequence_order, per_instance - zowhon ene 2 deer ajillana ( 2 dahi hudaltan avaltan deer geh met )
   // trigger_type: '',
   // tier_id: '',
}

export const getRefConfig = () => {
   return useQuery({ queryKey: ['ref/config'], queryFn: () => request({ mainUrl: window.urls.order, url: 'loyalty-config/ref/list', method: 'post' }) })
}

const MainConfigAction = ({ onSuccessed, earnData, createdWays, actionType }) => {
   const [confirmDelete, setConfirmDelete] = useState(false)
   const { data, isLoading } = getRefConfig()
   const { control, setValue, watch, handleSubmit, reset } = useForm({ defaultValues: initial })

   useEffect(() => {
      if (earnData) {
         reset(earnData)
      }
   }, [])

   const { mutate, isLoading: mutateLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            url: `loyalty-config/earn/${earnData?.id ? `update/${earnData?.id}` : `create`}`,
            method: earnData?.id ? 'put' : 'post',
            body: body,
            successAlert: true,
         }),
      onSuccess: (resdata) => {
         onSuccessed(resdata)
         useReFetch(qKey.earn_list)
      },
   })

   const { mutate: TrierMutate } = useMutation({
      mutationFn: () => request({ mainUrl: window.urls.order, url: 'loyalty-config/tier/create', method: 'post', body: { name: 'user' } }),
      onSuccess: (resdata) => {
         mutate({ ...watch(), tier_id: resdata?.id })
      },
   })

   // /loyalty-config/earn/delete/{ruleid}

   const { mutate: deleteMutate, isLoading: deleteLoading } = useMutation({
      mutationFn: () =>
         request({
            mainUrl: window.urls.order,
            url: `loyalty-config/earn/delete/${earnData?.id}`,
            method: `delete`,
         }),
      onSuccess: () => {
         onSuccessed()
         useReFetch(qKey.earn_list)
      },
   })

   const onSubmit = (data) => {
      if (earnData?.id) {
         mutate(data)
      } else {
         TrierMutate()
      }
   }

   return (
      <StyledMainConfig onSubmit={handleSubmit(onSubmit)}>
         <Dialog depth={2} open={confirmDelete} onCancel={() => setConfirmDelete(false)}>
            <DeleteContent handle={() => deleteMutate()} modal={(e) => setConfirmDelete(e)} isLoading={deleteLoading} />
         </Dialog>
         <div className="row">
            <SelectInput
               isLoading={isLoading}
               name="condition_type"
               control={control}
               label="Дүрэмний төрөл"
               rules={{ required: 'Дүрэмний төрөл сонгоно уу' }}
               isDisabled={actionType === 'edit'}
               options={actionType === 'edit' ? data : data?.filter((item) => !createdWays?.includes(item.condition_type)) ?? []}
               selectValue="condition_type"
               onChange={(val) => {
                  setValue('trigger_type', data?.find((item) => item.condition_type === val?.condition_type)?.trigger_type ?? '')
                  if (val?.condition_type === 'confirm') {
                     setValue('reward_type', 'fixed')
                  }
                  if (val?.condition_type === 'greater_than') {
                     setValue('reward_type', 'fixed')
                  }
               }}
            />
            <Controller
               name="is_active"
               control={control}
               render={({ field }) => {
                  return <Switch checked={field.value} onChange={(e) => field.onChange(e)} label="Нээлттэй эсэх" />
               }}
            />
         </div>
         <div className="row row_v2">
            {watch('condition_type') === 'greater_than' ? (
               <TextInput
                  addonAfter="₮"
                  rules={{ required: `Нөхцөлт дүнгээ оруулна уу` }}
                  control={control}
                  name="condition_value"
                  type="number"
                  placeholder="Үнийн дүн"
                  label="Нөхцөлт дүн"
                  tooltip="Энд оруулсан дүн-ээс дээш худалдан авалт хийх үеп оноо авна"
               />
            ) : (
               <SelectInput
                  isDisabled={watch('condition_type') === 'confirm' || watch('condition_type') === 'greater_than'}
                  rules={{ required: 'Онооны төрөл сонгоно уу' }}
                  control={control}
                  name="reward_type"
                  isLoading={isLoading}
                  label="Онооны төрөл"
                  options={rewardType}
               />
            )}

            <TextInput
               addonAfter={watch('reward_type') === 'rate' ? '%' : ''}
               rules={{ required: ` ${watch('reward_type') === 'rate' ? `Бодох хувь` : `Авах оноо`} оруулна уу` }}
               control={control}
               name="reward_amount"
               type="number"
               label={`${watch('reward_type') === 'rate' ? `Бодох хувь` : `Авах оноо`}`}
            />
         </div>

         {watch('trigger_type') === 'paid' && (
            <Table
               columns={columnDef}
               // action={() => null}
               // hideActionType="delete"
               // hideAction
               data={[
                  {
                     icon: <Loyalty_Product />,
                     title: 'Бүтээгдэхүүн худалдан авахад',
                     // description: '₮ 1 - зарцуулах бүрд → 1 оноо',
                     rowAction: setValue,
                     key: 'on_order',
                     isActive: watch('on_order'),
                  },
                  {
                     icon: <Loyalty_Book />,
                     title: 'Цаг захиалга хийхэд',
                     rowAction: setValue,
                     key: 'on_res',
                     isActive: watch('on_res'),
                  },
                  {
                     icon: <Loyalty_Signup />,
                     title: 'Буудал захиалга хийхэд',
                     rowAction: setValue,
                     // description: 'Шинэ бүртгэлд → 50 оноо',
                     key: 'on_book',
                     isActive: watch('on_book'),
                  },
                  {
                     icon: <Loyalty_Signup />,
                     title: 'Аялал захиалга хийхэд',
                     rowAction: setValue,
                     // description: 'Шинэ бүртгэлд → 50 оноо',
                     key: 'on_trip',
                     isActive: watch('on_trip'),
                  },
               ]}
               hideHead
               hidePagination
            />
         )}
         <div className="btn_par">
            <Button onClick={() => setConfirmDelete(true)} loading={deleteLoading} danger type="button" fullradius>
               Устгах
            </Button>
            <Button loading={mutateLoading} type="submit" fullradius>
               Хадгалах
            </Button>
         </div>
      </StyledMainConfig>
   )
}

// booking - uilchelgee zahialga, reser - oroo zahialga

export default MainConfigAction

const StyledMainConfig = styled.form`
   .row {
      display: grid;
      align-items: center;
      grid-template-columns: 1fr 1fr;
      gap: 50px;
   }
   .row_v2 {
      margin-bottom: 10px;
   }
   .btn_par {
      display: flex;
      justify-content: space-between;
      padding-top: 25px;
   }
   .tag {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 10px;
   }
`

const columnDef = [
   {
      header: '',
      accessorKey: 'icon',
      cell: ({ getValue }) => getValue(),
      size: 50,
   },
   {
      header: 'Оноо цуглуулах төрөл',
      accessorKey: 'title',
      // cell: ({ getValue, row }) => (
      //    <StyledTitle>
      //       <div className="title">{getValue()}</div>
      //       <div className="description">{row.original.description}</div>
      //    </StyledTitle>
      // ),
      // cell: ({ getValue, row }) => (
      //    <StyledTitle>
      //       <div className="title">{getValue()}</div>
      //       <div className="description">{row.original.description}</div>
      //    </StyledTitle>
      // ),
   },
   {
      header: 'Идэвхитэй эсэх',
      accessorKey: 'isActive',
      size: 80,
      cell: ({ getValue, row }) => {
         // console.log(row.original.rowAction())
         return <Switch onChange={(e) => row.original.rowAction(row.original.key, e)} checked={getValue()} />
      },
   },
]
