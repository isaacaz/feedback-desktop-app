const base_url = import.meta.env.BASE_URL;
export const BASE_URL = base_url === "/" ? "" : base_url;

export default {
  BASE_URL
}