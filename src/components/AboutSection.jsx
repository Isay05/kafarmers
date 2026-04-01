export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="about-section__image-wrap">
        <img
          src="https://cdn.codia.ai/figma/aQQej3kSdmlzsXpwDigAJ1/img-72fb9c2a7955f824.png"
          alt="Kafarmer's Lechon cooking"
          className="about-section__image"
        />
      </div>
      <div className="about-section__content">
        <h2 className="about-section__heading">
          <span className="about-section__heading-dark">About </span>
          <span className="about-section__heading-orange">Us</span>
        </h2>
        <p className="about-section__tagline">
          Kafarmer&apos;s Lechon;Tikman ang Sarap!
        </p>
        <p className="about-section__text">
          Our lechon is freshly roasted to perfection with crispy skin and juicy, flavorful meat.
          Perfect for celebrations, family gatherings, or any special occasion.
        </p>
        <button className="btn-learn">Learn More</button>
      </div>
    </section>
  );
}
