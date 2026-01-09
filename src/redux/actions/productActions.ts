import axios from "axios";

import {
  FETCH_PRODUCTS_FAILURE,
  FETCH_PRODUCTS_REQUEST,
  FETCH_PRODUCTS_SUCCESS,
} from "../types";
import { BASE_URL } from "../../constant/endpoint";

/* Action Creators */
export const fetchProductsRequest = () => ({
  type: FETCH_PRODUCTS_REQUEST,
});

export const fetchProductsSuccess = (products: any[]) => ({
  type: FETCH_PRODUCTS_SUCCESS,
  payload: products,
});

export const fetchProductsFailure = (error: string) => ({
  type: FETCH_PRODUCTS_FAILURE,
  payload: error,
});

export const fetchProducts = () => {
  return async (dispatch: any) => {
    dispatch(fetchProductsRequest());

    try {
      const response = await axios.get(`${BASE_URL}/products`);
      dispatch(fetchProductsSuccess(response.data.products));
    } catch (error: any) {
      dispatch(
        fetchProductsFailure(error.message || "Failed to fetch products")
      );
    }
  };
};
