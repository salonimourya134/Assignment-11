function Navbar({ totalItems }) {
  function scrollTo(event, target) {
    event.preventDefault();
    document.querySelector(target)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <nav className="navbar">
      <a
        className="navbar__logo"
        href="#home"
        onClick={(event) => scrollTo(event, "#home")}
      >
        Style Store
      </a>

      <div className="navbar__links">
        <a
          className="navbar__link"
          href="#description"
          onClick={(event) => scrollTo(event, "#description")}
        >
          Product Description
        </a>
        <a
          className="navbar__link"
          href="#products"
          onClick={(event) => scrollTo(event, "#products")}
        >
          All Products
        </a>
      </div>

      <a
        className="navbar__cart"
        href="#cart"
        aria-label="Open cart"
        onClick={(event) => scrollTo(event, "#cart")}
      >
        <span className="navbar__icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-cart-icon lucide-shopping-cart"><path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"/><path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"/><circle cx="18" cy="20" r="2"/><circle cx="8" cy="20" r="2"/></svg></span>
        {totalItems > 0 && <span className="navbar__count">{totalItems}</span>}
      </a>
    </nav>
  );
}

export default Navbar;
