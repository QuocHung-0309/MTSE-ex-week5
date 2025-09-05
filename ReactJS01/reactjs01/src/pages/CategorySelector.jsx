import { useEffect, useState } from "react";
import { Select } from "antd";
import ProductByCategory from "./ProductByCategory";

const CategorySelector = () => {
  const [categories, setCategories] = useState([]);
  const [selected, setSelected] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then(res => res.json())
      .then(setCategories)
      .catch(console.error);
  }, []);

  return (
    <div>
      <Select
        placeholder="Chọn danh mục"
        style={{ width: 250, marginBottom: 20 }}
        options={categories.map(c => ({
          label: c.name || c,   // nếu là object thì lấy tên, nếu là string thì lấy chính nó
          value: c.slug || c    // value thì lấy slug hoặc chính nó
        }))}
        onChange={(value) => setSelected(value)}
      />

      {selected && <ProductByCategory category={selected} />}
    </div>
  );
};

export default CategorySelector;
