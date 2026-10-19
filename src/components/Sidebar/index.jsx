import logo from "../../assets/logo.png";
import { IconAccount } from "../Icons/IconAccount";
import { IconFeed } from "../Icons/IconFeed";
import { IconInfo } from "../Icons/IconInfo";
import { IconLogin } from "../Icons/IconLogin";

const Sidebar = () => {
  return (
    <aside>
      <div>
        <img src={logo} alt="Logo Code Connect" />
        <button>Publicar</button>
      </div>

      <nav>
        <ul>
          <li>
            <a href="#">
              <IconFeed />
              <span>Feed</span>
            </a>
          </li>
          <li>
            <a href="#">
              <IconAccount />
              <span>Perfil</span>
            </a>
          </li>
          <li>
            <a href="#">
              <IconInfo />
              <span>Sobre nós</span>
            </a>
          </li>
          <li>
            <a href="#">
              <IconLogin />
              <span>Sair</span>
            </a>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
