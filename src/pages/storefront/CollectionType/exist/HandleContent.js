import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import messageAlert from 'miscs/MessageAlert';
import Header from 'components/layouts/Header';
import { useLoad } from 'contexts/theme';
// import { usePrompt } from 'miscs/useBlocker';
import { WrapperBox } from 'miscs/elements/Styles';
import { MdOutlineKeyboardBackspace } from 'react-icons/md';
import { IoMdSave } from 'react-icons/io';
import { useQuery, useMutation } from '@tanstack/react-query';
import request, { useReFetch } from 'miscs/request';
import DynamicInputs, { HtmlToText } from 'miscs/DynamicInputs';
import { useForm } from 'react-hook-form';

const addType2 = (data, field, state) => {
   const found = data?.[0]?._source?.fields?.find((item) => item.key === field);
   return { ...found, value: { [found?.type]: state[field] } };
};

const filterArr = (item) => {
  if(item.type === "richtext"){
    if(HtmlToText(item.value[item.type]) !== null){
      return item
    }
  }else{
    return item
  }
}

// const changed = (defaults, load) => {
//    if (load) return false;
//    if (defaults.__default) {
//       if (JSON.stringify({ ...defaults.__default, __default: defaults.__default }) === JSON.stringify(defaults)) {
//          return false;
//       } else {
//          return true;
//       }
//    } else {
//       return false;
//    }
// };

const HandleContent = () => {
   const navigate = useNavigate();
   const { useLoading } = useLoad();
   const { handle, typeid, storeid } = useParams();
   const { isLoading, mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.elasticsearch,
            url: `/collection/cd/${handle !== 'create'?`updateCd`:`createCd`}`,
            headerBody: { webId: storeid },
            body: body,
            method: handle !== 'create'?'put':'post',
            restype: 'elastic',
         }),
   });
   const { data, isFetched } = useQuery({
      queryKey: ['collection', typeid],
      queryFn: () =>
         request({
            mainUrl: window.urls.elasticsearch,
            url: `/collection/ct/getCt`,
            method: 'post',
            headerBody: { webId: storeid },
            body: { _id: typeid },
            restype: 'elastic',
         }),
   });

   const { register,  watch, formState: { errors }, setValue,reset } = useForm();

   const { data: collcectionData, isFetched: dataFetched } = useQuery({
      queryKey: ['collectiondata', handle],
      enabled: handle !== 'create' && isFetched,
      queryFn: () =>
         request({
            mainUrl: window.urls.elasticsearch,
            url: `/collection/cd/getCd`,
            method: 'post',
            headerBody: { webId: storeid },
            body: { _id: handle },
            restype: 'elastic',
         }),
   });

   const state = watch();

  //  console.log(data, "hhhe")

   useEffect(() => {
      if (handle !== 'create') {
         let object = {};
         collcectionData?._source?.data.forEach((el) => (object[el.key] = el.value[el.type]));
         reset({ ...object, __default: structuredClone(object) });
      } else {
         const final = data?.[0]?._source?.fields?.reduce((a, v) => ({ ...a, [v.key]: DynamicInputs[v.type]?.defaultValue }), {});
         reset({ ...final, __default: Object.freeze(structuredClone(final)) });
      }
   }, [dataFetched, handle, isFetched]);

   const clickHandle = () => {
      let bodyData = Object.keys(state)
         .filter((item) => item !== '__default')
         .map((item) => addType2(data, item, state))
         .filter(
            (item) =>
               item.value[item.type] !== '' &&
               item.value[item.type] !== null &&
               item.value[item.type] !== undefined
         ).filter( item => filterArr(item));
      if (bodyData?.length > 0) {
         useLoading(true);
         let body =  { ctId: typeid, status: 'publish', data: bodyData } // when create
         if(handle !== 'create'){ // when update
            body = { _id:collcectionData?._id , cd:body }
         }
         mutate(
            body,
            {
               onSuccess: () => {
                  useReFetch('collectiondata', typeid);
                  navigate(`/webspaces/${storeid}/content-manager/${typeid}`);
               },
               onSettled: () => useLoading(false),
            }
         );
      } else {
         messageAlert('Ядаж ганц мэдээлэл оруулчих :)', 'error');
      }
   };

   const setChange = (name, data, type) => {
      // console.log(new Date(data?.$d).toLocaleString())
      setValue(name, type === 'date' ? data?.$d : data);
   };

   // const change = useMemo(() => changed(state, loading), [state, loading]);
   // usePrompt(null, change);

   return (
      <Container>
         <div onClick={() => navigate(-1)} className="back_head">
            <MdOutlineKeyboardBackspace /> Буцах
         </div>
         <Header isLoading={isLoading} title="Шинэ мэдээлэл оруулах" Icon={IoMdSave} btntext="Хадгалах" onClick={clickHandle} />
         {/* <span>{data[0]?.name}</span> */}
         <WrapperBox padding="25px" className="wrap_box">
            {data?.length > 0 &&
               data?.[0]?._source?.fields.map((el, ind) => {
                  const Find = Object.keys(DynamicInputs).find((item) => DynamicInputs[item].type === el.type);
                  if (!Find) return null;
                  const Final = DynamicInputs[Find];
                  return (
                     <React.Fragment key={ind}>
                        {el.type === 'richtext' ? (
                           <Final.Component
                              changeValue={state?.[el.key]}
                              value={state?.__default?.[el.key] ?? `<p><br></p>`}
                              setChange={setChange}
                              label={el.label}
                              name={el.key}
                           />
                        ) : (
                           <div className="rows">
                              <Final.Component
                                 register={register(el.key, { required: false })}
                                 onChange={setChange}
                                 label={el.label}
                                 error={errors[el.key]}
                                 value={state[el.key]}
                                 type={el.type}
                                 // defaultValue={el.type === "date"  ? state[el.label]}
                              />
                           </div>
                        )}
                     </React.Fragment>
                  );
               })}
         </WrapperBox>
      </Container>
   );
};

export default HandleContent;

const Container = styled.div`
   margin-bottom:500px;
   .wrap_box {
      display: flex;
      flex-wrap: wrap;
      gap: 25px;
      .rows {
         width: calc(50% - 25px);
      }
   }
   .back_head {
      padding-top: 15px;
      display: flex;
      align-items: center;
      gap: 10px;
      color: ${(props) => props.theme.mainColor};
      cursor: pointer;
      &:hover {
         opacity: 0.8;
      }
      svg {
         font-size: 25px;
      }
      font-size: 15px;
      font-weight: 500;
   }
`;
