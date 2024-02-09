import { Popover } from 'components/custom';
import React from 'react';

const SelectSlot = (data) => {
   console.log(data);
   return (
      <Popover open={true} side="left" align="center" content={<>asdasasd</>}>
         <div className="action">
            {/* <BsThreeDotsVertical /> */}
            kkk
         </div>
      </Popover>
   );
};

export default SelectSlot;
