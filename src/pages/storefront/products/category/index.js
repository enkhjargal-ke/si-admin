import React from 'react';
import Header from 'components/layouts/Header';

const Category = ({ name }) => {
   return (
      <div>
         <Header title={name} />
      </div>
   );
};

export default Category;
