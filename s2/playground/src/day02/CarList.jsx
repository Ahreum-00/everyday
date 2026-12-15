const carList = [
  { id: 1, color: "red", brand: "람보르기니" },
  { id: 2, color: "gray", brand: "포르쉐" },
  { id: 3, color: "black", brand: "마쉐라티" },
];

function CarList() {
  return (
    <table>
      <tbody>
      {carList.map((car)=>(<tr key={car.id}>
        <td>{car.id}</td>
        <td>{car.color}</td>        
        <td>{car.color === "red" ? <b>{car.brand}</b> : car.brand}</td>
      </tr>))}
      </tbody>
    </table>
  );
}

export default CarList;