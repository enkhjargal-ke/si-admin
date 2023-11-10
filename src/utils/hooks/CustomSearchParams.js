import { useSearchParams, createSearchParams, useNavigate } from 'react-router-dom';

const useCustomSearchParams = () => {
   const [search, setSearch] = useSearchParams();
   const searchAsObject = Object.fromEntries(new URLSearchParams(search));

   return [searchAsObject, setSearch];
};

export default useCustomSearchParams;

export const useNavigateSearch = () => {
   const navigate = useNavigate();
   return (pathname, params) => {
      if (!params) {
         navigate(pathname);
         return;
      }
      navigate({ pathname, search: `?${createSearchParams(params)}` });
   };
};
