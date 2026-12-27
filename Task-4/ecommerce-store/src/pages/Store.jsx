
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Cart from "../components/Cart.jsx";

const PAGE = 12;
const API = "https://mcp.10ml.com/api/v1/perfumes";

const IMAGES = [
  "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600",
  "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600",
  "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600",
  "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=600",
];

export default function Store() {
  const [products, setProducts] = useState([]);
  const [limit] = useState(PAGE);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState("loading");
  const [retry, setRetry] = useState(0);
  const [cart, setCart] = useState([]);

  // Cursor-based pagination
  const [cursor, setCursor] = useState(null);
  const [nextCursor, setNextCursor] = useState(null);

  useEffect(() => {
    const ctrl = new AbortController();

    const fetchProducts = async () => {
      setStatus("loading");

      try {
        const params = new URLSearchParams({
          limit: String(limit),
        });

        if (cursor) {
          params.set("cursor", cursor);
        }

        const response = await fetch(
          `${API}?${params.toString()}`,
          { signal: ctrl.signal }
        );

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        const results = data.results || [];

        const formattedProducts = results.map((p, index) => ({
          id: p.id,
          title: p.name,
          brand: p.house,
          price: 2500,
          thumbnail: IMAGES[
            (index + (cursor ? PAGE : 0)) % IMAGES.length
          ],
          family: p.family,
          notes: p.key_notes || [],
          accords: p.accords || [],
          description: p.character || "",
          gender: p.gender,
        }));

        // First page replaces products.
        // Next pages append new products without duplicates.
        setProducts((previous) => {
          if (!cursor) return formattedProducts;

          const existing = new Map(
            previous.map((p) => [p.id, p])
          );

          formattedProducts.forEach((p) => {
            existing.set(p.id, p);
          });

          return Array.from(existing.values());
        });

        setTotal(data.total || 0);
        setNextCursor(data.next_cursor || null);
        setStatus("ready");

      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Perfume API Error:", error);
          setStatus("error");
        }
      }
    };

    fetchProducts();

    return () => ctrl.abort();
  }, [limit, cursor, retry]);

  const change = (product, step) =>
    setCart((c) => {
      if (!c.some((i) => i.id === product.id)) {
        return step > 0
          ? [...c, { ...product, qty: 1 }]
          : c;
      }

      return c
        .map((i) =>
          i.id === product.id
            ? { ...i, qty: i.qty + step }
            : i
        )
        .filter((i) => i.qty > 0);
    });

  const count = cart.reduce((n, i) => n + i.qty, 0);

  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="wrap">
          <h1>Ecommerce Store</h1>
          <p>
            <Link to="/home">Home</Link> /{" "}
            <span>Ecommerce Store</span>
          </p>
        </div>
      </section>

      <main className="shop">
        <div className="wrap">
          <p className="eyebrow">🛍 SHOP</p>

          <h2>Ecommerce Store</h2>

          <div className="layout">
            <div>
              <div className="grid">
                {products.map((p) => (
                  <article key={p.id} className="card">
                    <img
                      src={p.thumbnail}
                      alt={p.title}
                      loading="lazy"
                    />

                    <h3>{p.title}</h3>

                    <p>{p.brand}</p>

                    <p>${p.price}</p>

                    <button
                      className="btn"
                      onClick={() => change(p, 1)}
                    >
                      + Add to Cart
                    </button>
                  </article>
                ))}
              </div>

              <div className="more">
                {status === "loading" && (
                  <p role="status">
                    Loading perfumes…
                  </p>
                )}

                {status === "error" && (
                  <p role="alert">
                    Products couldn’t load.{" "}
                    <button
                      onClick={() => setRetry((r) => r + 1)}
                    >
                      Try again
                    </button>
                  </p>
                )}

                {status === "ready" &&
                  products.length < total &&
                  nextCursor && (
                    <button
                      onClick={() => setCursor(nextCursor)}
                    >
                      Show more
                    </button>
                  )}

                {status === "ready" &&
                  products.length > 0 &&
                  !nextCursor && (
                    <p>No more perfumes available.</p>
                  )}
              </div>

              <p className="api-credit">
                Data:{" "}
                <a
                  href="https://10ml.com/perfume-api"
                  target="_blank"
                  rel="noreferrer"
                >
                  10ML Fragrance Index
                </a>
              </p>
            </div>

            <Cart
              items={cart}
              onChange={change}
              onClear={() => setCart([])}
            />
          </div>
        </div>
      </main>

      {count > 0 && (
        <a className="float" href="#cart">
          View cart ({count})
        </a>
      )}
    </>
  );
}
