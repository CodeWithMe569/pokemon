import React from 'react';

const PokeCard = ({ pokemonName, pokemonImage, pokemonDetails }) => {
    return (
        <>
            <div className="card" style={{ width: "18rem" }}>
                <img src={ pokemonImage } className="card-img-top" alt="..." />
                <div className="card-body">
                    <h5 className="card-title">{ pokemonName }</h5>
                    <p className="card-text">{ pokemonDetails }</p>
                    <a href="/" className="btn btn-info btn-sm">Read More</a>
                </div>
            </div>
        </>
    )
}

export default PokeCard
