function HeroSection() {
  return (
    <>
      <div className="hero bg-linear-to-r from-cyan-500 to-blue-500 text-center mt-5 w-full h-96 p-10 my-auto">
        <p className="border w-fit rounded-2xl p-2 m-auto mt-9">
          Announcing our product AIConnvik.
        </p>
        <h1 className="font-bold  text-4xl mt-2">
          Your Smart AI Assistant for Every Conversation
        </h1>
        <h2 className="mt-3 text-blue-900/25">
          An intelligent AI platform designed to help you think faster, write
          better, and solve problems instantly.
        </h2>

        <div className="connect flex align-middle items-center justify-center mt-5 ">
          <button className="rounded hover:bg-amber-50">Get Started</button>
          <a href="">
            Learn More <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </>
  );
}

export default HeroSection;
