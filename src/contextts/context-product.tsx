`"use client"`;
import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Product, ProductSearch } from "@/src/interfaces/product";
import productAPI from "@/src/services/product";
import { useSocket } from "@/src/contextts/context-socket";

type ProductContextType = {
  product: Product[];
  loading: boolean;
  getProduct: (params: ProductSearch) => Promise<void>;
  getProduct1: () => Promise<void>;
  req: ProductSearch;
  setReq: Dispatch<SetStateAction<ProductSearch>>;
  pagination: Pagination;
  productRealTime: () => void;
};

type Pagination = {
  total: number;
  totalPages: number;
  noStart: number;
  noEnd: number;
};

export const ProductContext = createContext<ProductContextType | null>(null);

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const { send, subscribe } = useSocket();
  const [req, setReq] = useState<ProductSearch>({
    search: "",
    page: 1,
    limit: 10,
  });
  const [product, setProduct] = useState<Product[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    total: 0,
    totalPages: 0,
    noStart: 0,
    noEnd: 0,
  });
  const [loading, setLoading] = useState<boolean>(false);
  const getProduct = async (params: ProductSearch) => {
    setLoading(true);
    try {
      const res = await productAPI.getProduct(params);
      const { products, paginations } = res.data;
      setPagination(paginations);
      setProduct(products);
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };
  const getProduct1 = async () => {
    const newReq = { search: "", page: 1, limit: 10 };
    setReq(newReq);
    await getProduct(newReq);
  };
  // realtime
  const productRealTime = () => {
    send({ type: "getProduct" });
  };
  useEffect(() => {
    const unsubscribe = subscribe((data) => {
      if (data.type === "getProduct") {
        getProduct1();
      }
      return unsubscribe;
    });
  }, [subscribe]);
  const values = {
    product,
    loading,
    getProduct,
    req,
    pagination,
    setReq,
    getProduct1,
    productRealTime,
  };
  return <ProductContext value={values}>{children}</ProductContext>;
};

export const useProduct = () => {
  const ctx = useContext(ProductContext);
  if (!ctx)
    throw new Error("UseProduct must be used inside ProductContextProvider");
  return ctx;
};
