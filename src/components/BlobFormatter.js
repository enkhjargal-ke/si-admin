import React, { useEffect } from 'react';
import { useQuill } from 'react-quilljs';
import { FaImage } from "react-icons/fa"
import BlotFormatter from 'quill-blot-formatter'
import 'quill/dist/quill.snow.css';
import styled from 'styled-components';

const CustomUndo = () => (
    <svg viewBox="0 0 18 18">
        <polygon className="ql-fill ql-stroke" points="6 10 4 12 2 10 6 10" />
        <path
            className="ql-stroke"
            d="M8.09,13.91A4.6,4.6,0,0,0,9,14,5,5,0,1,0,4,9"
        />
    </svg>
);

const CustomButton = () => <Icon className="octicon" ><FaImage /></Icon>;

const Icon = styled.span`
    font-size:20px;
    svg{
        color:${props=>props.theme.lightTextColor};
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

const Editor = ({ setChange, name }) => {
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
            "font",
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

        let BlockEmbed = Quill.import('blots/block/embed');

        class ImageBlot extends BlockEmbed {
            static create(value) {
                let node = super.create();
                node.setAttribute('alt', value.alt);
                node.setAttribute('src', value.url);
                return node;
            }

            static value(node) {
                return {
                    alt: node.getAttribute('alt'),
                    url: node.getAttribute('src')
                };
            }
        }
        ImageBlot.blotName = 'image';
        ImageBlot.tagName = 'img';
        Quill.register(ImageBlot);

        const Font = Quill.import("formats/font");
        Font.whitelist = [
            "arial",
            "comic-sans",
            "courier-new",
            "georgia",
            "helvetica",
            "Inter",
            "lucida"
        ];
        Quill.register(Font, true);
    }

    useEffect(() => {
        if (quill) {
            // quill.clipboard.dangerouslyPasteHTML(7, '<h1>React Hook for Quill!</h1> <button>d 12React Hook for Quill!</button>');
            // quill.clipboard.dangerouslyPasteHTML(');

            quill.on('text-change', (delta, oldContents) => {
                console.log(quill.root.innerHTML); // Get innerHTML using quill
                setChange(name, quill.root.innerHTML)
                // console.log(quillRef.current.firstChild.innerHTML); // Get innerHTML using quillRef
            });
        }
    }, [quill, Quill]);

    const handleClick = () => {
        let range = quill.selection;
        quill.insertText(range?.index ?? 0, '\n', Quill.sources.USER);
        quill.insertEmbed(range?.index ?? 0 + 1, 'image', {
            alt: 'Quill Cloud',
            url: 'https://quilljs.com/0.20/assets/images/cloud.png',
        }, Quill.sources.USER);
        quill.setSelection(range?.index ?? 0 + 2, Quill.sources.SILENT);
    }

    return (
        <div>
            <div id="toolbar">
                <span className="ql-formats">
                    <select className="ql-font">
                        <option defaultValue >Fonts</option>
                        <option value="Inter" >Inter</option>
                        <option value="arial" > Arial </option>
                        <option value="comic-sans">Comic Sans</option>
                        <option value="courier-new">Courier New</option>
                        <option value="georgia">Georgia</option>
                        <option value="helvetica">Helvetica</option>
                        <option value="lucida">Lucida</option>
                    </select>
                    <select className="ql-size" defaultValue="medium">
                        <option  value="medium"  >Энгийн</option>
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
            <div ref={quillRef} />
            {/* <div id="editor" /> */}
        </div>
    );
};

export default Editor;
