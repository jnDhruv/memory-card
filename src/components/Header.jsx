import "../styles/header.css";
import githubLogo from "../assets/icons/github.svg";
import hintLogo from "../assets/icons/hint.svg";

export default function Header() {
  return (
    <header>
      <h1>
        Remember your <span>Pokémons</span>!
      </h1>
      <div>
        <button>
          <img src={hintLogo} alt="" width={40} />
        </button>
        <button>
          <img src={githubLogo} alt="" width={40} />
        </button>
      </div>
    </header>
  );
}
