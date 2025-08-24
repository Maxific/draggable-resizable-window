import React from "react";
import DraggableResizableWindow from "./DraggableResizableWindow";
import DocxViewer from "./DocxViewer";
import SwitchableCards from "./SwitchableCards";
import TableResizableWindow from "./TableWindow";


const TestBackground = () => {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 0,
      }}
    >

        <div style={{ padding: 32 }}>
      <SwitchableCards />
    </div>
      <DraggableResizableWindow>
        <DocxViewer />
      </DraggableResizableWindow>
      <TableResizableWindow />
      
    </div>
  );
};

export default TestBackground;