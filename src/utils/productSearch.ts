import { Product } from '../types';

/**
 * Common abbreviations and operator aliases used by Indonesian cell counter cashiers
 */
export const OPERATOR_ALIASES: Record<string, string[]> = {
  // Smartfren
  sf: ['smartfren', 'smart'],
  smart: ['smartfren', 'sf'],
  smartfren: ['sf', 'smart'],

  // Telkomsel
  tsel: ['telkomsel', 'simpati', 'as', 'byu', 'by.u', 'loop'],
  telkomsel: ['tsel', 'simpati', 'as', 'loop'],
  simpati: ['telkomsel', 'tsel'],
  as: ['telkomsel', 'tsel'],
  byu: ['by.u', 'byu', 'telkomsel'],
  'by.u': ['byu', 'telkomsel'],

  // Indosat
  isat: ['indosat', 'im3', 'ooredoo'],
  im3: ['indosat', 'isat', 'ooredoo'],
  indosat: ['isat', 'im3'],

  // XL & Axis
  xl: ['xl', 'axiata', 'axis'],
  axis: ['axis', 'aigo', 'xl'],
  aigo: ['axis'],

  // Tri
  tri: ['tri', 'three', '3', 'happy'],
  three: ['tri', '3', 'happy'],
  '3': ['tri', 'three'],

  // PLN
  pln: ['listrik', 'token', 'stroom'],
  listrik: ['pln', 'token', 'stroom'],
  token: ['pln', 'listrik'],

  // Paket / Kuota
  unli: ['unlimited'],
  unlimited: ['unli'],
  voucher: ['vchr', 'vc', 'v'],
  vc: ['voucher', 'vchr'],
  vchr: ['voucher'],

  // E-Wallet
  dana: ['dana', 'ewallet'],
  gopay: ['gopay', 'gojek', 'ewallet'],
  ovo: ['ovo', 'ewallet'],
  shopee: ['shopeepay', 'spay', 'shopee'],
  spay: ['shopeepay', 'shopee'],
  shopeepay: ['shopee', 'spay'],
};

/**
 * Checks whether a single query token matches a product
 */
function matchesToken(product: Product, token: string): boolean {
  if (!token) return true;

  const name = (product.name || '').toLowerCase();
  const provider = (product.provider || '').toLowerCase();
  const code = (product.code || '').toLowerCase();
  const desc = (product.description || '').toLowerCase();

  const combined = `${name} ${provider} ${code} ${desc}`;
  const combinedCompact = combined.replace(/[^a-z0-9]/g, '');
  const tokenCompact = token.replace(/[^a-z0-9]/g, '');

  // 1. Direct substring match
  if (combined.includes(token)) return true;

  // 2. Compact match (e.g. "7gb" matches "7 gb", "vtsel" matches "v-tsel")
  if (tokenCompact && combinedCompact.includes(tokenCompact)) return true;

  // 3. Known operator & keyword aliases (e.g. token "sf" or "sf.." -> matches "smartfren")
  const aliases = OPERATOR_ALIASES[token] || (tokenCompact ? OPERATOR_ALIASES[tokenCompact] : undefined);
  if (aliases) {
    for (const alias of aliases) {
      if (combined.includes(alias)) return true;
      if (combinedCompact.includes(alias.replace(/[^a-z0-9]/g, ''))) return true;
    }
  }

  // 4. Inverse alias lookup: if product name/provider contains a key whose aliases contain this token or tokenCompact
  for (const [key, aliasList] of Object.entries(OPERATOR_ALIASES)) {
    if (combined.includes(key)) {
      if (aliasList.includes(token) || (tokenCompact && aliasList.includes(tokenCompact))) return true;
    }
  }

  // 5. Acronym initials matching (e.g. "SF" or "sf" matches words starting with S and F like "Smart Fren" or "Smartfren")
  const searchToken = tokenCompact || token;
  if (searchToken.length >= 2 && searchToken.length <= 4) {
    if (provider.startsWith(searchToken[0]) && provider.includes(searchToken[1])) return true;
    if (name.startsWith(searchToken[0]) && name.includes(searchToken[1])) return true;
  }

  return false;
}

/**
 * Smart product search matching all words in the search query.
 * Supports abbreviations like "sf", "tsel", "isat", "unli", multi-word, and compact codes.
 */
export function matchesProductSearch(product: Product, searchQuery: string): boolean {
  const query = searchQuery.trim().toLowerCase();
  if (!query) return true;

  // Split multi-word queries: every token must match
  const tokens = query.split(/\s+/).filter(Boolean);
  return tokens.every((token) => matchesToken(product, token));
}
