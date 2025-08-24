import React, { useState } from "react";
import { Card, Row, Col } from "antd";

const cards = [
  { id: 1, title: "Карточка 1", content: "Контент 1" },
  { id: 2, title: "Карточка 2", content: "Контент 2" },
  { id: 3, title: "Карточка 3", content: "Контент 3" },
];

const SwitchableCards = () => {
  const [selected, setSelected] = useState(cards[0].id);

  return (
    <Row gutter={16}>
      {cards.map((card) => (
        <Col key={card.id}>
          <Card
            title={card.title}
            bordered={selected === card.id}
            style={{
              width: 200,
              cursor: "pointer",
              borderColor: selected === card.id ? "#1890ff" : "#f0f0f0",
              boxShadow: selected === card.id ? "0 0 8px #1890ff55" : "none",
            }}
            onClick={() => setSelected(card.id)}
          >
            {card.content}
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default SwitchableCards;