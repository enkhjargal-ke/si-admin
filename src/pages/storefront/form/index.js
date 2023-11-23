import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Header from 'components/layouts/Header';
import { qKey } from 'utils/config/queryKeys';
// import { converts } from 'utils/hooks/queriesWithTranlate'; // daraa delete hii
import Landing from 'pages/storefront/content/components/Landing';
// import { useNavigate } from 'react-router-dom';
import { Dialog } from 'components/custom';
import request from 'utils/request';
import HandleForm from './formtype/HandleForm';
import { StyledContent } from '../content';

// import request from 'utils/request';

const render = {
   title: 'Форм',
   navUrl: 'formtype',
   type: 'form',
};

export const formBody = {
   mainUrl: window.urls.mainservice,
   url: '/form',
   method: 'post',
   body: { pagination: { size: 50, number: 0 } },
};

const DynamicForms = ({ name }) => {
   // const navigate = useNavigate();
   const [selected, setSelected] = useState({ isOpen: false, type: 'add', data: undefined });

   const { data: resdata, isLoading } = useQuery({
      queryKey: [qKey.ft],
      // enabled: !!'formtype',
      queryFn: () => request(formBody),
   });

   return (
      <StyledContent>
         <Header onClick={() => setSelected({ isOpen: true, type: 'add' })} title={name} btntext="Форм үүсгэх" />
         <Landing
            render={render}
            // resdata={resdata?.map((item) => ({ ...item, _source: converts[qKey.ft](item._source) }))}
            resdata={resdata}
            isLoading={isLoading}
            setSelected={setSelected}
         />
         <Dialog title="Контент" width={500} open={selected.isOpen} onCancel={() => setSelected({ isOpen: false })}>
            <HandleForm selected={selected} setSelected={setSelected} />
         </Dialog>
      </StyledContent>
   );
};

export default DynamicForms;
