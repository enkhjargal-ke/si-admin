import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { TextInput } from 'components/custom';
import { WrapperBox } from 'utils/elements/Styles';
import { styled } from 'styled-components';

async function autoTranslate(value) {
   // setAutoLoading(true);
   const options = {
      method: 'POST',
      url: 'https://deep-translate1.p.rapidapi.com/language/translate/v2',
      headers: {
         'X-RapidAPI-Key': '07eaf9cee6mshce233c759cba485p1505cajsn82379565d005',
         'X-RapidAPI-Host': 'deep-translate1.p.rapidapi.com',
      },
      data: {
         q: { value },
         source: 'en',
         target: 'mn',
      },
   };

   const resdata = await axios.request(options);
   return resdata?.data?.data?.translations?.translatedText?.at(0) ?? '';
}

const UseBardAi = () => {
   //    const [value, setValue] = useState('');
   const [data, setData] = useState('');
   const [datamn, setDatamn] = useState('');
   useEffect(() => {
      async function fetch() {
         const response = await axios({
            method: 'post',
            url: `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=AIzaSyDOcQWw2DlbyggM4_bzNYtsPoyghmMWx9Q`,
            data: {
               contents: [
                  {
                     parts: [
                        {
                           text: 'tell me about iphone 14pro max with facts?',
                        },
                     ],
                  },
               ],
            },
         });

         //  res = await Axios({ url: urlPath, method: 'delete', data: body ?? {}, headers: token.headers });
         setData(response?.data?.candidates?.at(0)?.content?.parts?.at(0)?.text);

         const translated = await autoTranslate(response?.data?.candidates?.at(0)?.content?.parts?.at(0)?.text);
         setDatamn(translated);
         //  console.log(translated)
      }

      fetch();
   }, []);

   return (
      <StyledStyle>
         <h1>tailbar</h1>
         <WrapperBox>
            <h1>Mongolia</h1>
            <xmp>{datamn}</xmp>
         </WrapperBox>

         <WrapperBox>
            <h1>english</h1>
            <xmp>{data}</xmp>
         </WrapperBox>
         <TextInput placeholder="Хайх..." />
      </StyledStyle>
   );
};

export default UseBardAi;

const StyledStyle = styled.form`
   width: 100%;
`;
