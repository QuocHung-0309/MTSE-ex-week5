import { useEffect, useRef, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { Card, Spin } from "antd";

const ProductByCategory = ({ category }) => {
  const [products, setProducts] = useState([]);
  const [skip, setSkip] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const limit = 6;

  const abortRef = useRef(null);

  const loadPage = async (currentSkip, currentCategory) => {
    if (!currentCategory) return;

    // Hủy request cũ khi gọi trang mới (đặc biệt khi đổi category)
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    try {
      const res = await fetch(
        `https://dummyjson.com/products/category/${encodeURIComponent(
          currentCategory
        )}?limit=${limit}&skip=${currentSkip}`,
        { signal: controller.signal }
      );
      const data = await res.json();
      const newProducts = data.products || [];

      // Gộp dữ liệu + tính hasMore dựa trên tổng hiện có
      setProducts((prev) => {
        const merged = currentSkip === 0 ? newProducts : [...prev, ...newProducts];
        setHasMore(merged.length < (data.total || 0));
        return merged;
      });

      setSkip(currentSkip + limit);
    } catch (e) {
      if (e.name !== "AbortError") {
        console.error("Lỗi fetch sản phẩm:", e);
      }
    } finally {
      setLoading(false);
    }
  };

  // Khi đổi category: reset & load trang đầu
  useEffect(() => {
    // reset
    setProducts([]);
    setSkip(0);
    setHasMore(true);

    // load trang đầu
    loadPage(0, category);

    // cleanup khi unmount/đổi category
    return () => abortRef.current?.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  // Load tiếp (next page)
  const fetchNext = () => {
    // Không gọi khi đang loading để tránh overlap
    if (!loading && hasMore) {
      loadPage(skip, category);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: 20 }}>📦 Sản phẩm: {category}</h2>
      <InfiniteScroll
        key={category}                 // ép re-mount khi đổi category
        dataLength={products.length}   // giúp lib nhận biết đã thêm bao nhiêu
        next={fetchNext}
        hasMore={hasMore}
        loader={
          <div style={{ textAlign: "center", padding: 10 }}>
            <Spin /> Đang tải...
          </div>
        }
        endMessage={
          <p style={{ textAlign: "center", marginTop: 10 }}>
            ✅ Hết sản phẩm
          </p>
        }
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "16px",
          }}
        >
          {products.map((p) => (
            <Card
              key={`${category}-${p.id}`} // key duy nhất theo category + id
              hoverable
              cover={
                <img
                  alt={p.title}
                  src={p.thumbnail}
                  style={{ height: 200, objectFit: "cover" }}
                />
              }
            >
              <Card.Meta title={p.title} description={`${p.price} USD`} />
            </Card>
          ))}
        </div>
      </InfiniteScroll>
    </div>
  );
};

export default ProductByCategory;
