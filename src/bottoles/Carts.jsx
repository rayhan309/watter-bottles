
const Carts = ({ bottole, removeHandel }) => {
    return (
        <div style={{
            border: '2px solid yellow',
            padding: '10px',
            margin: '20px',
        }}>
            <img style={{ width: '100px' }} src={bottole.img} alt="" />
            <p style={{ alignItems: 'center' }}>Name: {bottole.name}</p>
            <button onClick={() => removeHandel(bottole.id)} style={{ marginLeft: '10px' }}>X</button>
        </div>
    );
};

export default Carts;