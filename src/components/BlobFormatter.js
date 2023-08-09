import React, { useEffect, useMemo } from 'react';
import { useQuill } from 'react-quilljs';
import { FaImage } from "react-icons/fa"
import BlotFormatter from 'quill-blot-formatter'
import 'quill/dist/quill.snow.css';
import styled from 'styled-components';
// daraa oor file dotor oruul arai olon duudaj baina
// {isFileShow !== false && <Media hideThis={() => setIsFileShow(false)} modal={true}/>}

const CustomUndo = () => (
    <svg viewBox="0 0 18 18">
        <polygon className="ql-fill ql-stroke" points="6 10 4 12 2 10 6 10" />
        <path
            className="ql-stroke"
            d="M8.09,13.91A4.6,4.6,0,0,0,9,14,5,5,0,1,0,4,9"
        />
    </svg>
);


//ADD TABLE
const CustomButton = () => <Icon className="octicon" ><FaImage /></Icon>;

const Icon = styled.span`
    font-size:20px;
    svg{
        color:${props => props.theme.lightTextColor};
        color:#444;
    }
`

const CustomRedo = () => (
    <svg viewBox="0 0 18 18">
        <polygon className="ql-fill ql-stroke" points="12 10 14 12 16 10 12 10" />
        <path
            className="ql-stroke"
            d="M9.91,13.91A4.6,4.6,0,0,1,9,14a5,5,0,1,1,5-5"
        />
    </svg>
);

function undoChange() {
    this.quill.history.undo();
}
function redoChange() {
    this.quill.history.redo();
}

const Editor = ({ setChange, name, value, setMediaOpen, image, setImage }) => {
    const { quill, quillRef, Quill } = useQuill({
        modules: {
            blotFormatter: {},
            toolbar: {
                container: "#toolbar",
                handlers: {
                    undo: undoChange,
                    redo: redoChange,
                }
            },
        },
        formats: [
            "header",
            // "font",
            "size",
            "bold",
            "italic",
            "underline",
            "align",
            "strike",
            "script",
            "blockquote",
            "background",
            "list",
            "bullet",
            "indent",
            "link",
            "image",
            "video",
            "color",
        ]
    });

    if (Quill && !quill) {
        Quill.register('modules/blotFormatter', BlotFormatter);


        const Size = Quill.import("formats/size");
        Size.whitelist = ["extra-small", "small", "medium", "large"];
        Quill.register(Size, true);

        let align = 'data-align'
        let BlockEmbed = Quill?.import('blots/block/embed');
        class ImageBlot extends BlockEmbed {
            static create(value) {
                let node = super.create();
                node.setAttribute('alt', value.alt);
                node.setAttribute('src', value.url);
                node.setAttribute('width', value.width);
                node.setAttribute('class', value.class);
                node.setAttribute('height', value.height);
                node.setAttribute('data-align', value[align]);
                node.setAttribute('style', value.style);

                return node;
            }

            static value(node) {
                return {
                    alt: node.getAttribute('alt'),
                    url: node.getAttribute('src'),
                    width: node.getAttribute('width'),
                    class: node.getAttribute('class'),
                    height: node.getAttribute('height'),
                    [align]: node.getAttribute('data-align'),
                    style: node.getAttribute('style'),
                };
            }
        }
        ImageBlot.blotName = 'image';
        ImageBlot.tagName = 'img';
        Quill.register(ImageBlot);


        // const Font = Quill.import("formats/font");
        // Font.whitelist = [
        //     "arial",
        //     "comic-sans",
        //     "courier-new",
        //     "georgia",
        //     "helvetica",
        //     "Inter",
        //     "lucida"
        // ];
        // Quill.register(Font, true);
    }

    useEffect(() => {
        if (quill) {
            quill.clipboard.dangerouslyPasteHTML(0, `${value}`);
            quill.on('text-change', () => {
                // console.log(HtmlToText)
                setChange(name, quill.root.innerHTML, "richtext")
            });
        }
    }, [quill, Quill, value]);

    const handleClick = () => {
        setMediaOpen(true)
    }

    useMemo(() => {
        if(image?._id){
            let range = quill?.selection;
            quill?.insertText(range?.savedRange?.index ?? 0, '\n', Quill.sources.USER);
            quill?.insertEmbed(range?.savedRange?.index ?? 0 + 1, 'image', {
                alt: image?.alt??image?.name,
                url: image?.url,
            }, Quill.sources.USER);
            quill?.setSelection(range?.savedRange?.index ?? 0 + 2, Quill.sources.SILENT);
            setImage({})
        }
    }, [image?._id, quill])

    return (
        <div>
            <div id="toolbar">
                <span className="ql-formats">
                    {/* <select className="ql-font">
                        <option defaultValue >Fonts</option>
                        <option value="Inter" >Inter</option>
                        <option value="arial" > Arial </option>
                        <option value="comic-sans">Comic Sans</option>
                        <option value="courier-new">Courier New</option>
                        <option value="georgia">Georgia</option>
                        <option value="helvetica">Helvetica</option>
                        <option value="lucida">Lucida</option>
                    </select> */}
                    <select className="ql-size" defaultValue="medium">
                        <option value="medium"  >Энгийн</option>
                        <option value="small">Жижиг</option>
                        <option value="large">Том</option>
                    </select>
                    <select className="ql-header" defaultValue="">
                        <option value="" >Normal</option>
                        <option value="1">Том 1</option>
                        <option value="2">Том 2</option>
                        <option value="3">Том 3</option>
                        <option value="4">Том 4</option>
                        <option value="5">Том 5</option>
                        <option value="6">Том 6</option>
                    </select>
                </span>
                <span className="ql-formats">
                    <button className="ql-bold" />
                    <button className="ql-italic" />
                    <button className="ql-underline" />
                    <button className="ql-strike" />
                </span>
                <span className="ql-formats">
                    <button className="ql-list" value="ordered" />
                    <button className="ql-list" value="bullet" />
                    <button className="ql-indent" value="-1" />
                    <button className="ql-indent" value="+1" />
                </span>

                <span className="ql-formats">
                    <button className="ql-blockquote" />
                    <select className="ql-align" />
                    <select className="ql-color" />
                    <select className="ql-background" />
                </span>
                <span className="ql-formats">
                    <button className="ql-link" />
                    <button className="ql-video" />
                    <button onClick={handleClick} >
                        <CustomButton />
                    </button>
                </span>

                <span className="ql-formats">
                    <button className="ql-clean" />
                    <button className="ql-undo">
                        <CustomUndo />
                    </button>
                    <button className="ql-redo">
                        <CustomRedo />
                    </button>

                </span>
            </div>
            <div ref={quillRef} onBlur={() => setChange(name, quill?.root?.innerHTML, "richtext")} />
            {/* dangerouslySetInnerHTML={{__html: `${value}` }} */}
            {/* <div id="editor" /> */}
        </div>
    );
};

export default Editor;
