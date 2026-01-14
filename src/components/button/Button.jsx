import style from "./button.module.css";

const Button = ({ title, type, link }) => {

  let additionalClass = "";
  if (type === "outline") {
    additionalClass = style["button--outline"];
  }

  return (
    <a
      href={link}
      className={`${style.button} ${additionalClass}`}>{title}</a>
  );
}

export default Button;