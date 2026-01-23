import type { IPizza } from "../types/Interface-Pizza";

function Pizza({ name, ingredients, photoName, price, soldOut }: IPizza) {
  return (
    <li className={`pizza ${soldOut && "sold-out"}`}>
      <img src={photoName} alt={name} />
      <div>
        <h3 className="">{name}</h3>
        <p>{ingredients}</p>
        <span>{soldOut ? "Sold Out!" : `${price}$`}</span>
      </div>
    </li>
  );
}

export { Pizza };
