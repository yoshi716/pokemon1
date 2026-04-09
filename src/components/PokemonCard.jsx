import React from 'react';
import './PokemonCard.css';

const PokemonCard = ({ pokemon }) => {
  if (!pokemon) return null;

  const getTypeColor = (type) => {
    const colors = {
      normal: '#A8A878',
      fire: '#F08030',
      water: '#6890F0',
      electric: '#F8D030',
      grass: '#78C850',
      ice: '#98D8D8',
      fighting: '#C03028',
      poison: '#A040A0',
      ground: '#E0C068',
      flying: '#A890F0',
      psychic: '#F85888',
      bug: '#A8B820',
      rock: '#B8A038',
      ghost: '#705898',
      dragon: '#7038F8',
      dark: '#705848',
      steel: '#B8B8D0',
      fairy: '#EE99AC',
    };
    return colors[type] || '#68A090';
  };

  return (
    <div className="pokemon-card">
      <div className="pokemon-card-header">
        <h3 className="pokemon-name">{pokemon.name}</h3>
        <span className="pokemon-id">#{String(pokemon.id).padStart(3, '0')}</span>
      </div>
      
      <div className="pokemon-image-container">
        <img
          src={pokemon.sprites?.other?.['official-artwork']?.front_default || 
               pokemon.sprites?.front_default || 
               'https://via.placeholder.com/200'}
          alt={pokemon.name}
          className="pokemon-image"
        />
      </div>

      <div className="pokemon-types">
        {pokemon.types?.map((typeInfo, index) => (
          <span
            key={index}
            className="pokemon-type"
            style={{ backgroundColor: getTypeColor(typeInfo.type.name) }}
          >
            {typeInfo.type.name}
          </span>
        ))}
      </div>

      <div className="pokemon-stats">
        <div className="stat-item">
          <span className="stat-label">高さ</span>
          <span className="stat-value">{(pokemon.height / 10).toFixed(1)}m</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">重さ</span>
          <span className="stat-value">{(pokemon.weight / 10).toFixed(1)}kg</span>
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;
