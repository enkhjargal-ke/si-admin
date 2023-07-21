import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import Field from '../../components/Field';
import HandleContent from './HandleInputs';
import Modal from 'components/library/Modal';
import DynamicInputs from 'miscs/DynamicInputs';
import { useMutation, useQuery } from '@tanstack/react-query';
import request, { useReFetch } from 'miscs/request';

const type = {
   add: {
      button_text: 'Нэмэх',
      method: 'post',
      url: 'createCtField',
   },
   edit: {
      button_text: 'Хадгалах',
      method: 'put',
      url: 'updateCtField',
   },
   delete: {
      button_text: 'Устгах',
      method: 'delete',
      url: 'deleteCtField',
   },
};

const SelectComponent = ({ setDataSource, setSelectedInp, dataSource, selected: selectedExist, storeid }) => {
   const { isLoading, mutate } = useMutation({
      mutationFn: (body) =>
         request({
            restype: 'elastic',
            mainUrl: window.urls.elasticsearch,
            headerBody: { webId: storeid },
            url: `/collection/ct/${body.url}`,
            method: body.method,
            body: body.data,
         }),
   });

   const [modalOpen, setModalOpen] = useState(false);

   // 1 deer 2 darahad changes sonsoj chadahgui baigaaa
   useEffect(() => {
      if (selectedExist.type !== 'add' || selectedExist.inside) {
         setSelectedInp((prev) => ({ ...prev, inside: false, isOpen: false }));
         setModalOpen(true);
      } else {
         setModalOpen(false);
      }
   }, [selectedExist.type, selectedExist.data, selectedExist.isOpen]);

   const selectName = (data) => {
      const filtered = dataSource.fields?.filter((item) => item.label !== selectedExist?.data?.label);
      const detect = filtered?.find((item) => item.label === data.label);
      if (detect) {
         return { field: 'label', error: { type: 'manual', message: 'Нэр давхцаж байна' } };
      }

      if (dataSource._id) {
         let bodyData = {
            _id: dataSource._id,
            field: { order: dataSource.fields.length + 1, required: true, ...selectedExist.data, ...data },
         };
         if(selectedExist.type === 'delete'){
            bodyData = { _id: dataSource._id, key: selectedExist.data.key }
         }
         mutate({
            method: type[selectedExist.type].method,
            url: type[selectedExist.type].url,
            data: bodyData,
         },{
                onSuccess: () => {
                    useReFetch('collection', dataSource._id)
                    setModalOpen(false)
                },
                // onSettled: () =>  setModalOpen(false)
            }
         );
      } else {
         if (selectedExist?.data?.label) {
            setDataSource((prev) => ({
               ...prev,
               fields: [...prev.fields.filter((item) => item.label !== selectedExist?.data?.label), { ...selectedExist.data, ...data }],
            }));
         } else {
            setDataSource((prev) => ({
               ...prev,
               fields: [...prev.fields, { ...selectedExist.data, order: prev.fields.length + 1, ...data }],
            }));
         }
         setModalOpen(false);
      }
   };

   return (
      <Container>
         <div className="component-wrap">
            {Object.keys(DynamicInputs).map((instance, i) => (
               <div
                  onClick={() => {
                     setSelectedInp((prev) => ({ ...prev, inside: true, data: { type: instance } }));
                  }}
                  className="component"
                  key={i}
               >
                  <Field data={DynamicInputs[instance]} />
               </div>
            ))}
         </div>

         <Modal
            title={
               <ModalHeader>
                  <img src={DynamicInputs[selectedExist?.data?.type]?.icon} alt="svgs" className="mdl_img" />
                  {DynamicInputs[selectedExist?.data?.type]?.title}
               </ModalHeader>
            }
            width={500}
            open={modalOpen}
            onCancel={() => setModalOpen(false)}
            footer={null}
         >
            <HandleContent isLoading={isLoading} inputs={true} selected={selectedExist} selectName={selectName} />
         </Modal>
      </Container>
   );
};

export default SelectComponent;

const ModalHeader = styled.div`
   display: flex;
   align-items: center;
   gap: 15px;
   .mdl_img {
      width: 30px;
   }
`;

const Container = styled.div`
   padding: 15px 0;
   .component-wrap {
      display: flex;
      gap: ${(props) => props.theme.LayoutGap}px;
      width: 100%;
      flex-wrap: wrap;
      .component {
         width: calc((100% - ${(props) => props.theme.LayoutGap}px) / 2);
      }
   }
`;
