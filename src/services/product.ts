import {
  ProductCreate,
  ProductSearch,
  ProductUpdate,
} from "@/src/interfaces/product";
import apiInstance from "./api";

const getProduct = async (req: ProductSearch) => {
  const { search, limit, page } = req;
  const products = await apiInstance.get(
    `/product?search=${search}&limit=${limit}&page=${page}`,
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
  return products;
};
const getProductId = async (id: number) => {
  const productId = await apiInstance.get(`/product/${id}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return productId;
};
const deleteProductId = async (id: number) => {
  const deleted = await apiInstance.delete(`/product/${id}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return deleted;
};
const createProduct = async (req: ProductCreate) => {
  const { name, price, img, desc } = req;
  const formData = new FormData();
  formData.append("name", String(name));
  formData.append("price", String(price));
  if (img instanceof File) {
    formData.append("img", img);
  }
  formData.append("desc", String(desc));
  const created = await apiInstance.post("/product", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return created;
};
const updateProductId = async (req: ProductUpdate) => {
  const { id, name, price, img, removeImg, desc } = req;
  const formData = new FormData();
  formData.append("name", String(name));
  formData.append("price", String(price));
  if (img instanceof File) {
    formData.append("img", img);
  }
  formData.append("desc", String(desc));
  formData.append("removeImg", String(removeImg));
  const updated = await apiInstance.put(`/product/${id}`, formData, {
    headers: {
      // Authorization:`Bearer`
      "Content-Type": "multipart/form-data",
    },
  });
  return updated;
};
const productAPI = {
  createProduct,
  getProduct,
  getProductId,
  updateProductId,
  deleteProductId,
};

export default productAPI;
