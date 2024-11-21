import React, { useState } from 'react'
import request from 'utils/request'
import { useParams, useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { useMutation } from '@tanstack/react-query'
import { GiDesertEagle } from 'react-icons/gi'
import { Button, Dialog } from 'components/custom'
import { TbWorldWww } from 'react-icons/tb'
import DeleteContent from 'components/DeleteContent'
import PermissionWrapper, { permissionKey } from 'components/PermissionWrapper'

// delete ni ajillahgui baigaa
const DeleteWeb = () => {
   const navigate = useNavigate()
   const { storeid } = useParams()
   const [confirm, setConfirm] = useState(false)
   const { isLoading, mutate } = useMutation({
      mutationFn: () => request({ url: `web/${storeid}`, method: 'delete' }),
      onSuccess: () => {
         navigate('/')
      },
   })

   const finalDelete = () => {
      mutate()
   }

   return (
      <div>
         <Container>
            <div className="rows">
               <div className="delete_par">
                  <div className="label">Вебийг бүхэлд нь устгах</div>
                  <PermissionWrapper accessKey={permissionKey.delete_web}>
                     <Button icon={<GiDesertEagle />} loading={isLoading} onClick={() => setConfirm(true)} danger>
                        {/* <div className="btn_text"> */}
                        <TbWorldWww /> Устгах
                        {/* </div> */}
                     </Button>
                  </PermissionWrapper>
               </div>
            </div>
            <Dialog
               //    title={confirm}
               open={confirm}
               onCancel={() => setConfirm(false)}
            >
               <DeleteContent isLoading={isLoading} modal={setConfirm} handle={finalDelete} />
            </Dialog>
         </Container>
      </div>
   )
}

export default DeleteWeb

const Container = styled.div`
   background-color: ${(props) => props.theme.boxBackground};
   // padding: 30px 0px;
   .label {
      margin-bottom: 16px;
      font-size: ${(props) => props.theme.fs2};
      color: ${(props) => props.theme.lightTextColor};
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
   .delete_par {
      button {
         width: 200px;
      }
   }
   .rows {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-column-gap: 20px;
   }
`
