import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import TableComponent from 'components/Table';
import useCustomSearchParams from "miscs/CustomSearchParams";
import Header from 'components/layouts/Header'

const index = () => {
  const navigate = useNavigate()
  const { typeid } = useParams()
  const [search, setSearch] = useCustomSearchParams()
  console.log(typeid, "typeid-->")
  const Handle = () => {
    console.log("zeze")
    navigate('2')
  }

  return (
    <div>
      <Header title={search.name} onClick={Handle} btntext="Шинэ мэдээлэл оруулах" />
      <TableComponent
        // isLoading={isLoading}
        // handle={handle}
        data={[]}
        TableData={Items}
      />
    </div>
  )
}

export default index

const Items = {
  columns: [
    {
      title: 'Нэр',
      dataIndex: 'firstName',
      key: 'firstName',
    },
    {
      title: 'И-мэйл хаяг',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Утасны дугаар',
      dataIndex: 'phoneNumber',
      key: 'phoneNumber',
    },
    {
      title: 'Хэрэглэгчийн төрөл',
      dataIndex: 'roles',
      key: 'roles',
    },
  ]
}

const segment = {
  parent_id:"3333",
  id: "1",
  name: "heeey2222",
  data: [
    {
      "type": "text-short",
      "name": "title"
    },
    {
      "type": "text-long",
      "name": "description"
    },
    {
      "type": "richtext",
      "name": "bodyCont"
    }
  ]
}

const datas = [
  {
    id: "1",
    name: "heeey2222",
    data: [
      {
        "type": "text-short",
        "name": "title"
      },
      {
        "type": "text-long",
        "name": "description"
      },
      {
        "type": "richtext",
        "name": "bodyCont"
      }
    ]
  },
  {
    id: "2",
    name: "heeey",
    data: [
      {
        "type": "text-short",
        "name": "title"
      },
      {
        "type": "text-long",
        "name": "description"
      },
      {
        "type": "richtext",
        "name": "bodyCont"
      }
    ]
  }
]