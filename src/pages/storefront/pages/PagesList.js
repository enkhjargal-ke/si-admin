import { useMutation } from "@tanstack/react-query";
import request, { afterSuccess } from "miscs/request";
import React from "react";
import DeleteContent from "components/DeleteContent";
import { useForm } from "react-hook-form";
import SetErrorToInput from 'miscs/setErroToInput';
import styled from "styled-components";
import Button from "components/library/Button"
import { PlusOutlined } from "@ant-design/icons"
import { MdEdit } from "react-icons/md"
import { BiDuplicate } from "react-icons/bi"
import TextInput from "components/Inputs/TextInput";
import MediaInp from "pages/storefront/CollectionType/components/MediaInp";

const type = {
    add: {
        button_text: "Нэмэх",
        method: "post",
        icon:<PlusOutlined />
    },
    edit: {
        button_text: "Хадгалах",
        method: "put",
        icon:<MdEdit />
    },
    delete: {
        button_text: "Устгах",
        method: "delete",
    },
    copy: {
        button_text: "Хуулах",
        method: "post",
        icon:<BiDuplicate />
    }
}

const initial = { name: '', slug: '',  title:null, description:'', image:{} }

const PagesList = ({ handle, selected }) => {
    const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ url: `page/${selected.type === "copy"?``:selected.data.id ?? ``}`, method: type[selected.type]?.method, body: body }) })

    const { handleSubmit, control, formState: { errors }, watch, setError, reset, setValue } = useForm({
        defaultValues: initial
    })

    const info = watch()

    React.useEffect(() => {
        if(selected.type === "copy"){
            reset({...selected.data, name:selected.data.name + "-copy", slug:selected.data.slug + "-copy"})
        }else{
            reset(selected.data)
        }
    }, [])

    const submitHandle = (data) => {
        let body = data ? { name: data.name, slug: data.slug, seo:{ title:data.title, description:data.description, image:data.image.url } }: {}
        mutate(body,
            {
                onSuccess: (resdata) => {
                    afterSuccess({ id: 'page', resdata:resdata, type:selected.type === "copy"?`add`:selected.type, dataid:selected?.data?.id  })
                    handle(false)
                    reset(initial)
                },
                onError: (err) => SetErrorToInput(err, setError)
            })

    }

    if(selected.type === "delete"){
        return <DeleteContent modal={handle} handle={submitHandle} />
    }

    const onChange = (name, data) => {
        if(typeof name === "object" && name.name === "name"){
            setValue('slug', `/${name.target.value}`)
            setValue('title', name.target.value)
        }else{
            setValue(name, data)
        }
    }

    return (
        <>
            {selected.type === "copy" && <CopyStyle><BiDuplicate /> {selected.data.name}</CopyStyle>}
            <SettingComp >
                <form onSubmit={handleSubmit(submitHandle)} >
                    <div className='handle_body'>
                        <TextInput
                            label="Хуудасны нэр"
                            name="name"
                            control={control}
                            rules={{ required: "Хуудасны нэр ээ оруулна уу" }}
                            value={info?.name}
                            error={errors.name}
                            onChange={(e)=>onChange({ ...e, name:'name' })}
                            placeholder="Хуудасны нэр"
                        />
                        <TextInput
                            label="Холбоос (URL)"
                            name="slug"
                            control={control}
                            rules={{ required: "Холбоос аа оруулна уу" }}
                            value={info?.slug}
                            error={errors.slug}
                            placeholder="Жнь: /pages"
                        />
                    </div>
                    <div className="seo_sector">
                        <div className="title_par">Google - SEO</div>
                        <div className="row">
                            <TextInput
                                // label="Хуудасны нэр"
                                name="title"
                                control={control}
                                rules={{ required: false }}
                                value={info.name}
                                error={errors.title}
                                placeholder="Гарчиг"
                            />
                            <TextInput
                                // label="Холбоос (URL)"
                                name="description"
                                control={control}
                                rules={{ required: false }}
                                value={info?.description}
                                error={errors.description}
                                placeholder="Тайлбар"
                            />
                        </div>
                        <div className="image_sector">
                            <MediaInp 
                                register={{ name:'image' }}
                                width={"100%"}
                                value={info.image}
                                onChange={onChange}
                            />
                        </div>
                    </div>
                    <div className='button_par'>
                        <Button loading={isLoading} htmlType="submit" type="primary" icon={type[selected.type].icon}>
                        {type[selected.type].button_text}
                        </Button>
                    </div>
                </form>
            </SettingComp>
        </>
    )
}

export default PagesList

const CopyStyle = styled.div`
    display:flex;
    align-items:center;
    justify-content:flex-end;
    gap:10px;
    background-color:${props=>props.theme.lightMainColor};
    color:${props=>props.theme.mainColor};
    padding:10px 10px;
    border-radius:5px;
    width:fit-content;
    font-size:11px;
    font-weight:600;
    svg{
        font-size:16px;
    }
`

const SettingComp = styled.div`
    padding-top: 10px;
    user-select:none;
    .seo_sector{
        position:relative;
        border:1px solid ${props=>props.theme.sectionBorderColor};
        padding:30px;
        margin-bottom:12px;
        .title_par{
            position:absolute;
            top:-14px;
            left:18px;
            background-color:${props=>props.theme.lightMainColor};
            padding:2px 12px;
            border-radius:10px;
            font-size:12px;
            font-weight:500;
        }
        .row{
            display:flex;
            gap:15px;
        }
    }
    .handle_body{
      .inputs_parent{
        width:50%;
        .picker{
            display: flex;
        }
      }
    }
    .button_par{
      display:flex;
      justify-content:flex-end;
      gap:15px;
      button{
        display:flex;
        align-items:center;
        svg{
            font-size:17px;
        }
      }
    }
  `