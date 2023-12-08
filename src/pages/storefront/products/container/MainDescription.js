import React, { useState } from 'react';
import RichText from 'pages/storefront/content/components/RichText';
import { Switch } from 'components/custom';

const MainDescription = ({ value, onChange }) => {
   const [isShow, setIsShow] = useState(true);
   return (
      <RichText
         action={<Switch checked={!isShow} onChange={(e) => setIsShow(!e)} />}
         isHide={isShow}
         width="200px"
         name="description"
         value={value}
         setChange={onChange}
         label="Бүтээгдэхүүний тайлбар"
      />
   );
};

export default MainDescription;
