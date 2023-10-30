import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from 'components/layouts/Header';
import EmptyState from 'components/EmptyState';
import { ProductAdd } from 'components/svgs/advanced';

const Products = ({ name }) => {
   const navigate = useNavigate()
  
   return (
      <>
         <Header
            // initialLoad={!data?._source?.name && true}
            title={name}
            onClick={()=>navigate('new')}
            btntext="Бүтээгдэхүүн оруулах"
         />
         <EmptyState icon={<ProductAdd />} action={()=>navigate('new')} title="Анхны бүтээгдэхүүн үүсгэх" actionTitle={`Шинэ бүтээгдэхүүн`} />
      </>
   );
};

export default Products;
