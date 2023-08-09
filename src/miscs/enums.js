export const saveType = Object.freeze({
	published: "published",
	draft: "draft",
})

export const ctypes = Object.freeze({
	text: "text",
	richtext: "richtext",
	float: "float",
	date: "date",
	media: "media",
	category: "category",
	boolean: "boolean",
})

export const saveTypeAsset = Object.freeze({
	published:{
		btnText:'Мэдээлэл хаах',
		statusText:'Нээлттэй',
		fontColor:'#328048',
		border:"#c6f0c2",
		color:"#eafbe8"
	},
	draft:{
		btnText:'Мэдээлэл нээх',
		statusText:'Хаалттай',
		fontColor:'#0c75af',
		border:"#b8e1ff",
		color:"#eaf5ff"
	}
})

export const booleanType = Object.freeze({
	true:{
		...saveTypeAsset.published,
		btnText:'',
		statusText:'Тийм',
	},
	false:{
		...saveTypeAsset.draft,
		btnText:'',
		statusText:'Үгүй',
	}
})

