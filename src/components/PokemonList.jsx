import React from 'react';
import PokeCard from './PokeCard';

export default function PokemonList({ pokemon }) {
  return (
    <>
      {pokemon.map(element => (
        <>
          <div className="container col-md-4" key={element.name}>
            <PokeCard pokemonName={element.name} pokemonImage={element.image}/>
          </div>
        </>
      ))}
    </>
  );
}
