interface IProps {
  closeHour: number;
}
function Order({ closeHour }: IProps) {
  return (
    <div className="order">
      <p>
        We're currently open untill {closeHour}:00. Come visit us or order
        online.
      </p>
      <button className="btn">Order</button>
    </div>
  );
}

export default Order;
