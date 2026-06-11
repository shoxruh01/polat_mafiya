import { useEffect, useState } from "react";
import { FaShareAlt, FaHeart } from "react-icons/fa";
import { MdCompareArrows } from "react-icons/md";
import "./Api.css";

function Api() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=8")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className="products">
      <h1 className="products__title">Our Products</h1>

      <div className="products__grid">
        {products.map((item) => (
          <div className="products__card" key={item.id}>
            <img
              src={item.image}
              alt={item.title}
              className="products__img"
            />

            <div className="products__content">
              <h3>{item.title.slice(0, 15)}</h3>

              <p>{item.category}</p>

              <div className="products__price">
                <h4>Rp {item.price}</h4>

                <span>
                  Rp {(item.price * 2).toFixed(2)}
                </span>
              </div>
            </div>

            <div className="products__overlay">
              <button className="products__btn">
                Add to cart
              </button>

              <div className="products__icons">
                <span>
                  <FaShareAlt />
                  Share
                </span>

                <span>
                  <MdCompareArrows />
                  Compare
                </span>

                <span>
                  <FaHeart />
                  Like
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Api;