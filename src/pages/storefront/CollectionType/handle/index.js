import Modal from "components/library/Modal";
import Header from "components/layouts/Header";
import { WrapperBox } from "miscs/elements/Styles"
import { StoreCardStyle } from "pages/general/LandingPage/index"
import React, { useEffect, useState } from "react";
import HandleCollection from "pages/storefront/CollectionType/handle/HandleCollection";
import { VscAdd } from "react-icons/vsc"
import { IoMdAdd } from "react-icons/io"
import SelectComponent from "pages/storefront/CollectionType/handle/SelectComponent";
import styled from "styled-components";
import { useMutation, useQuery } from "@tanstack/react-query"
import request from "miscs/request"
import { queryClient } from "index"
import messageAlert from "miscs/MessageAlert";
import { useParams, useNavigate } from "react-router-dom"
import Table from "components/library/Table"
import { ActionButtons } from "components/TableActions";
import useCustomSearchParams from "miscs/CustomSearchParams";
import { HeadTitle } from 'miscs/elements/Styles';
import { RiAddLine } from "react-icons/ri"
import { MdEdit } from "react-icons/md"
import { IoMdCheckmark } from "react-icons/io"
import Button from 'components/library/Button';


const CollectionType = () => {
    const { typeid, storeid } = useParams()
    const navigate = useNavigate()
    const [ temp, setTemp ] = useCustomSearchParams()
    // put ni ajillahgui bn
    const { mutate } = useMutation({ mutationFn: (body) => request({ url: `test${typeid !== "new"? `/${typeid}` : ``}`, method: typeid !== "new" ? "put" : "post", body: body }) })
    const [ search, setSearch ] = useState({})
    const [dataSource, setDataSource] = useState([])
    const [modalOpen, setModalOpen] = useState(false);
    const [selectModal, setSelectModal] = useState(false)
    const [selectedInp, setSelectedInp] = useState({})
    const { isFetched, data:CollectionData = {}} = useQuery( { queryKey: ['test', typeid], queryFn: typeid !== "new" ? () => request({ url: `test?web_id=${storeid}&id=${typeid}` }) : () => false } )

    useEffect(() =>{
        if(typeid !== "new"){
            setSearch(CollectionData)
            setDataSource(CollectionData?.data)
        }else{
            setSearch({})
            setDataSource([])
        }
    },[isFetched, typeid])
    
    useEffect(() => {
        if (temp.fromMenu === "true") {
            setModalOpen(true)
            setTemp({})
        }
    }, [temp])

    const selectName = (data, exist) => {
        setSearch(data)
        setModalOpen(false)
        if (exist) return
        setSelectModal(true)
    }

    const handle = (cond, type, data) => {
        if (type === "delete") {
            setDataSource(prev => [...prev.filter(item => item.name !== data.name)])
        } else {
            setSelectedInp(data)
            setSelectModal(cond)
        }
    }

    const SubmitHandle = () => {
        mutate( typeid !== "new"? { name: search.name} : { name: search.name, data: dataSource, web_id:storeid },
            {
                onSuccess: (data) => {
                    messageAlert("Амжилттай хадгалагдлаа");
                    queryClient.refetchQueries({ queryKey: ['test'] })
                    navigate(`/webspaces/${storeid}/collectiontype/${data?.id}`)
                },
            }
        )
    }

    return (
        <Container>
            {search.name
                ? <ExistParent setModalOpen={setModalOpen} SubmitHandle={SubmitHandle} dataSource={dataSource} handle={handle} setSelectModal={setSelectModal} search={search} />
                : <BlankComponent setModalOpen={setModalOpen} />
            }

            <Modal title="Контент үүсгэх" width={500} open={modalOpen} onCancel={() => setModalOpen(false)} footer={null}>
                <HandleCollection selected={search} selectName={selectName} />
            </Modal>

            <Modal title={search.name} width={800} open={selectModal} onCancel={() => setSelectModal(false)} footer={null}>
                <SelectComponent selected={selectedInp} dataSource={dataSource} setSelectModal={setSelectModal} setDataSource={setDataSource} />
            </Modal>

        </Container>
    )
}

export default CollectionType

const ExistParent = ({ search, handle, dataSource, SubmitHandle, setModalOpen }) => {
    return (
        <ExistComponent>
            <HeadTitle className="header_v2">
                <div className="left">
                    <div className='text'>{search.name}</div>
                    <Button type="default" icon={<MdEdit />} onClick={() => setModalOpen(true)}> Засах</Button>
                </div>

                <div className="right">
                    <Button className="add_field" type="default" icon={<RiAddLine />} onClick={() => handle(true, "add", {})} >Шинэ талбар Нэмэх</Button>
                    <Button type="primary" icon={<IoMdCheckmark />} onClick={SubmitHandle}> Хадгалах</Button>
                </div>
            </HeadTitle>

            <WrapperBox >
                <Table
                    dataSource={dataSource}
                    columns={[...columns, { title: '', key: 'action', render: (data) => <ActionButtons data={data} handle={handle} /> }]}
                    pagination={false}
                    rowKey={(record) => record.name}
                />
            </WrapperBox>
            <div onClick={() => handle(true, "add", {})} className="add_btn">
                <div className="svg"><IoMdAdd /></div>
                <span className="text">Шинээр нэмэх</span>
            </div>
        </ExistComponent>
    )
}

const ExistComponent = styled.div`
    .header_v2{
        .left, .right{
            display:flex;
            align-items:center;
            gap:15px;
        }
        .left{
            button{
                color:${props => props.theme.lightTextColor};
                svg{
                    color:${props => props.theme.lightTextColor};
                }
            }
        }
        .right{
            .add_field{
                background-color: ${props => props.theme.lightMainColor};
                color:${props => props.theme.mainColor};
                svg{
                    color:${props => props.theme.mainColor};
                }
            }
        }
    }
`

const BlankComponent = ({ setModalOpen }) => {
    return (
        <>
            <Header onClick={() => setModalOpen(true)} title="Шинээр үүсгэх" />
            <StoreCardStyle>
                <div onClick={() => setModalOpen(true)} className='add_card'>
                    <VscAdd /><span className='text'>Шинээр үүсгэх</span>
                </div>
            </StoreCardStyle>
        </>
    )
}

const Container = styled.div`
    .add_btn{
        border-radius: 0px 0px ${props => props.theme.halfBorderRadius} ${props => props.theme.halfBorderRadius};
        background-color: ${props => props.theme.lightMainColor};
        padding:20px 30px;
        display:flex;
        align-items:center;
        gap:15px;
        cursor:pointer;
        .text{
            color:${props => props.theme.mainColor};
            font-size:${props => props.theme.fs2};
            font-weight:600;
        }
        .svg{
            height: 2rem;
            width: 2rem;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            background-color: ${props => props.theme.lightMainColor};
            svg{
                font-size:20px;
                color:${props => props.theme.mainColor};
            }
        }
    }
`

const columns = [
    {
        title: 'Нэр',
        dataIndex: 'name',
        key: 'name',
        render: (item, data) => {
            return (
                <Render>
                    <img src={`${data.icon}`} alt="icon" />
                    {data.nameMn || item}
                </Render>
            )
        }
    },
    {
        title: 'Төрөл',
        dataIndex: 'type',
        key: 'type',
    },
];

const Render = styled.div`
    display:flex;
    align-items:center;
    gap: 15px;
    img{
        width:33px;
    }
`