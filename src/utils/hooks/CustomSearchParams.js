import { useSearchParams, createSearchParams, useNavigate } from 'react-router-dom';

const useCustomSearchParams = () => {
   const [search, setSearch] = useSearchParams();
   const searchAsObject = Object.fromEntries(new URLSearchParams(search));

   const removeParam = (field) => {
      if (search.has(field)) {
         search.delete(field);
         setSearch(search);
      }
    }
   
   // const deleteTag = (tag) => {
   //    const includesTag = searchParams.getAll('tags').includes(tag);
   //    setSearchParams(prev => {
   //      if (includesTag) {
   //        const updatedTags = prev.getAll('tags').filter((el) => el !== tag);
   //        return { tags: updatedTags };
   //      }
   //    }
   // }
   return [searchAsObject, setSearch, removeParam];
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
}
