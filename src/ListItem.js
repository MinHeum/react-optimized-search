import React from "react";

const ListItem = React.memo(({ item }) => {
  return (
    <div
      style={{
        padding: "8px 12px",
        borderBottom: "1px solid #eee",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <div style={{ fontWeight: "bold", fontSize: "14px" }}>{item.name}</div>
        <div style={{ fontSize: "12px", color: "#666" }}>
          {item.jobTitle} at {item.company}
        </div>
        <div style={{ fontSize: "11px", color: "#888" }}>
          {item.email} • {item.city}, {item.country}
        </div>
      </div>
      <div style={{ fontSize: "11px", color: "#999" }}>{item.phone}</div>
    </div>
  );
});

export default ListItem;
