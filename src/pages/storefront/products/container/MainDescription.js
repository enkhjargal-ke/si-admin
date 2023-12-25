import React, { useEffect, useState } from 'react';
import RichText from 'pages/storefront/content/components/RichText';
import { Switch } from 'components/custom';

const MainDescription = ({ value, onChange }) => {
   const [isShow, setIsShow] = useState(true);

   useEffect(() => {
      if (value) {
         setIsShow(false);
      }
   }, [value]);

   return (
      <RichText
         action={<Switch checked={!isShow} onChange={(e) => setIsShow(!e)} />}
         isHide={isShow}
         width="240px"
         name="description"
         value={value}
         setChange={onChange}
         label="Бүтээгдэхүүний тайлбар"
      />
   );
};

export default MainDescription;
