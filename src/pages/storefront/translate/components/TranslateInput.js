import React, { useState, useRef, useMemo } from 'react';
import styled from 'styled-components';
import { PiTranslate } from 'react-icons/pi';
import useClickInside from 'utils/hooks/useClickInside';
// import RichText from 'pages/storefront/content/components/RichText';
// import { TextInput } from 'components/custom'

const TranslateInput = ({ Content }) => {
   const boxref = useRef();
   const [active, setActive] = useState(false);
   useClickInside(boxref, (e) => setActive(e));

   return (
      <Container ref={boxref} active={active}>
         <Content active={active} />
         <div data-state={active ? `active` : ``} className="action_parent">
            <div className="auto_translate">
               <PiTranslate /> Авто орчуулга
            </div>
            <div className="auto_translate">Хадгалах</div>
         </div>
      </Container>
   );
};

export default TranslateInput;

const Container = styled.div`
   position: relative;
   &::before {
      content: 'sdjkhgsjkhdghjksdghjksdjgh sjkdg hjksdghjk sjhdkg jhksdhjgk s dgkjhsd kjhghjkg sdk glhsdlkhg lkdd';
      position: absolute;
      top: 50%;
      left: 12px;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: ${(props) => props.theme.lightTextColor};
      font-size: ${(props) => props.theme.fs};
      overflow: hidden;
      opacity: 0.6;
      width: 90%;
      max-width: 90%;
      height: 100%;
      overflow: hidden;
      transform: translateY(-50%);
      display: ${(props) => (props.active ? `none` : `flex`)};
      align-items: center;
      cursor: text;
   }
   .action_parent {
      height: 0px;
      opacity: 0;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0px 15px;
      transition: all 0.3s ease;
      user-select: none;
      .auto_translate {
         display: flex;
         align-items: center;
         gap: 10px;
         font-size: 10px;
         font-weight: ${(props) => props.theme.fontSemiBold};
         border: 1px solid ${(props) => props.theme.borderColor};
         border-radius: 50px;
         padding: 3px 10px;
         color: ${(props) => props.theme.mainColor};
         cursor: pointer;
         svg {
            font-size: 14px;
         }
         &:hover {
            background-color: ${(props) => props.theme.inputBackground};
         }
      }
      &[data-state='active'] {
         height: 40px;
         opacity: 1;
      }
   }
`;

export const TextInput = ({ active }) => {
   const inpref = useRef();

   useMemo(() => {
      if (active) {
         inpref.current?.focus();
      }
   }, [active, inpref.current]);

   if (!active) {
      return <StyledPlaceValue />;
   }

   return (
      <StyledTextArea
         ref={inpref}
         datastate={active ? `active` : ``}
         rows="1"
         placeholder="fffsd gsdm,gn hsjdgh jsdgh jksdgh jksdgh jksdgh jksdgh jksdghjk sdhgjks dhgjks hgdj"
      />
   );
};

const StyledPlaceValue = styled.div`
   width: 100%;
   height: 45px;
   padding: 10px 17px;
   display: flex;
   cursor: text;
   align-items: center;
   z-index: 0;
   position: relative;
   max-width: 95%;
   opacity: 0.7;
   color: ${(props) => props.theme.lightTextColor};
   font-size: ${(props) => props.theme.fs};
`;


const StyledTextArea = styled.textarea`
   width: 100%;
   border: 1px solid transparent;
   border-style: none;
   border-radius: 4px;
   height: 0px;
   opacity: 0;
   margin: 0;
   transition: all 0.3s ease;
   resize: none;
   padding: 0px 17px;
   outline: 1px solid ${(props) => props.theme.borderColor};
   &:focus {
      outline: 1px solid ${(props) => props.theme.mainColor};
   }
   ::placeholder {
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
      width: 100%;
      color: ${(props) => (props.theme.isDark ? `rgba(255,255,255,0.3)` : `rgba(0,0,0,0.3)`)};
   }
   ${(props) =>
      props.datastate === 'active'
         ? `
        transition: all 0.3s ease;
        padding: 10px 17px;
        height: 130px;
        opacity:1;
    `
         : ``}
`;

export const RichTextEditor = () => {
   return <StyledRichText></StyledRichText>;
};

const StyledRichText = styled.div``;
