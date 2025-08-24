import React, { useRef, useState } from "react";
import { Button, Upload, message } from "antd";
import { InboxOutlined } from "@ant-design/icons";
import * as docx from "docx-preview";
// ...existing code...

const { Dragger } = Upload;

const DocxViewer = () => {
  const viewerRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const props = {
    name: "file",
    multiple: false,
    accept: ".docx",
    showUploadList: false,
    customRequest: async ({ file }) => {
      setLoading(true);
      try {
        const arrayBuffer = await file.arrayBuffer();
        viewerRef.current.innerHTML = ""; 
        await docx.renderAsync(arrayBuffer, viewerRef.current);
      } catch (e) {
        message.error("Ошибка при просмотре файла");
      }
      setLoading(false);
    },
  };

  return (
    <div>
      <Dragger {...props} disabled={loading} style={{ marginBottom: 16 }}>
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <p className="ant-upload-text">
          Перетащите docx-файл сюда или нажмите для выбора
        </p>
      </Dragger>
      <div
        ref={viewerRef}
        style={{
          border: "1px solid #eee",
          minHeight: 200,
          maxHeight: 400,
          overflow: "auto",
          background: "#fff",
          padding: 12,
        }}
      />
    </div>
  );
};

export default DocxViewer;