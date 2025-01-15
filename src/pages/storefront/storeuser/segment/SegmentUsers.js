import React from 'react'
import Header from 'components/layouts/Header'
import { useQuery, useMutation } from '@tanstack/react-query'
import request from 'utils/request'
import { qKey } from 'utils/config/queryKeys'
import { RiFileExcel2Line } from 'react-icons/ri'
import { Table, Button } from 'components/custom'
// import Action from './Action'

export const useSegmentUsers = ({ segment_id }) => {
   return useQuery({
      enabled: !!segment_id,
      queryKey: [qKey.segment, `users/${segment_id}`],
      queryFn: () => request({ mainUrl: window.urls.userservice, url: `segment/users/${segment_id}` }),
   })
}

const SegmentUsers = ({ segment_id, segment_name }) => {
   //    const [select, setSelect] = useState({ isOpen: false, type: 'add', data: {} })
   const { isLoading, data = [] } = useSegmentUsers({ segment_id })

   //    const handle = (isOpen, type, data) => {
   //       setSelect({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
   //    }

   const { isFetching: excelLoading, mutate: downloadMutate } = useMutation({
      mutationFn: () =>
         request({
            mainUrl: window.urls.userservice,
            url: `segment/users/export?segment_id=${segment_id}`,
            fullResponse: true,
            responseType: 'blob',
         }),
      onSuccess: (resdata) => {
         const url = URL.createObjectURL(new Blob([resdata], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }))
         const link = document.createElement('a')
         link.href = url
         link.setAttribute('download', `${segment_name}.xlsx`)
         link.click()
      },
   })

   return (
      <>
         <Header style="padding-bottom: 12px; .text{font-size:16px;}" title="Хэрэглэгчдийн жагсаалт" />
         <Table
            loading={isLoading}
            columns={userColumnDef}
            // action={handle}
            data={data}
            isHideColumnAction
            headAction={
               <Button disabled={data.length === 0} loading={excelLoading} onClick={() => downloadMutate()} variant="secondary" sizes="sm" fullradius icon={<RiFileExcel2Line />}>
                  Татах
               </Button>
            }

            // additionalBtn={({ data }) => (
            //    <div onClick={() => handle(true, 'copy', data)} className="action">
            //       <BiDuplicate />
            //    </div>
            // )}
            // headAction={<Button sizes='sm' onClick={() => handle(true, 'add')} fullradius icon={<IoAdd />} variant="primary">Нэмэх</Button>}
         />
      </>
   )
}

export default SegmentUsers

const userColumnDef = [
   {
      header: 'Хэрэглэгчийн нэр',
      accessorKey: 'firstName',
   },
   {
      header: 'Утасны дугаар',
      accessorKey: 'phoneNumber',
   },
   {
      header: 'Е-мэйл хаяг',
      accessorKey: 'email',
   },
]
