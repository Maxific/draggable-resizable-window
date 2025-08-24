import React, { useState } from "react";
import { Table, Button } from "antd";
import { Resizable } from "re-resizable";
import { MinusSquareOutlined, PlusSquareOutlined } from "@ant-design/icons";

const columns = [
  { title: "Имя", dataIndex: "name", key: "name" },
  { title: "Возраст", dataIndex: "age", key: "age" },
  { title: "Адрес", dataIndex: "address", key: "address" },
];

const data = [
  { key: 1, name: "Андрей", age: 32, address: "Москва" },
  { key: 2, name: "Ольга", age: 28, address: "Санкт-Петербург" },
  { key: 3, name: "Иван", age: 40, address: "Казань" },
];

const COLLAPSED_HEIGHT = 48;

const TableResizableWindow = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [size, setSize] = useState({ width: "80%", height: 200 });
  const [prevSize, setPrevSize] = useState(size);

  const handleCollapse = () => {
    setPrevSize(size); // запоминаем текущий размер
    setCollapsed(true);
    setSize((prev) => ({ ...prev, height: COLLAPSED_HEIGHT }));
  };
  const handleExpand = () => {
    setCollapsed(false);
    setSize(prevSize); // восстанавливаем предыдущий размер
  };

  return (
    <Resizable
      size={size}
      minHeight={COLLAPSED_HEIGHT}
      maxHeight={500}
      minWidth={200}
      maxWidth="100vw"
      enable={{
        top: true,
        right: true,
        bottom: true,
        left: true,
        topRight: true,
        bottomRight: true,
        bottomLeft: true,
        topLeft: true,
      }}
      onResizeStop={(e, direction, ref, d) => {
        setSize({
          width: ref.style.width,
          height: ref.style.height,
        });
        if (!collapsed) setPrevSize({ width: ref.style.width, height: ref.style.height });
      }}
      style={{
        margin: "32px auto",
        background: "#fff",
        border: "1px solid #eee",
        borderRadius: 8,
        overflow: "hidden",
        boxShadow: "0 2px 8px #00000022",
        width: size.width,
        transition: "height 0.2s",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", padding: "8px 16px", background: "#fafafa", borderBottom: collapsed ? "none" : "1px solid #eee", height: COLLAPSED_HEIGHT }}>
        <span style={{ flex: 1, fontWeight: 500 }}>Таблица</span>
        {collapsed ? (
          <Button icon={<PlusSquareOutlined />} size="small" onClick={handleExpand}>
            Развернуть
          </Button>
        ) : (
          <Button icon={<MinusSquareOutlined />} size="small" onClick={handleCollapse}>
            Свернуть
          </Button>
        )}
      </div>
      {!collapsed && (
        <div style={{ flex: 1, overflow: "auto" }}>
          <Table
            columns={columns}
            dataSource={data}
            pagination={false}
            size="small"
            style={{ background: "#fff" }}
            scroll={{ y: "calc(100vh - 300px)" }}
          />
        </div>
      )}
    </Resizable>
  );
};

export default TableResizableWindow;