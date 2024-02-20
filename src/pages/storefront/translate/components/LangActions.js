import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { PiArrowRightBold } from 'react-icons/pi';
import { useMutation } from '@tanstack/react-query';
import { AiOutlineDelete } from 'react-icons/ai';
import request, { useReFetch } from 'utils/request';
import { qKey } from 'utils/config/queryKeys';
import styled from 'styled-components';
import { CheckOnly } from 'components/custom/assets/svgs';
import DeleteContent from 'components/DeleteContent';
import { WrapperBox } from 'utils/elements/Styles';
import { MdKeyboardArrowDown } from 'react-icons/md';
import { Button, Popover, Dialog } from 'components/custom';
import { Settings } from 'components/svgs/menu';

const LangActions = ({ langlist, onChange, foundLang, setSearch, withAction, refetch }) => {
   const { storeid } = useParams();
   const [open, setOpen] = useState(false);
   const [actionPop, setActionPop] = useState({ isOpen: false, delete: false });
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) => request({ url: `web/language/${foundLang.key}`, method: 'delete', body: body, successAlert: true }),
      onSuccess: () => {
         useReFetch(qKey.web, storeid);
         setActionPop({ isOpen: false, delete: false });
         setSearch({});
         refetch();
      },
   });

   function SelectAction() {
      return (
         <StyledSelected className="action_parent">
            <div className="select_lang">
               <img src={`https://static-storage.siro.mn/country-flags/mn.svg`} alt="" />
               Монгол
            </div>
            <PiArrowRightBold className="arrow" />
            <Popover
               open={open}
               onOpenChange={setOpen}
               content={
                  <PopoverContent
                     options={langlist?.languages}
                     foundLang={foundLang}
                     onChange={onChange}
                     setSearch={setSearch}
                     setOpen={setOpen}
                  />
               }
            >
               <div className="select_lang">
                  <img src={foundLang?.img} alt="zurag" />
                  {foundLang?.name}
                  <MdKeyboardArrowDown />
               </div>
            </Popover>
         </StyledSelected>
      );
   }

   if (!withAction) return <SelectAction />;

   return (
      <WrapperBox padding="20px 25px">
         <div className="wrapper_custom">
            <SelectAction />
            <Popover
               open={actionPop.isOpen}
               onOpenChange={(e) => setActionPop({ delete: false, isOpen: e })}
               sideOffset={10}
               content={<LangAction setActionPop={setActionPop} foundLang={foundLang} />}
            >
               <div className="settings">
                  <Settings />
               </div>
            </Popover>
            <Dialog open={actionPop.delete} onCancel={(e) => setActionPop({ isOpen: false, delete: e })}>
               <DeleteContent handle={() => mutate()} modal={(e) => setActionPop({ isOpen: true, delete: e })} isLoading={isLoading} />
            </Dialog>
         </div>
      </WrapperBox>
   );
};

export default LangActions;

const StyledSelected = styled.div`
   display: flex;
   align-items: center;
   justify-content: space-between;
   gap: 10px;
   .arrow {
      font-size: 14px;
      color: ${(props) => props.theme.lightTextColor};
   }
   .select_lang {
      border-radius: ${(props) => props.theme.halfBorderRadius};
      cursor: pointer;
      padding: 8px 15px;
      display: flex;
      align-items: center;
      gap: 2px;
      font-size: ${(props) => props.theme.fs};
      font-weight: ${(props) => props.theme.fontSemiBold};
      color: ${(props) => props.theme.lightTextColor};
      background-color: ${(props) => props.theme.bgHover};
      img {
         margin-right: 8px;
         width: 17px;
         height: 17px;
         object-fit: contain;
      }
      &:hover {
         background-color: ${(props) => props.theme.inputBackground};
      }
      svg {
         color: ${(props) => props.theme.lightTextColor};
         font-size: 18px;
      }
   }
`;

const PopoverContent = ({ options, foundLang, onChange, setOpen, setSearch }) => {
   return (
      <StyledContent>
         {options.map((item, ind) => {
            return (
               <div
                  onClick={() => (onChange(item), setSearch({ secLang: item.key }), setOpen(false))}
                  key={ind}
                  className={`items ${foundLang?.key === item.key ? `active` : ``}`}
               >
                  <img src={item?.img} alt="" />
                  <div className="text">{item?.name}</div>
                  {foundLang?.key === item.key && <CheckOnly className="checkonly" />}
               </div>
            );
         })}
      </StyledContent>
   );
};

export const StyledContent = styled.div`
   width: 180px;
   padding: 12px 0px;
   .items {
      display: flex;
      align-items: center;
      font-size: ${(props) => props.theme.fs};
      color: ${(props) => props.theme.textColor};
      padding: 8px 20px;
      cursor: pointer;
      gap: 12px;
      img {
         width: 20px;
         height: 20px;
      }
      .text {
         display: flex;
         align-items: center;
         gap: 6px;
      }
      &:hover {
         background-color: ${(props) => props.theme.bgHover};
      }
      .checkonly {
         fill: ${(props) => props.theme.lightTextColor};
         margin-left: auto;
      }
   }
   .active {
      background-color: ${(props) => props.theme.bgHover};
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
`;

const LangAction = ({ foundLang, setActionPop }) => {
   return (
      <StyledDelete>
         <div className="header_sm">
            <img src={foundLang?.img} alt="" />
            <div className="text">{foundLang?.name}</div>
         </div>
         <Button onClick={() => setActionPop({ isOpen: false, delete: true })} icon={<AiOutlineDelete />} danger sizes="sm">
            Устгах
         </Button>
      </StyledDelete>
   );
};

const StyledDelete = styled.div`
   padding: 20px 12px;
   display: flex;
   align-items: center;
   gap: 30px;
   .header_sm {
      display: flex;
      align-items: center;
      font-size: ${(props) => props.theme.fs};
      color: ${(props) => props.theme.textColor};
      padding: 8px 20px;
      cursor: pointer;
      gap: 12px;
      img {
         width: 20px;
         height: 20px;
      }
      .text {
         display: flex;
         align-items: center;
         gap: 6px;
      }
   }
`;
