import { use, useEffect, useState } from "react";
import Bottole from "./Bottole";
import { addToStoredCart, getToCart, removeId } from "../utilities/localeStorage";
import Carts from "./Carts";

const Bottoles = ({ dataPromiss }) => {

    const bottoles = use(dataPromiss)

    const [data, setData] = useState([])

    const handle = (bottole) => {
        console.log('hello');
        const newData = [...data, bottole]
        setData(newData)

        // seved to local storage
        addToStoredCart(bottole.id)
    }

    const removeHandel = id => {

        const newData = data.filter(bottole => bottole.id !== id)
        setData(newData)
        removeId(id)

    }


    // useEffect
    useEffect(() => {
        const storageCartIds = getToCart()
        // console.log(storageCartIds);

        const storedCart = [];

        // loop for ids
        for (const id of storageCartIds) {
            const cartBottle = bottoles.find(bottole => bottole.id === id);
            if (cartBottle) {
                storedCart.push(cartBottle)
            }
        }
        setData(storedCart);
    }, [bottoles])


    return (

        <>

            <div>

                <p>Qountity: {data.length}</p>
                {/* {
                    data.map(bottole => <p key={bottole.id}>Name: {bottole.name}</p>)
                } */}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {
                    data.map(bottole => <Carts key={bottole.id} bottole={bottole} removeHandel={removeHandel}></Carts>)
                }
            </div>

            <div className="bottole-container">
                {
                    bottoles.map(bottole => <Bottole
                        key={bottole.id}
                        bottole={bottole}
                        handle={handle}></Bottole>)
                }
            </div>
        </>

    );
};

export default Bottoles;