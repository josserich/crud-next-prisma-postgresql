"use client";

import React, { useEffect, useRef, useState } from "react";
import { AuthModalLogout } from "@/src/features/auth";
import {
  ProductBtnPagination,
  ProductModalCreate,
  ProductInputSearch,
  ProductTable,
} from "@/src/features/product";
import { useSocket } from "@/src/contextts/context-socket";

const PageAdmin = () => {
  const { send, subscribe } = useSocket();
  const [count, setCount] = useState<number>(0);
  useEffect(() => {
    const unsubscribe = subscribe((data) => {
      if (data.type === "increment") {
        setCount((prev) => prev + 1);
      }
      if (data.type === "decrement") {
        setCount((prev) => prev - 1);
      }
    });
    return unsubscribe;
  }, [subscribe]);
  const increment = () => {
    send({ type: "increment" });
  };
  const decrement = () => {
    send({ type: "decrement" });
  };
  return (
    <div className="flex w-full h-screen bg-slate-200">
      <div className="m-auto h-[600px] w-[600px] bg-white shadow-md rounded-md flex flex-col">
        <div className="w-full bg-blue-500 p-3">
          <div className="text-2xl text-white text-center">CRUD + AUTH</div>
        </div>
        <div className="overflow-y-auto flex-1">
          <div className="flex gap-2">
            <button onClick={decrement}>-</button>
            <div>{count}</div>
            <button onClick={increment}>+</button>
          </div>
          {/* auth */}
          <AuthModalLogout />
          {/* create product */}
          <div className="p-3">
            <ProductModalCreate />
          </div>
          <div className="p-3">
            <ProductInputSearch />
          </div>
          {/* table product */}
          <div className="p-3 overflow-x-auto mb-3">
            <ProductTable />
          </div>
          {/* pagination */}
          <div className="p-3">
            <ProductBtnPagination />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageAdmin;
