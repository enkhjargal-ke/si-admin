import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import SelectWithSearch from 'components/custom/SelectWithSearch';
import styled from 'styled-components';
import ButtonComponent from 'components/library/Button';
import axios from 'axios';

const Action = ({ setSelect }) => {
   const [countries, setCountries] = useState([]);
   const { setValue, watch } = useForm({ defaultValues: { name: '', flag: '' } });
   const state = watch();

   useEffect(() => {
      async function fetch() {
         const options = {
            method: 'GET',
            url: 'https://deep-translate1.p.rapidapi.com/language/translate/v2/languages',
            headers: {
              'X-RapidAPI-Key': '07eaf9cee6mshce233c759cba485p1505cajsn82379565d005',
              'X-RapidAPI-Host': 'deep-translate1.p.rapidapi.com'
            }
         };
   
         const resdata = await axios.request(options);
         setCountries(resdata.data?.languages);
      }
      fetch();
   }, []);

   const selectCounty = async (name, value) => {
      setValue(name, value.name);
      setValue('flag', `http://www.geognos.com/api/en/countries/flag/${value.language==="en" ? "US" : value.language?.toUpperCase()}.png`);
   };

   const saveAction = () => {
      setSelect({ data:state, isOpen:false })
   }

   return (
      <Container>
         <div className="content">
            {state.name ? <img src={state.flag} alt="" /> : <div />}
            <SelectWithSearch
               name="name"
               onChange={selectCounty}
               value={state.name}
               field="name"
               options={countries.filter(item=>item.language !== "mn")}
            />
         </div>
         <ButtonComponent disabled={!state.name} onClick={saveAction} className="submit_btn">Хадгалах</ButtonComponent>
      </Container>
   );
};

export default Action;

const Container = styled.div`
   display: flex;
   flex-direction: column;
   gap: 30px;
   .content {
      display: grid;
      grid-template-columns: 34px 1fr;
      align-items: center;
      grid-gap: 25px;
      img {
         height: 34px;
         object-fit: contain;
         border-radius: 10px;
      }
   }
   .submit_btn {
      margin-left: auto;
      width: fit-content;
   }
`;
