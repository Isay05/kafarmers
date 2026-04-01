const menuItems = [
  {
    id: 1,
    image: "https://cdn.codia.ai/figma/aQQej3kSdmlzsXpwDigAJ1/img-eb33614f1edf1023.png",
    title: "Whole Lechon",
    description: "Traditional Filipino roasted pig perfect for celebrations.",
  },
  {
    id: 2,
    image: "https://cdn.codia.ai/figma/aQQej3kSdmlzsXpwDigAJ1/img-c6cbbd2742135b14.png",
    title: "1 kilo Lechon",
    description: "Tikman ang sarap. Malutong, malasa, at sulit sa bawat kilo.",
  },
  {
    id: 3,
    image: "https://cdn.codia.ai/figma/aQQej3kSdmlzsXpwDigAJ1/img-789d2c7074637549.png",
    title: "Chilli Garlic with Crab Paste",
    description: "A perfect blend of chili garlic and crab paste—spicy, savory, and packed with umami.",
  },
];

export default function MenuSection() {
  return (
    <section id="menu" className="menu-section">
      <div className="menu-section__header">
        <h2 className="menu-section__title">
          <span className="menu-section__title-dark">Our </span>
          <span className="menu-section__title-orange">Menu</span>
        </h2>
      </div>
      <div className="menu-section__grid">
        {menuItems.map((item) => (
          <div key={item.id} className="menu-card">
            <div className="menu-card__img-wrap">
              <img src={item.image} alt={item.title} className="menu-card__img" />
            </div>
            <div className="menu-card__body">
              <h3 className="menu-card__title">{item.title}</h3>
              <p className="menu-card__desc">{item.description}</p>
              <button className="btn-order">Order Now</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
