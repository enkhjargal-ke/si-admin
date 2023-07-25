import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { useLoad } from '../context/MediaCtx';
import { SecondaryButton, PrimaryButton } from 'pages/media/components/MainWrapper';
// import messageAlert from "miscs/MessageAlert";

const Folder = ({ setFocus, focus }) => {
   const { useLoading, webId, folders, jwt, mainUrl } = useLoad();
   const [state, setState] = useState({ path: 'home', name: '' });

   const [data, setData] = useState({
      paths: [
         {
            path: '',
            order: '',
         },
      ],
   });

   useEffect(() => {
      if (focus.data?.key) {
         setState((prev) => ({ ...prev, name: focus.data?.key }));
      }
   }, []);

   // ** order uudiig static avahiig boliul
   const handleSubmit = async (status) => {
      // const { signInUserSession: session } = await Auth.currentAuthenticatedUser()
      const token = { headers: { Authorization: `Bearer ${jwt}`, webId: webId } };
      useLoading(true);

      try {
         if (status === 'delete') {
            await axios({
               url: `${mainUrl}/image/deleteFolderWithImages`,
               method: 'delete',
               data: { paths: [{ path: focus.data.key, order: 1 }] },
               headers: token.headers,
            });
         } else {
            if (focus.data?.key) {
               await axios.put(`${mainUrl}/image/updateFolder`, { path: state.name, paths:[{ path:focus.data?.key, order:1 }] }, token);
            } else {
               await axios.post(`${mainUrl}/image/newFolder`, { ...data }, token);
            }
         }
         // messageAlert("Амжилттай хадгалагдлаа")
         setFocus({ _uploaded_back: true });
      } catch (err) {
         console.log(err);
         // messageAlert(err)
      } finally {
         useLoading(false);
      }
   };

   const onChange = (name, value) => {
      if (name === 'name') {
         setData({
            paths: [
               { path: value, order: 1 },
               // { path: 'cards', order: 1 },
               // { path: 'its nest 2', order: 2 },
            ],
         });
      }

      setState((prev) => ({ ...prev, [name]: value }));
   };

   // console.log(folders, "^^^folders")
   // console.log(data, "^^^data")

   return (
      <Container>
         <div className="main">
            {focus.data?.key && (
               <div className="info_parent">
                  <div className="children">
                     <span className="title">Хавтас дотор: ( {focus.data?.doc_count} ) - Зураг байна</span>
                  </div>
               </div>
            )}
            <div className="body">
               <div className="input-wrap">
                  <label>Хавтасны нэр</label>
                  <input
                     type="text"
                     name="name"
                     onChange={(event) => onChange(event.target.name, event.target.value)}
                     //  disabled={!!focus.data?.key}
                     required
                     // value={focus.data ? focus.data?.key : state.name}
                     value={state.name}
                  />
               </div>
               <div className="input-wrap">
                  <label>Хавтасны байршил</label>
                  <select onChange={(event) => onChange('path', event.target.value)} value={state.path ?? ``}>
                     <option value="home">Задгай</option>
                     {folders.map((el, ind) => {
                        return (
                           <option key={ind} value={el.key} name={el.key}>
                              {el.key}
                           </option>
                        );
                     })}
                  </select>
               </div>
            </div>
         </div>

         <div className="footer">
            <SecondaryButton onClick={() => setFocus({ _back: true })}>Цуцлах</SecondaryButton>
            <div className="addition">
               {focus.data?.key && (
                  <PrimaryButton onClick={() => handleSubmit('delete')} danger>
                     Хавтас устгах
                  </PrimaryButton>
               )}
               <PrimaryButton onClick={() => handleSubmit()}>Хадгалах</PrimaryButton>
            </div>
         </div>
      </Container>
   );
};

export default Folder;

const Container = styled.div`
   .main {
      .info_parent {
         padding: 16px 24px;
         border-radius: 4px;

         display: grid;
         grid-template-columns: repeat(12, 1fr);
         gap: 16px;
         .children {
            grid-column: span 6 / auto;
            max-width: 100%;
            align-items: stretch;
            display: flex;
            flex-direction: column;
            gap: 4px;
         }
      }
   }
   .body {
      display: flex;
      padding: 30px;
      align-items: center;
      gap: 15px;
      background: ${(props) => props.theme.boxBackground};
      .input-wrap {
         width: calc((100% - 15px) / 2);
         input,
         select {
            width: 100%;
            border-radius: 4px;
            border: 1px solid ${(props) => props.theme.sectionBorderColor};
            margin-top: 8px;
            background: ${(props) => props.theme.boxBackground};
            color: ${(props) => props.theme.textColor};
            &:focus {
               outline: none;
            }
         }
         label {
            color: ${(props) => props.theme.lightTextColor};
            font-weight: 500;
         }
      }
   }
`;
