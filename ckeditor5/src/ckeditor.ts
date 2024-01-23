/**
 * @license Copyright (c) 2014-2023, CKSource Holding sp. z o.o. All rights reserved.
 * For licensing, see LICENSE.md or https://ckeditor.com/legal/ckeditor-oss-license
 */

import { ClassicEditor } from '@ckeditor/ckeditor5-editor-classic';
import { Alignment } from '@ckeditor/ckeditor5-alignment';
import { Autoformat } from '@ckeditor/ckeditor5-autoformat';
import { Bold, Italic, Underline } from '@ckeditor/ckeditor5-basic-styles';
import { BlockQuote } from '@ckeditor/ckeditor5-block-quote';
// import { CKBox } from '@ckeditor/ckeditor5-ckbox';
// import { CloudServices } from '@ckeditor/ckeditor5-cloud-services';
// import { TableOfContents } from '@ckeditor/ckeditor5-document-outline';
import { Essentials } from '@ckeditor/ckeditor5-essentials';
import { FontColor, FontSize } from '@ckeditor/ckeditor5-font'; //FontFamily , FontBackgroundColor
// import { Heading } from '@ckeditor/ckeditor5-heading';
// import { Highlight } from '@ckeditor/ckeditor5-highlight';
// import { HtmlEmbed } from '@ckeditor/ckeditor5-html-embed';
import {
	AutoImage,
	Image,
	ImageCaption,
	ImageInsert,
	ImageResize,
	ImageStyle,
	ImageToolbar,
	ImageUpload,
	PictureEditing
} from '@ckeditor/ckeditor5-image';
// import { Indent } from '@ckeditor/ckeditor5-indent';
import { AutoLink, Link, LinkImage } from '@ckeditor/ckeditor5-link';
import { List } from '@ckeditor/ckeditor5-list';
import { MediaEmbed } from '@ckeditor/ckeditor5-media-embed';
import { Paragraph } from '@ckeditor/ckeditor5-paragraph';
import { PasteFromOffice } from '@ckeditor/ckeditor5-paste-from-office';
import { RemoveFormat } from '@ckeditor/ckeditor5-remove-format';
import {
	Table,
	TableCaption,
	TableCellProperties,
	TableColumnResize,
	TableProperties,
	TableToolbar
} from '@ckeditor/ckeditor5-table';
import { TextTransformation } from '@ckeditor/ckeditor5-typing';

// You can read more about extending the build with additional plugins in the "Installing plugins" guide.
// See https://ckeditor.com/docs/ckeditor5/latest/installation/plugins/installing-plugins.html for details.

class Editor extends ClassicEditor {
	public static override builtinPlugins = [
		Alignment,
		AutoImage,
		AutoLink,
		Autoformat,
		BlockQuote,
		Bold,
		// CKBox,
		// CloudServices,
		Essentials,
		// FontBackgroundColor,
		FontColor,
		// FontFamily,
		FontSize,
		// Heading,
		// Highlight,
		// HtmlEmbed,
		Image,
		ImageCaption,
		ImageInsert,
		ImageResize,
		ImageStyle,
		ImageToolbar,
		ImageUpload,
		// Indent,
		Italic,
		Link,
		LinkImage,
		List,
		MediaEmbed,
		Paragraph,
		PasteFromOffice,
		PictureEditing,
		RemoveFormat,
		Table,
		TableCaption,
		TableCellProperties,
		TableColumnResize,
		// TableOfContents,
		TableProperties,
		TableToolbar,
		TextTransformation,
		Underline
	];

	public static override defaultConfig = {
		toolbar: {
			items: [
				// 'heading',
				// '|',
				'fontSize',
				// 'fontFamily',
				// 'fontBackgroundColor',
				'fontColor',
				'bold',
				'blockQuote',
				'italic',
				'underline',
				'link',
				'alignment',
				'bulletedList',
				'numberedList',
				// '|',
				// 'mediaEmbed',
				// 'insertTable',
				// 'outdent',
				// 'indent',
				'|',
				// 'imageInsert',
				// 'imageUpload',
				'mediaEmbed',
				'insertTable',
				// 'htmlEmbed',
				// 'highlight',
				'removeFormat',
				'undo',
				'redo'
			]
		},
		// heading: {
        //     HeadingOption: [
        //         { model: 'paragraph', view: 'span', title: 'Paragraphaa', class: 'ck-heading_paragraph' },
        //         { model: 'heading1', view: 'h1', title: 'Headingggg 1', class: 'ck-heading_heading1' },
        //         { model: 'heading2', view: 'h2', title: 'Heading 2', class: 'ck-heading_heading2' },
        //         { model: 'heading3', view: 'h3', title: 'Heading 333', class: 'ck-heading_heading2' },
        //         { model: 'heading4', view: 'h3', title: 'Heading 333', class: 'ck-heading_heading2' },
        //         { model: 'heading5', view: 'h3', title: 'Heading 333', class: 'ck-heading_heading2' },
        //         { model: 'heading6', view: 'h3', title: 'Heading 333', class: 'ck-heading_heading2' },
        //     ]
        // },
		language: 'en',
		image: {
			toolbar: [
				'imageTextAlternative',
				'toggleImageCaption',
				'imageStyle:inline',
				'imageStyle:block',
				'imageStyle:side',
				'linkImage'
			]
		},
		table: {
			contentToolbar: [
				'tableColumn',
				'tableRow',
				'mergeTableCells',
				'tableCellProperties',
				'tableProperties'
			]
		}
	};
}

export default Editor;
