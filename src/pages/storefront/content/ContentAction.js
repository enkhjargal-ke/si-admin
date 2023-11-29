import React, { useState } from 'react';
import CollectionData from './collectiondata';
// import styled from 'styled-components';
import CollectionType from './collectiontype';
// import { AiOutlineClose } from 'react-icons/ai';
import { Dialog } from 'components/custom';

const ActionHome = () => {
   const [ctActive, setCTActive] = useState(false);

   return (
      <>
         <CollectionData setCTActive={setCTActive} />

         <Dialog title="Контент удирдах" width={370} drawer open={ctActive} onCancel={(e) => setCTActive(e)}>
            <CollectionType setCTActive={setCTActive} />
         </Dialog>
      </>
   );
};

export default ActionHome;
