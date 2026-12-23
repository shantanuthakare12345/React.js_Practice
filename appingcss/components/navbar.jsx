import Logo from "./Logo";
import Profile from "./Profile";
import NavigationUi from "./Navigation";
import Style from "./navbar.module.css"

const Navbar = () => {
  return (
    <nav className={Style.navbar}>
      <article>
        <Logo />
      </article>
      <article>
        <NavigationUi />
      </article>
      <article>
        <Profile />
      </article>
    </nav>
  );
};

export default Navbar;