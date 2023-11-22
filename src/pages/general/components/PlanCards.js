import React from 'react';
import styled from 'styled-components';
import { BiCheck } from 'react-icons/bi';
import { Loading, Button } from 'components/custom';

const colors = {
   0: '#4945ff',
   1: '#ac56f5',
   2: '#f6b73e',
};

const features = [
   'Web builder',
   'SEO',
   'Хэрэглэгчийн удирдлага',
   'Онлайн захиалга',
   'Төлбөрийн шийдлүүд',
   'Сургалт, тусламж, засвар үйлчилгээ',
];

const CustomPlan = {
   name: 'Enterprise',
   price: 1000,
};

const PlanCards = ({ data = [], loading, setSearch, search }) => {
   if (loading) return <Loading load inside />;

   return (
      <Container>
         <div className="cards">
            {data?.concat(CustomPlan)?.map((item, i) => {
               const findColor = colors?.[i];
               return (
                  <StyledCard className="card_item" key={i} selected={i} baseColor={findColor}>
                     <p className="head_text">{item.name}</p>
                     <div className="basic_content">
                        <div className="price">{item.name === "Enterprise"? item.name :  `₮ ${item.price}`}</div>
                        <div className="description"> {item.name === "Enterprise"? `---`:  `1 / өдөрт`}</div>
                        <div className="btn_section">
                           <Button
                              disabled={!item.id}
                              onClick={() => setSearch({ ...search, plan: item.id })}
                              className="custom_btn"
                              sizes="lg"
                           >
                              {item.id ? `Сонгох` : `Холбогдох`}
                           </Button>
                        </div>
                     </div>
                     <div className="features">
                        <p className="head_text">{item.name}</p>
                        {features.slice(0, i === 0 ? 3 : features.length).map((feature, i) => {
                           return (
                              <div className="features_item" key={i}>
                                 <div className="svg_item">
                                    <BiCheck />
                                 </div>
                                 <p className="item_text">{feature}</p>
                              </div>
                           );
                        })}
                     </div>
                  </StyledCard>
               );
            })}
         </div>
         <div className="features_detail">
            {items.map((item, ind) => {
               return (
                  <div className={`feature_item ${ind === 0 ? `first` : ``} ${isEven(ind) ? `hovered` : ``}`} key={ind}>
                     <div className="columns">{item.title}</div>
                     {item.columns.map((el, i) => {
                        const findColor = colors?.[i];
                        return (
                           <StyledItems key={i} baseColor={findColor} className="items">
                              {el}
                           </StyledItems>
                        );
                     })}
                  </div>
               );
            })}
         </div>
      </Container>
   );
};

export default PlanCards;

// const bgColor = '#f6fafe';

function isEven(n) {
   return n % 2 == 0;
}

const items = [
   { title: 'General', columns: ['PRO', 'TEAM', 'CUSTOM'] },
   { title: 'Price (starting at)', columns: ['$99/month/project', '$499/month/project', 'Custom'] },
   { title: 'Seats', columns: ['10', '20', 'Custom'] },
   { title: 'Additional Seats', columns: ['$15/month per seat', '$15/month per seat', 'Custom'] },
   { title: 'Maximum Seats', columns: ['30', '50', 'Custom'] },
   { title: 'Free trial', columns: ['Yes', 'Yes', 'Yes'] },
];

const StyledItems = styled.div`
   display: flex;
   justify-content: center;
   align-items: center;
   height: 100%;
   text-align: center;
   padding: 5px;
   font-weight:  ${props=>props.theme.fontSemiBold};
   box-sizing: border-box;
   color: ${(props) => props.baseColor};
`;

const Container = styled.div`
   .features_detail {
      background-color: ${props=>props.theme.bgHover};
      margin: 80px 0px;
      padding: 50px 0px;
      border-radius: ${(props) => props.theme.halfBorderRadius};
      .feature_item {
         grid-template-columns: 25% repeat(auto-fit, minmax(0, 1fr));
         grid-column-gap: 16px;
         width: 100%;
         display: grid;
         justify-content: space-between;
         position: relative;
         align-items: stretch;
         &:before {
            content: '';
            width: 100%;
            height: 1px;
            background-color: #e7edf1;
            position: absolute;
            left: 0;
         }
         .columns {
            font-weight:  ${props=>props.theme.fontSemiBold};
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px 0 12px 17px;
            box-sizing: border-box;
            position: relative;
         }
      }
      .hovered {
         background-color: ${(props) => props.theme.boxBackground};
      }
      .first {
         font-size: ${(props) => props.theme.fs2};
         .items {
            font-weight:  ${props=>props.theme.fontBold};
         }
         .columns {
            font-weight:  ${props=>props.theme.fontBold};
            font-size: ${(props) => props.theme.fs3};
         }
      }
   }

   .cards {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-gap: 30px;
   }
`;
// ${(props) =>
//    props.selected === 1
//       ? `
// filter: drop-shadow(0px 10px 10px rgba(0, 0, 0, 0.1));
// scale:1.08;
// `
//       : ``}
const StyledCard = styled.div`
   display: flex;
   flex-direction: column;
   background-color: ${props=>props.theme.bgHover};
   border: 1px solid ${(props) => props.theme.sectionBorderColor};
   border-radius: ${(props) => props.theme.halfBorderRadius};
   padding: 20px 10px;
   padding-bottom: 40px;
   box-sizing: border-box;
   text-align: center;
   width: 100%;
   .features {
      text-align: left;
      margin-top: 32px;
      padding-left: 14px;
      .features_item {
         display: flex;
         align-items: center;
         margin-bottom: 16px;
         .svg_item {
            background-color: ${(props) => props.theme.boxBackground};
            border: 1px solid ${(props) => props.theme.sectionBorderColor};
            border-radius: 50%;
            width: 22px;
            height: 22px;
            display: flex;
            align-items: center;
            justify-content: center;
            svg {
               font-size: 18px;
               color: ${(props) => props.baseColor};
            }
         }
         .item_text {
            text-decoration: underline;
            text-decoration-color: #b6b4ff;
            text-decoration-style: dashed;
            text-underline-offset: 6px;
            text-decoration-thickness: 1px;
            margin-left: 16px;
            font-weight:  ${props=>props.theme.fontSemiBold};
            font-size: ${(props) => props.theme.fs2};
         }
      }
   }
   .basic_content {
      border-radius: ${(props) => props.theme.halfBorderRadius};
      background-color: ${(props) => props.theme.boxBackground};
      border: 1px solid ${(props) => props.theme.sectionBorderColor};
      padding: 24px 36px;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      .price {
         font-size: ${(props) => props.theme.xl};
         font-weight:  ${props=>props.theme.fontBold};
         margin-bottom: 17px;
      }
      .description {
         font-weight:  ${props=>props.theme.fontSemiBold};
         color: ${(props) => props.theme.lightTextColor};
      }
      .btn_section {
         margin-top: 24px;
         .custom_btn {
            button{
               background-color: ${(props) => props.baseColor};
               border:1px solid ${(props) => props.baseColor};
               width: 100%;
               &:disabled {
                  color: #fff;
               }
               &:hover {
                  opacity: 0.8;
               }
            }
         }
      }
   }
   .head_text {
      color: ${(props) => props.baseColor};
      letter-spacing: 0.5px;
      font-size: ${(props) => props.theme.fs4};
      font-weight:  ${props=>props.theme.fontBold};
      margin-bottom: 17px;
   }
`;
