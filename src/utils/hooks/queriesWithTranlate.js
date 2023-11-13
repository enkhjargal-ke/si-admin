import request, { getDefaultLang } from 'utils/request';
import { mKey } from 'utils/config/queryKeys';
// import { qKey } from "utils/config/queryKeys";
import { useQuery } from '@tanstack/react-query';

export const convertToLang = (lang, data = undefined, names, nestName, nestFields) => {
   if (!data) return [];
   if (Array.isArray(data) && data?.length === 0) return;

   function con(dataitem) {
      names.forEach((item) => {
         dataitem[item] = dataitem?.[item]?.[lang ?? getDefaultLang()] ?? '';
         if (!nestName) return;
         let nestobj = dataitem[nestName];
         nestFields.forEach((nest) => {
            nestobj[nest] = nestobj?.[nest]?.[lang ?? getDefaultLang()] ?? '';
         });
         dataitem[nestName] = nestobj;
      });

      return dataitem;
   }

   if (Array.isArray(data)) {
      return data?.map((element) => con(element)) ?? [];
   } else {
      return con(data);
   }
};

export const converts = {
   [mKey.pages]: (resdata) => convertToLang(undefined, structuredClone(resdata), ['name'], 'seo', ['title', 'description', 'media']),
};

export const getData = ({ qKey, lang = null }) => {
   if (qKey === mKey.pages) {
      const { data = [], ...props } = useQuery({ queryKey: [mKey.pages], queryFn: () => request({ url: `page`, lang: lang }) });
      return { ...props, data: converts[mKey.pages](data) };

      // const {  data = [], ...props } = useQuery({ queryKey: ['pages'], queryFn: () => request({ url: `page`, lang:lang }) });
      // return { ...props, data: convertToLang(lang, structuredClone(data), ['name'], 'seo', ['title', 'description', 'media']) };
   }

   if (!qKey) return {};
};
