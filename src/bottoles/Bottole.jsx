const Bottole = ({ bottole, handle }) => {

    const {img, name, price, stock} = bottole;
    
    return (
        <div style={{border: '2px solid yellow', padding: '20px'}}>
            <img style={{width: '250px'}} src={img} alt="" />
            <h3>{name}</h3>
            <p>${price}</p>
            <p>stock: {stock}</p>
            <button onClick={() => handle (bottole)}>Add to card</button>
        </div>
    );
};

export default Bottole;