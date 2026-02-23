import React from 'react'

const productCard = ({name, description, price, image}) => {

    const style = {
        card: {
            border: '1xp solid #ccc',
            padding: '10px',
            margin: '10px',
            borderRadius: '5px',
            maxWidth: '200px',
            textAlign: 'center'
        }
    }

    return (
        <div style={Styles.card}>
            <img src={image} alt={name} />

            <h2>{name}</h2>
            <p>Description: {description}</p>
            <p>Price: ${price}</p>
            <button>Add to Card</button>
        </div>
    )
}

export default productCard