// import React, { useState } from 'react'
// import { useForm, useFieldArray } from 'react-hook-form'
// import { useNavigate, useParams } from 'react-router-dom'
// import Header from 'components/layouts/Header'
// import { Button, TextInput, SelectInput, Checkbox, Dialog } from 'components/custom' // SelectInput // Popover

// const initial = {
//    title: '',
//    description: '',
//    condition: [],
// }

// const MembershipAction = (props) => {
//    const navigate = useNavigate()
//    const { typeid, storeid } = useParams()
//    const isCreate = typeid === 'create'
//    const [deleteAction, setDeleteAction] = useState(false)
//    const { handleSubmit, control } = useForm({ defaultValues: initial })

//    const submitHandle = (data) => {
//      console.log(data)
//    }

//    return (
//       <form onSubmit={handleSubmit(submitHandle)}>
//          <Header
//             headAction={
//                !isCreate && (
//                   <Button danger onClick={() => setDeleteAction(true)} type="button">
//                      Устгах
//                   </Button>
//                )
//             }
//             headerAsset={props?.headerAsset}
//             title="Гишүүнчлэл"
//             btntext="Хадгалах"
//             htmlType="submit"
//          />
//       </form>
//    )
// }

// export default MembershipAction


import React from 'react'

const Action = () => {
  return (
    <div>
      
    </div>
  )
}

export default Action
