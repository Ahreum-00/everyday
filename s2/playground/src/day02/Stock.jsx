function Stock(){
  const stock = 0;
  const isNew = true;
  return (
    <div>
    <p>{isNew && <b>[NEW]</b>}
    {stock > 0 ? `재고${stock}`: "품절"}</p>
    </div>
  );
}


export default Stock;