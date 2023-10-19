import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import request from 'miscs/request';
import { afterSuccess } from 'miscs/request';
import CheckboxComponent from 'components/library/Checkbox';
// import axios from 'axios';
import ChooseTemplate from './ChooseTemplate';
import ButtonComponent from 'components/library/Button';
import TextInput from 'components/Inputs/TextInput';
import styled from 'styled-components';
import { Steps } from 'antd';
import { useMutation } from '@tanstack/react-query';
// import { message } from 'antd';

const initial = { name: '', description: '', freetrial: true, domain:'' };
// [ LANDING, BLOG, STORE ]

const WebCreateAction = ({ setModalOpen, select }) => {
   const [steps, setSteps] = useState(1);

   useEffect(() => {
      if (select.type === 'edit') return setSteps(2);
   }, [select.type]);

   const { mutate, isLoading, data } = useMutation({
      mutationFn: (data) =>
         request({ url: `web${data.method === 'put' ? `/${data.body?.id}` : ``}`, method: data.method, body: data.body }),
      onSuccess: (data) => {
         afterSuccess({ id: 'web', resdata: data, type: 'add' });
         setSteps(2);
         // reset(initial);
         // setModalOpen(false);
      },
   });

   return (
      <>
         <StepHeader>
            <Steps current={steps} items={[{ title: 'Бүртгэл үүсгэх' }, { title: 'Сайт үүсгэх' }, { title: 'Загвар сонгох' }]} />
         </StepHeader>
         {steps === 1 ? (
            <WebAction mutate={mutate} isLoading={isLoading} setSteps={setSteps} />
         ) : (
            <ChooseTemplate
               //  mutate={mutate}
               setSteps={setSteps}
               setModalOpen={setModalOpen}
               webdata={select.type === 'edit' ? select.data : data}
            />
         )}
      </>
   );
};

export default WebCreateAction;

const StepHeader = styled.div`
   padding: 15px 0px;
   padding-bottom: 65px;
`;


const WebAction = ({ mutate, isLoading, 
   // setSteps 
}) => {
   // const [ steps, setSteps ] = useState(1)

   const { handleSubmit, control } = useForm({
      defaultValues: initial,
      mode: 'all',
   });

   const submitHandle = async (data) => {
      // const res = await axios.get(`${window.urls.web}check_domain_name?domain=${data.key}.siro.mn`, {
      //    headers: { Authorization: `Bearer ${getJwt()}` },
      // });
      // if (res.data.data) {
      mutate(
         {
            method: 'post',
            body: {
               ...data,
               // domain: `${data.key}.siro.mn`,
               renderData: {
                  // initials: {
                  //    chooseTemplate: false, // -- false bolgo #####
                  // },
                  font: [
                     {
                        key: 'inter',
                        url: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
                        value: 'inter',
                     },
                  ],
                  color: [
                     {
                        key: 'Үндсэн өнгө',
                        value: '#4945ff',
                     },
                  ],
                  mainconfig: {
                     title: data.name,
                     description: data.description,
                     // thumbnail: 'https://www.admin.siro.mn/img/siro.svg',
                     // thumbnail_sm: 'https://www.admin.siro.mn/img/siro.svg',
                  },
               },
            },
         },
         // {
         //    onSuccess: (data) => {
         //       // afterSuccess({ id: 'web', resdata: data, type: 'add' });
         //       // setSteps(2);
         //       // reset(initial);
         //       // setModalOpen(false);
         //    },
         // }
      );
      // } else {
      //    setError('key', { message: 'Энэ нэрийг ашиглах боломжгүй байна..' });
      // }
   };

   return (
      <FormContainer onSubmit={handleSubmit(submitHandle)}>
         <div className="row">
            <TextInput
               label="Сайтын нэр"
               name="name"
               control={control}
               rules={{
                  required: 'Сайтын нэрийг оруулна уу',
                  maxLength: {
                     value: 15,
                     message: 'Үсэгний урт 15-аас ихгүй байх',
                  },
                  minLength: {
                     value: 3,
                     message: 'Үсэгний урт 3-аас багагүй байх',
                  },
               }}
               placeholder="Сайтын нэр оруулах"
            />
            <TextInput
               addonBefore="http://"
               addonAfter=".siro.mn"
               label="Домайн нэр оруулах"
               name="domain"
               control={control}
               rules={{
                  required: 'Домайн нэр ээ оруулна уу',
                  maxLength: {
                     value: 15,
                     message: 'Үсэгний урт 15-аас ихгүй байх',
                  },
                  minLength: {
                     value: 3,
                     message: 'Үсэгний урт 3-аас багагүй байх',
                  },
                  pattern: {
                     value: /^[a-z0-9]+$/,
                     message: 'Зөвхөн жижиг энгийн англи текст болон тоо ашиглана зай авалгүйгээр',
                  },
               }}
               placeholder="Домайн нэр оруулах. Жнь: "
            />
         </div>

         <div className="row">
            <label className={`checkbtn active`}>
               <CheckboxComponent checked={true} />
               {/* id="trial" checked={freeTrial} onChange={(e) => setFreeTrial(e.target.checked)} */}
               <div className="one_line">Үнэгүй 7 / өдөр ашиглах</div>
            </label>
            <TextInput label="Тайлбар" name="description" control={control} placeholder="Тайлбар..." />

         </div>

         <div className="buttons_par">
            <ButtonComponent loading={isLoading} htmlType="submit" style={{ minWidth: `160px` }}>
               Сайт үүсгэх
            </ButtonComponent>
         </div>
      </FormContainer>
   );
};

// export default WebAction;

const FormContainer = styled.form`
   .row {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-gap: 40px;
      align-items: center;
   }
   .checkbtn {
      display: flex;
      align-items: center;
      height: fit-content;
      gap: 14px;
      margin-bottom: 12px;
      border: 1px solid ${(props) => props.theme.sectionBorderColor};
      cursor: pointer;
      border-radius: ${(props) => props.theme.borderRadius};
      padding: 7.6px 18px;
      user-select: none;
      &:hover {
         background-color: ${(props) => props.theme.inputBackground};
      }
   }
   .active {
      border: 1px solid ${(props) => props.theme.mainColor};
      color: ${(props) => props.theme.mainColor};
   }
   .buttons_par {
      padding-top: 15px;
      display: flex;
      justify-content: flex-end;
   }
`;
