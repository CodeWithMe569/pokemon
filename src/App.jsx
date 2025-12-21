import React, { useState, useEffect } from 'react';
// For fetching data from axios.get in the use effect hook.
import axios from 'axios';
// Components for pagination and pokemon list.
import PokemonList from './components/PokemonList';
import Pagination from './components/Pagination';

export default function App() {
  const [pokemon, setPokemon] = useState([]);
  const [currentPageUrl, setCurrentPageUrl] = useState('https://pokeapi.co/api/v2/pokemon');
  const [nextPageUrl, setNextPageUrl] = useState();
  const [previousPageUrl, setPreviousPageUrl] = useState();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    let cancel
    axios.get(currentPageUrl, {
      cancelToken: new axios.CancelToken(c => cancel = c)
    }).then(res => {
      setLoading(false);
      setNextPageUrl(res.data.next);
      setPreviousPageUrl(res.data.previous);
      setPokemon(res.data.results.map(p => p.name));
    });

    return () => cancel();

  }, [currentPageUrl])

  function gotoNextPageUrl() {
    setCurrentPageUrl(nextPageUrl);
  };

  function gotoPreviousPageUrl() {
    setCurrentPageUrl(previousPageUrl);
  };

  if (loading) return "Loading..."

  return (
    <>
      <div className="container">
        <PokemonList pokemon={pokemon} />
      </div>
      <Pagination
        next={nextPageUrl ? gotoNextPageUrl : null}
        prev={previousPageUrl ? gotoPreviousPageUrl : null}
      />
    </>
  )
}
