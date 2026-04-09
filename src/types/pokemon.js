/**
 * PokeAPIのレスポンス型定義（JSDoc形式）
 * 実際のAPIレスポンスの構造をここで定義
 */

/**
 * ポケモンリストAPIのレスポンス型
 * @typedef {Object} PokemonListResponse
 * @property {number} count - 全ポケモン数
 * @property {string|null} next - 次のページのURL
 * @property {string|null} previous - 前のページのURL
 * @property {PokemonListItem[]} results - ポケモンのリスト
 */

/**
 * ポケモンリストの各項目
 * @typedef {Object} PokemonListItem
 * @property {string} name - ポケモン名（例: "bulbasaur"）
 * @property {string} url - 詳細情報のURL（例: "https://pokeapi.co/api/v2/pokemon/1/"）
 */

/**
 * ポケモンの詳細情報
 * @typedef {Object} PokemonDetails
 * @property {number} id - ポケモンID
 * @property {string} name - ポケモン名
 * @property {number} height - 高さ（デシメートル単位）
 * @property {number} weight - 重さ（ヘクトグラム単位）
 * @property {PokemonType[]} types - タイプ情報
 * @property {PokemonSprites} sprites - 画像情報
 */

/**
 * ポケモンのタイプ情報
 * @typedef {Object} PokemonType
 * @property {number} slot - スロット番号
 * @property {Object} type - タイプ詳細
 * @property {string} type.name - タイプ名（例: "grass", "fire"）
 */

/**
 * ポケモンの画像情報
 * @typedef {Object} PokemonSprites
 * @property {string} front_default - 正面のデフォルト画像
 * @property {Object} other - その他の画像
 * @property {Object} other['official-artwork'] - 公式アートワーク
 * @property {string} other['official-artwork'].front_default - 公式アートワーク画像
 */
