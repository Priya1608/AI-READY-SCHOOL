import "./Products.css";
import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function Products() {
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const data = [
    { type: "ai", title: "AI Courses", icon: "🤖", desc: "Learn AI from basics to advanced" },
    { type: "ml", title: "ML Tools", icon: "📊", desc: "Hands-on ML tools and models" },
    { type: "project", title: "Projects", icon: "💡", desc: "Real-world AI applications" }
  ];

  const filteredData =
    filter === "all" ? data : data.filter(item => item.type === filter);

  return (
    <section className="products">
      <h2 data-aos="fade-up">Our Products</h2>
      <p className="subtitle" data-aos="fade-up">
        Explore what we offer 🚀
      </p>

      {/* 🔍 FILTER BUTTONS */}
      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("ai")}>AI</button>
        <button onClick={() => setFilter("ml")}>ML</button>
        <button onClick={() => setFilter("project")}>Projects</button>
      </div>

      {/* 🧠 PRODUCT CARDS */}
      <div className="product-container">
        {filteredData.map((item, index) => (
          <div className="card" key={index} data-aos="zoom-in">
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <button>Explore</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;