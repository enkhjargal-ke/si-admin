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
import { useLoad } from "contexts/theme";
import Table from "components/library/Table"
// import { usePrompt } from "miscs/useBlocker";
import { ActionButtons } from "components/TableActions";
import useCustomSearchParams from "miscs/CustomSearchParams";
import { HeadTitle } from 'miscs/elements/Styles';
import { RiAddLine } from "react-icons/ri"
import { MdEdit } from "react-icons/md"
import DynamicInputs from "miscs/DynamicInputs";
import { IoMdCheckmark } from "react-icons/io"
import Button from 'components/library/Button';

const initial = { name: null, model: [] }

const CollectionType = () => {
    const { useLoading } = useLoad()
    const { typeid, storeid } = useParams()
    const { isLoading: loading, isFetched, data = {} } = useQuery(
        {
            queryKey: ['collection', typeid],
            queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/collection/getCollection`, method: "post", body: { webId: storeid, _id:typeid }, restype: "elastic" })
        }
    )
    const navigate = useNavigate()
    const [temp, setTemp] = useCustomSearchParams()
    const { isLoading, mutate } = useMutation({ mutationFn: (body) => request({ restype: "elastic", mainUrl: window.urls.elasticsearch, url: `/collection/createCollection`, method: "post", body: body }) })
    // const [ search, setSearch ] = useState({})
    const [dataSource, setDataSource] = useState(initial)
    const [modalOpen, setModalOpen] = useState(false);
    const [selectModal, setSelectModal] = useState(false)
    const [selectedInp, setSelectedInp] = useState({})

    useEffect(() => {
        if (typeid !== "new") {
            if(data.length !== 0){
                setDataSource({ id: data[0]?._id, ...data[0]?._source })
            }
        }
    }, [typeid, isFetched])

    useEffect(() => {
        if (temp.fromMenu === "true") {
            setDataSource(initial)
            setModalOpen(true)
            setTemp({})
        }
    }, [temp])

    const selectName = (data, exist) => {
        setDataSource(prev => ({ name: data.name, model: prev?.model || [] }))
        setModalOpen(false)
        if (exist) return
        setSelectModal(true)
    }

    const handle = (cond, type, data) => {
        if (type === "delete") {
            setDataSource(prev => ({ ...prev, model: [...prev.model.filter(item => item.order !== data.order)] }))
        } else {
            setSelectedInp(data)
            setSelectModal(cond)
        }
    }

    const SubmitHandle = () => {
        useLoading(true)
        const newObj = { name: dataSource.name, webId: storeid, model: dataSource.model.map((item, index) => ({ order: index + 1, label: item.label, type: item.type })) }
        mutate(
            newObj,
            {
                onSuccess: (data) => {
                    messageAlert("Амжилттай хадгалагдлаа");
                    console.log(data, "res data ->")
                    queryClient.refetchQueries({ queryKey: ['collection'] })
                    navigate(`/webspaces/${storeid}/collectiontype/fromMenu=true`)
                },
                onSettled: () => useLoading(true)
            }
        )
        
    }
    // useLoading(true)
	// usePrompt( 'Мэдээллээ хадаглана уу!', true );

    if(typeid !== "new" && loading) return (<Header title="..." />)

    return (
        <Container>
            { dataSource.name
                ? <ExistParent setModalOpen={setModalOpen} SubmitHandle={SubmitHandle} dataSource={dataSource} handle={handle} />
                : <BlankComponent isLoading={isLoading} setModalOpen={setModalOpen} />
            }

            <Modal title="Контент үүсгэх" width={500} open={modalOpen} onCancel={() => setModalOpen(false)} footer={null}>
                <HandleCollection selected={dataSource} selectName={selectName} />
            </Modal>

            <Modal title={dataSource.name} width={800} open={selectModal} onCancel={() => setSelectModal(false)} footer={null}>
                <SelectComponent selected={selectedInp} dataSource={dataSource} setSelectModal={setSelectModal} setDataSource={setDataSource} />
            </Modal>

        </Container>
    )
}

export default CollectionType

const ExistParent = ({ handle, dataSource, SubmitHandle, setModalOpen }) => {
    return (
        <ExistComponent>
            <HeadTitle className="header_v2">
                <div className="left">
                    <div className='text'>{dataSource.name}</div>
                    <Button type="default" icon={<MdEdit />} onClick={() => setModalOpen(true)}> Засах</Button>
                </div>

                <div className="right">
                    <Button className="add_field" type="default" icon={<RiAddLine />} onClick={() => handle(true, "add", {})} >Шинэ талбар Нэмэх</Button>
                    <Button type="primary" icon={<IoMdCheckmark />} onClick={SubmitHandle}> Хадгалах</Button>
                </div>
            </HeadTitle>

            <WrapperBox >
                <Table
                    dataSource={dataSource.model}
                    columns={[...columns, { title: '', key: 'action', render: (data) => <ActionButtons data={data} handle={handle} /> }]}
                    pagination={false}
                    rowKey={(record) => record.order}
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

const BlankComponent = ({ setModalOpen, isLoading }) => {
    return (
        <>
            <Header isLoading={isLoading} onClick={() => setModalOpen(true)} title="Шинээр үүсгэх" />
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
        dataIndex: 'label',
        key: 'label',
        render: (item, data) => {
            return (
                <Render>
                    <img src={DynamicInputs[data.type]?.icon} alt="icon" />
                    {item}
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