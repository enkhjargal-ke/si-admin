import React from 'react';
import Header from 'components/layouts/Header';

const Collections = ({ name }) => {
   return (
      <div>
         <Header title={name} />
      </div>
   );
};

export default Collections;
