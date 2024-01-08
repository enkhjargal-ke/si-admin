import React, { useMemo, useEffect } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { ctypes as cts } from 'utils/config/enums';
import { BsDot } from 'react-icons/bs';
// import SelectInput, { Option } from 'components/library/Select';
// import { MdModeEditOutline } from 'react-icons/md';
// import { SiGooglesearchconsole } from 'react-icons/si';
import { saveTypeAsset } from 'utils/config/enums';
import { SelectInput } from 'components/custom';

// type davhtsaj bolohgui
const seoSetup = {
   title: {
      title: 'Гарчиг',
      types: [cts.text, cts.richtext],
   },
   description: {
      title: 'Тайлбар',
      types: [cts.richtext, cts.float, cts.date, cts.text],
   },
   media: {
      title: 'Зураг',
      types: [cts.media],
   },
};

// const initialSeo = Object.keys(seoSetup).reduce((a,v)=>({ ...a, [v]:'' }), {})

const Status = ({ data, seo, setSeo, ct }) => {
   // const loc = useLocation();
   // const navigate = useNavigate();

   // const pushModel = () => {
   //    navigate(loc.pathname.replace(`/${handle}`, '').replace('collectiondata', 'collectiontype'));
   // };

   const SetupSeo = useMemo(() => {
      let newobject = {};
      Object.keys(seoSetup).forEach((item) => {
         let localarr = [];
         ct?._source?.fields?.forEach((ctitem) => {
            if (seoSetup[item].types.includes(ctitem.type)) {
               localarr.push(ctitem);
            }
         });
         //daraa collection collcectionData - oruulj ireed set leh
         newobject[item] = { ...seoSetup[item], options: localarr, value: localarr?.at(0)?.key };
      });
      return newobject;
   }, [ct?._id]);

   useEffect(() => {
      let setState = {};
      Object.keys(SetupSeo).forEach((item) => (setState[item] = SetupSeo[item].value));
      setSeo(setState);
   }, [SetupSeo]);

   const onChange = (name, value) => {
      setSeo((prev) => ({ ...prev, [name]: value }));
   };

   return (
      <Container>
         <div className="contents">
            {/* <div onClick={pushModel} className="edit_model">
               <MdModeEditOutline /> Контент засварлах
            </div> */}
            <StyleStatus {...saveTypeAsset[data?._source?.status ?? 'draft']}>
               <BsDot /> {saveTypeAsset[data?._source?.status ?? 'draft']?.statustext}
            </StyleStatus>

            <div className="general_info">
               <div className="title">Мэдээлэл</div>
               <div className="info">
                  <span className="field">Оруулсан</span>
                  <span className="value">{data?._source?.createdAt?.slice(0, 10) ?? 'Одоо'}</span>
               </div>
               <div className="info">
                  <span className="field">Засварласан</span>
                  <span className="value">{data?._source?.updatedAt?.slice(0, 10) ?? 'Одоо'}</span>
               </div>
            </div>

            <div className="general_info select_parent">
               <div className="title"> Google - SEO</div>
               {Object.keys(SetupSeo)?.map((item, ind) => {
                  return (
                     <div key={ind} className="item_list">
                        <div className="field">{SetupSeo[item].title}</div>
                        <SelectInput
                           options={SetupSeo[item].options}
                           value={seo[item]}
                           onChange={(e) => onChange(item, e)}
                           onlyInp
                           selectValue="key"
                           selectLabel="label"
                           isClearable={false}
                           sizes="sm"
                        />
                        {/* <SelectInput
                           defaultstyle={true.toString()}
                           value={seo[item]}
                           onChange={(e) => onChange(item, e)}
                           style={{ width: `60%` }}
                           size="small"
                        >
                           {SetupSeo[item].options?.map((el, ind) => {
                              return (
                                 <Option key={ind} name={el.label} value={el.key}>
                                    {el.label}
                                 </Option>
                              );
                           })}
                        </SelectInput> */}
                     </div>
                  );
               })}
            </div>
         </div>
      </Container>
   );
};

export default Status;

const Container = styled.div`
   grid-column: span 3 / auto;
   .ant-select {
      width: 100%;
      .ant-select-selector {
         font-size: 12px;
      }
   }
   max-width: 100%;
   .contents {
      display: flex;
      flex-direction: column;
      gap: 10px;
      position: sticky;
      top: 80px;
      .select_parent {
         .item_list {
            padding-bottom: 16px;
            display: grid;
            align-items:center;
            grid-template-columns: 40% 1fr;
            grid-gap: 10px;
         }
      }
      .general_info {
         background-color: ${(props) => props.theme.boxBackground};
         padding: 24px 16px 16px;
         border-radius: 5px;
         .info {
            padding-bottom: 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            color: ${(props) => props.theme.lightTextColor};
            .field {
               color: ${(props) => props.theme.textColor};
               font-weight: ${(props) => props.theme.fontSemiBold};
            }
         }
         .title {
            text-transform: uppercase;
            font-size: 11px;
            font-weight: ${(props) => props.theme.fontBold};
            color: ${(props) => props.theme.lightTextColor};
            margin-bottom: 16px;
            padding-bottom: 16px;
            border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
         }
      }
      .edit_model {
         background-color: ${(props) => props.theme.lightMainColor};
         padding: 9px 16px;
         border-radius: 5px;
         border: 1px solid ${(props) => props.theme.sectionBorderColor};
         color: ${(props) => props.theme.mainColor};
         font-size: 12.3px;
         font-weight: ${(props) => props.theme.fontBold};
         width: 100%;
         display: flex;
         align-items: center;
         gap: 12px;
         cursor: pointer;
         svg {
            font-size: 18.5px;
            color: ${(props) => props.theme.mainColor};
         }
         &:hover {
            background-color: ${(props) => props.theme.boxBackground};
         }
      }
   }
`;

const StyleStatus = styled.span`
   background-color: ${(props) => props.color};
   padding: 8px 16px;
   border-radius: 5px;
   border: 1px solid ${(props) => props.border};
   color: ${(props) => props.fontcolor};
   font-size: 12.3px;
   font-weight: ${(props) => props.theme.fontBold};
   width: 100%;
   display: flex;
   align-items: center;
   gap: 2px;
   svg {
      font-size: 30px;
      color: ${(props) => props.fontcolor};
   }
`;
