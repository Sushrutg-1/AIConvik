function Navbar() {
  return (
    <>
      <section className="">
        <div className="nav flex justify-between  border  align-middle p-4 ">
          <div className="title">
            <h1 className="font-bold ">AIConvik</h1>
            {/* <img src={logo} alt="" className=""/> */}
          </div>

          <div className="links flex gap-8 align-middle">
            <a href="">Features</a>
            <a href="">How It Works</a>
            <a href="">Pricing</a>
            <a href="">Documentation</a>
          </div>
          <div className="forward flex gap-4">
            <a href="">Log In</a>
            <a href="">Register</a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Navbar;
