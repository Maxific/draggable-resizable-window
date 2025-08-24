import React from "react";
import { Rnd } from "react-rnd";
import { Card } from "antd";

const DraggableResizableWindow = ({ children }) => (
  <Rnd
    default={{
      x: 100,
      y: 100,
      width: 400,
      height: 300,
    }}
    minWidth={200}
    minHeight={100}
    bounds="window"
    style={{ zIndex: 1000, position: "absolute" }}
  >
    <Card
      title="Окно"
      bordered={false}
      style={{ height: "100%", overflow: "auto" }}
    >
      {children}
    </Card>
  </Rnd>
);

export default DraggableResizableWindow;