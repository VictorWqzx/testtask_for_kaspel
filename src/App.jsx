import React, { useState } from 'react'
import { Table, Button, Modal, Form, Input, DatePicker, InputNumber, Space } from 'antd'
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'

export default function App() {
  const [data, setData] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingRecord, setEditingRecord] = useState(null)
  const [form] = Form.useForm()
  const [searchText, setSearchText] = useState('')

  // открыть модалку
  const showModal = (record = null) => {
    setEditingRecord(record)
    if (record) {
      form.setFieldsValue({
        ...record,
        date: dayjs(record.date),
      })
    } else {
      form.resetFields()
    }
    setIsModalOpen(true)
  }

  // сохранить
  const handleOk = () => {
    form.validateFields().then(values => {
      const newData = {
        key: editingRecord ? editingRecord.key : Date.now(),
        name: values.name,
        date: values.date.format('YYYY-MM-DD'),
        number: values.number,
      }

      if (editingRecord) {
        setData(data.map(item => (item.key === editingRecord.key ? newData : item)))
      } else {
        setData([...data, newData])
      }

      setIsModalOpen(false)
      setEditingRecord(null)
      form.resetFields()
    })
  }

  // удалить
  const handleDelete = key => {
    setData(data.filter(item => item.key !== key))
  }

  const columns = [
    {
      title: 'Имя',
      dataIndex: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Дата',
      dataIndex: 'date',
      sorter: (a, b) => dayjs(a.date).unix() - dayjs(b.date).unix(),
      render: text => dayjs(text).format('DD.MM.YYYY'),
    },
    {
      title: 'Число',
      dataIndex: 'number',
      sorter: (a, b) => a.number - b.number,
      render: num => <span style={{ fontWeight: 600, color: num > 50 ? 'green' : 'red' }}>{num}</span>,
    },
    {
      title: 'Действия',
      render: (_, record) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => showModal(record)} />
          <Button icon={<DeleteOutlined />} danger onClick={() => handleDelete(record.key)} />
        </Space>
      ),
    },
  ]

  // фильтр по поиску
  const filteredData = data.filter(item =>
    Object.values(item).some(val => String(val).toLowerCase().includes(searchText.toLowerCase()))
  )

  return (
    <div className="table-container">
      <div className="table-actions">
        <Input.Search
          placeholder="Поиск..."
          onChange={e => setSearchText(e.target.value)}
          style={{ maxWidth: 300 }}
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={() => showModal()}>
          Добавить
        </Button>
      </div>

      <Table columns={columns} dataSource={filteredData} />

      <Modal
        title={editingRecord ? 'Редактировать запись' : 'Добавить запись'}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={() => setIsModalOpen(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Имя" rules={[{ required: true, message: 'Введите имя' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="date" label="Дата" rules={[{ required: true, message: 'Выберите дату' }]}>
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="number" label="Число" rules={[{ required: true, message: 'Введите число' }]}>
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
