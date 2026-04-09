import '../types/pokemon.js';

const BASE_URL = 'https://pokeapi.co/api/v2';

/**
 * ポケモンのリストを取得
 * @param {number} limit - 取得するポケモンの数
 * @param {number} offset - オフセット
 * @returns {Promise<PokemonListResponse>} ポケモンのリスト
 * 
 * レスポンス構造（PokeAPI仕様）:
 * {
 *   count: number,
 *   next: string | null,
 *   previous: string | null,
 *   results: [
 *     { name: string, url: string },
 *     ...
 *   ]
 * }
 */
export const fetchPokemonList = async (limit = 151, offset = 0) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('ポケモンリストの取得に失敗しました:', error);
    throw error;
  }
};

/**
 * ポケモンの詳細情報を取得
 * @param {string|number} pokemonId - ポケモンIDまたは名前
 * @returns {Promise} ポケモンの詳細情報
 */
export const fetchPokemonDetails = async (pokemonId) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon/${pokemonId}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('ポケモン詳細の取得に失敗しました:', error);
    throw error;
  }
};

/**
 * 複数のポケモンの詳細情報を一括取得
 * @param {PokemonListItem[]} pokemonList - ポケモンのリスト（{ name: string, url: string } の配列）
 * @returns {Promise<PokemonDetails[]>} ポケモンの詳細情報の配列
 * 
 * 引数の構造（PokeAPIの /pokemon エンドポイントの results プロパティ）:
 * [
 *   { name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" },
 *   { name: "ivysaur", url: "https://pokeapi.co/api/v2/pokemon/2/" },
 *   ...
 * ]
 */
export const fetchMultiplePokemonDetails = async (pokemonList) => {
  try {
    const promises = pokemonList.map(pokemon => 
      fetchPokemonDetails(pokemon.name)
    );
    const results = await Promise.all(promises);
    return results;
  } catch (error) {
    console.error('複数ポケモン詳細の取得に失敗しました:', error);
    throw error;
  }
};
