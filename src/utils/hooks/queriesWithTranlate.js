import request from "utils/request";
// import { qKey } from "utils/config/queryKeys";
import { useQuery } from "@tanstack/react-query";
import { getDefaultLang } from "utils/request";

export const convertToLang = (lang, data = undefined, names, nestName, nestFields) => {
    if (!data || data?.length === 0) return [];
 
    function con(dataitem) {
       names.forEach((item) => {
          dataitem[item] = dataitem?.[item]?.[lang??getDefaultLang()] ?? '';
          if(!nestName) return
          let nestobj = dataitem[nestName]
          nestFields.forEach(nest =>{
            if(typeof nestobj?.[nest]?.[lang??getDefaultLang()] !== 'undefined'){
                nestobj[nest] = nestobj?.[nest]?.[lang??getDefaultLang()] ?? ''
            }else{
                nestobj[nest] = ''
            }
          })
          dataitem[nestName] = nestobj
       });
 
       return dataitem;
    }
 
    if (Array.isArray(data)) {
       return data?.map((element) => con(element)) ?? [];
    }
 
    return undefined
};

export const getData = ({ qKey, lang = null }) => {
    if(qKey === "pages"){
        const {  data = [], ...props } = useQuery({ queryKey: ['pages'], lang:lang, queryFn: () => request({ url: `page` }) });

        // console.log(data, "------changes")

        const newData = convertToLang(lang, data, ['name'], 'seo', ['title', 'description', 'media'])

        return { ...props, data: newData };
    }
 };