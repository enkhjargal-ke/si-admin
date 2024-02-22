import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import request, { useReFetch } from 'utils/request';
import { useMutation } from '@tanstack/react-query';
import { TextInput, Button, SelectInput, Dialog, Skeleton } from 'components/custom';
import { actionTypes } from 'utils/config/enums';
import styled from 'styled-components';
import { TbArrowGuide } from 'react-icons/tb';
import { qKey } from 'utils/config/queryKeys';
import DeleteContent from 'components/DeleteContent';
import { IconImage } from '.';
import messageAlert from 'utils/MessageAlert';
import Checksvg from 'components/custom/utils/Checksvg';

const Action = ({ selected, handle, available, totalMethod }) => {
   const [guide, setGuide] = useState(false);
   const [choose, setChoose] = useState({});
   const { handleSubmit, control, reset } = useForm();

   useEffect(() => {
      if (selected?.passSelect) {
         setChoose(totalMethod?.find((item) => item.key === selected?.passSelect));
      } else if (totalMethod?.length > 0) {
         if (selected.type === 'add') {
            setChoose(available?.at(0));
         } else {
            const found = totalMethod.find((item) => item.key === selected?.data?.method);
            setChoose(found);
         }
      }

      if (selected.type !== 'add') {
         reset(selected.data);
      }
   }, [selected.isOpen]);

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.payment,
            url: `credential${selected.data?.id ? `/${selected.data?.id}` : ``}`,
            method: actionTypes[selected.type]?.method,
            body: { ...body, method: choose?.key },
            successAlert: true,
         }),
      onSuccess: () => {
         useReFetch(qKey.credential);
         useReFetch('fields');
         useReFetch(qKey.methodlist);
         handle(false, 'add');
      },
   });

   if (selected.type === 'delete') return <DeleteContent handle={() => mutate({})} modal={handle} isLoading={isLoading} />;

   if (available?.length === 0) {
      return <div>Хоосон байна</div>;
   }

   return (
      <StyledAction
         onSubmit={(e) => {
            e.stopPropagation();
            handleSubmit((data) => mutate(data))(e);
         }}
      >
         <div className="row">
            <IconImage image={choose?.icon_url} />
            <SelectInput
               name="selectkey"
               value={choose?.key}
               onChange={(value) => {
                  setChoose(totalMethod.find((item) => item.key === value));
               }}
               isDisabled={selected.type !== 'add'}
               isClearable={false}
               options={selected.type !== 'add' ? totalMethod : available}
               selectValue="key"
               selectLabel="name"
            />
         </div>

         {Object.keys(choose?.actionConfig ?? {})?.map((item, index) => {
            return (
               <div key={index}>
                  <TextInput
                     rules={{ required: `${choose.actionConfig[item]?.fieldname} оруулна уу` }}
                     name={item}
                     control={control}
                     placeholder={choose.actionConfig[item]?.fieldname}
                     label={choose.actionConfig[item]?.fieldname}
                  />
               </div>
            );
         })}

         <div className="button_par">
            {choose?.guide ? (
               <Button onClick={() => setGuide(true)} type="button" variant="default" icon={<TbArrowGuide />}>
                  Заавар харах
               </Button>
            ) : (
               <span />
            )}

            <Button loading={isLoading} type="submit" icon={actionTypes[selected.type]?.icon}>
               {actionTypes[selected.type]?.button_text}
            </Button>
         </div>

         <Dialog depth={1} drawer width={600} title="Заавар" open={guide} onCancel={() => setGuide(false)}>
            <Guide data={choose} />
         </Dialog>
      </StyledAction>
   );
};

export default Action;

const StyledAction = styled.form`
   .row {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 18px;
   }
   .button_par {
      display: flex;
      justify-content: space-between;
      gap: 15px;
      padding-top: 30px;
      button {
         display: flex;
         align-items: center;
         svg {
            font-size: 17px;
         }
      }
   }
`;

const Guide = ({ data }) => {
   return (
      <StyledGuide>
         <div className="title">{data?.key} - тохиргоо хийх заавар</div>
         <div
            className="section_item"
            dangerouslySetInnerHTML={{
               __html: data?.guide ?? '',
            }}
         />
      </StyledGuide>
   );
};

const StyledGuide = styled.div`
   padding: 20px 0px;
   .section_item {
      padding: 15px 40px;
   }
   .title {
      margin-bottom: 15px;
      padding: 20px;
      padding-top: 0px;
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
      font-size: ${(props) => props.theme.fs2};
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
`;

import { SlClose } from 'react-icons/sl';

export const TestAction = ({ selected }) => {
   const [addition, setAddition] = useState({ isStorePay: false, mobile_number: '' });
   const { mutate, isLoading, isSuccess } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.payment,
            url: `invoice/test`,
            method: `post`,
            body: { ...selected.data, ...(body ?? {}) },
            successAlert: true,
         }),
      onSettled: () => setAddition({ isStorePay: false, mobile_number: '' }),
   });

   useEffect(() => {
      if (selected.isOpen) {
         if (selected.data.method === 'storepay') {
            setAddition({ isStorePay: true, mobile_number: '' });
         } else {
            mutate({});
         }
      }
   }, [selected.isOpen]);

   const Final = (data) => {
      if (selected.data.method === 'storepay') {
         if (addition.mobile_number?.toString()?.length !== 8) {
            messageAlert('Утасны дугаараа зөв оруулна уу', 'error');
         } else {
            mutate({ mobile_number: data.mobile_number?.toString() });
         }
      }
   };

   return (
      <StyledTest>
         <div className="header">
            <IconImage image={selected?.data?.icon_url} />
            <h2>{selected?.data?.name}</h2>
         </div>
         <div className="body_sector">
            {addition.isStorePay ? (
               <>
                  <TextInput
                     label="Утасны дугаар"
                     placeholder="Утасны дугаар"
                     value={addition?.mobile_number}
                     type="number"
                     onChange={(_, value) => setAddition({ isStorePay: true, mobile_number: value })}
                  />
                  <Button onClick={() => Final(addition)} loading={isLoading} type="button">
                     Шалгах
                  </Button>
               </>
            ) : isLoading ? (
               <Skeleton height="260px" />
            ) : (
               <div className="final_parent">
                  {isSuccess ? <Checksvg /> : <SlClose className="close" />}
                  <div className="final_message">{isSuccess ? `Тохиргоо амжилттай холбогдсон байна` : `Тохиргоо алдаатай байна`}</div>
               </div>
            )}
         </div>
      </StyledTest>
   );
};

const StyledTest = styled.div`
   .close {
      font-size: 96px;
      color: ${(props) => props.theme.dangerColor};
   }
   .body_sector {
      height: 300px;
      padding: 25px;
      button {
         margin-left: auto;
         margin-top: 40px;
      }
      .final_parent {
         display: flex;
         flex-direction: column;
         align-items: center;
         gap: 50px;
         .final_message {
            text-align: center;
            font-size: ${(props) => props.theme.fs6};
            font-weight: ${(props) => props.theme.fontSemiBold};
         }
      }
   }
   .header {
      display: flex;
      gap: 15px;
      align-items: center;
      margin-bottom: 30px;
      padding: 30px 25px;
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
   }
`;
