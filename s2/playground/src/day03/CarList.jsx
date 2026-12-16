function CarList({ cars }) {
  return (
    <ul>
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </ul>
  );
}

function CarCard ({car}) {
  return (
    <li>
    {car.id}. {car.brand} ({car.color})
    </li>
  );
}


export default CarList;