import React from "react";
import { FixedSizeList as List } from "react-window";
import ListItem from "./ListItem";

const Row = ({ index, style, data }) => (
  <div style={style}>
    <ListItem item={data[index]} />
  </div>
);

function SearchList({ items }) {
  return (
    <List
      height={500}
      width={"100%"}
      itemCount={items.length}
      itemSize={75}
      itemData={items}
    >
      {Row}
    </List>
  );
}

export default SearchList;
