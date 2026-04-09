import React, { useState, useEffect } from 'react';
import { fetchPokemonList, fetchMultiplePokemonDetails } from './services/pokemonApi';
import PokemonCard from './components/PokemonCard';
import './App.css';

function App() {
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadPokemon();
  }, []);

  const loadPokemon = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // 最初の151匹のポケモンを取得（第1世代）
      const listData = await fetchPokemonList(151, 0);
      const details = await fetchMultiplePokemonDetails(listData.results);
      
      setPokemonList(details);
    } catch (err) {
      setError('ポケモンの読み込みに失敗しました。もう一度お試しください。');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredPokemon = pokemonList.filter(pokemon =>
    pokemon.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    String(pokemon.id).includes(searchTerm)
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">ポケモン図鑑</h1>
        <p className="app-subtitle">第1世代 (151匹)</p>
        
        <div className="search-container">
          <input
            type="text"
            placeholder="ポケモン名またはIDで検索..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </header>

      <main className="app-main">
        {loading && (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>ポケモンを読み込んでいます...</p>
          </div>
        )}

        {error && (
          <div className="error-container">
            <p>{error}</p>
            <button onClick={loadPokemon} className="retry-button">
              再試行
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="pokemon-count">
              {filteredPokemon.length}匹のポケモンが見つかりました
            </div>
            
            <div className="pokemon-grid">
              {filteredPokemon.map((pokemon) => (
                <PokemonCard key={pokemon.id} pokemon={pokemon} />
              ))}
            </div>

            {filteredPokemon.length === 0 && (
              <div className="no-results">
                <p>検索結果が見つかりませんでした</p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
