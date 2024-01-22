import React, { useState } from 'react';
import styled from 'styled-components';
import { WrapperBox } from 'utils/elements/Styles';
import { useQuery, useMutation } from '@tanstack/react-query';
import request from 'utils/request';
import RichText from 'pages/storefront/content/components/RichText';
import { Button } from 'components/custom';

// const instTypes = {
//    facebook_instruction: 'facebook',
//    google_instruction: 'google',
// };
const instTypes = [
   {
      slug: 'facebook_instruction',
      instructions: '',
   },
   {
      slug: 'google_instruction',
      instructions: '',
   },
];

const AuthInstructions = () => {
   const [values, setValues] = useState(instTypes);
   const { isLoading } = useQuery({
      queryKey: ['instr'],
      queryFn: () => request({ mainUrl: window.urls.userservice, url: 'admin/auth_instructions' }),
      onSuccess: (resdata) => {
         if (resdata?.length > 0) {
            setValues((prev) =>
               prev.map((item) => {
                  const found = resdata?.find((res) => res.key === item.slug);
                  if (!found) return item;
                  return { ...item, instructions: found.value };
               })
            );
         }
      },
   });

   const { mutate, isLoading: mutateLoading } = useMutation({
      mutationFn: (body) =>
         request({ method: 'post', body: body, mainUrl: window.urls.userservice, url: 'admin/auth_instructions', successAlert: true }),
   });

   const onChangeFunc = (name, value) => {
      setValues((prev) =>
         prev.map((item) => {
            if (item.slug !== name) return item;
            return { ...item, instructions: value };
         })
      );
   };

   return (
      <StyledInst padding="30px">
         {!isLoading &&
            values.map((item, index) => {
               // const found = data?.find((el) => el.key === item);
               return (
                  <div className="section" key={index}>
                     <h2>{item.slug}</h2>
                     <RichText name={item.slug} value={item?.instructions ?? ''} setChange={onChangeFunc} />
                     <Button onClick={() => mutate(item)} loading={mutateLoading}>
                        Хадгалах / {item.slug}
                     </Button>
                  </div>
               );
            })}
      </StyledInst>
   );
};

export default AuthInstructions;

const StyledInst = styled(WrapperBox)`
   display: flex;
   flex-direction: column;
   gap: 30px;
   margin-top: 25px;
   margin-bottom: 50px;
   .section {
      border-bottom: 1px solid rgba(0, 0, 0, 0.1);
      padding-bottom: 15px;
   }
   button {
      margin-left: auto;
   }
`;
