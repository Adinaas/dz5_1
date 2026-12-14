import axios from "axios";

export const API_URL = "https://dummyjson.com";

export const getProducts = async ({ q, category } = {}) => {
  let endpoint = `${API_URL}/products`;

  if (q) {
    endpoint = `${API_URL}/products/search?q=${encodeURIComponent(q)}`;
  } else if (category) {
    endpoint = `${API_URL}/products/category/${encodeURIComponent(category)}`;
  }

  const response = await axios.get(endpoint);
  return response.data.products;
};

export const getCategories = async () => {
  const response = await axios.get(`${API_URL}/products/categories`);
  return response.data; 
};

export const getProductById = async (id) => {
  const response = await axios.get(`${API_URL}/products/${id}`);
  return response.data;
};