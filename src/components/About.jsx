function About() {
  return (
    <div className="flex flex-col items-center px-10 py-10 mt-10">

      <h1 className="text-4xl font-bold text-amber-800 mb-10">
        About FoodHub
      </h1>

      
      <div className="flex flex-col gap-6 w-[900px] text-xl text-amber-800 tracking-normal [word-spacing:4px] text-center">

        <p>
          FoodHub is a modern food ordering platform designed to connect
          people with their favorite restaurants. Our goal is to make food
          ordering simple, fast, and convenient for everyone.
        </p>

        <p>
          With FoodHub, you can explore a variety of restaurants, discover
          new dishes, and order your favorite meals from the comfort of
          your home.
        </p>

      </div>

      
      <div className="flex flex-col mt-10 max-w-[900px] gap-4">
        <h2 className="text-3xl font-semibold text-amber-700 text-center mb-5 mt-10">
          Our Mission
        </h2>

        <p className="text-amber-950 text-xl tracking-normal [word-spacing:4px] text-center">
          Our mission is to deliver delicious food from trusted restaurants
          to customers quickly and efficiently while supporting local
          businesses.
        </p>
      </div>

    </div>
  );
}

export default About;