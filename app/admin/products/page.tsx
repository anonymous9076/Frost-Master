"use client";
const Sidebar = dynamic(() => import("@/components/Sidebar"));
import React, { useEffect, useState } from "react";
import { FiEdit } from "react-icons/fi";
const Pagination = dynamic(() => import("@/components/Pagination"));
import { FaRegTrashAlt } from "react-icons/fa";
const DeleteModel = dynamic(() => import("@/components/DeleteModel"));
const AddProductForm = dynamic(() => import("@/components/AddProductForm"));
const EditProductForm = dynamic(() => import("@/components/EditProductForm"));
import product from "../../../EditModelData";
const AdminLayout = dynamic(() => import("@/components/AdminLayout"));
import {
  deleteProduct,
  showProducts,
  updateProductForm,
} from "@/app/api/Admin/routeData";
import { dateFormate } from "@/app/utlis/dateFormate/dateFormating";
import useDebouncing from "@/app/hooks/useDebouncing";
import dynamic from "next/dynamic";
import { getcategories } from "@/app/utlis/getCategoryData";
import { catNSubCatResponse } from "@/components/AddProductForm";
interface productsData {
  _id: string;
  productTitle: string;
  category: string;
  price: string;
  date: string;
}
const ProductManagement = () => {
  const [showModel, setShowModel] = useState<boolean>(false);
  const [showModel1, setShowModel1] = useState<boolean>(false);
  const [showModel2, setShowModel2] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [productId, setProductId] = useState("");
  // const [isLoading, setIsLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);
  const [searchProduct, setSearchProduct] = useState("");
  const [productCategory, setProductCategory] = useState("none");
  const [products, setProducts] = useState([]);
  const debouncedData: string | number = useDebouncing(searchProduct, 800);
  const [productsCategory, setProductsCategory] = useState<catNSubCatResponse>(
    []
  );
  // const products = [
  //   {
  //     name: "Wireless Headphones 5G.hz",
  //     category: "Electronics", // Example category
  //     price: 259.99,
  //     status: "Delivered",
  //     stock: 20, // Example stock value
  //   },
  //   {
  //     name: "Black T-shirt",
  //     category: "Clothing", // Example category
  //     price: 149.5,
  //     status: "Pending",
  //     stock: 15, // Example stock value
  //   },
  //   {
  //     name: "Mixer Grinder 200W",
  //     category: "Home Appliances", // Example category
  //     price: 89.99,
  //     status: "Cancelled",
  //     stock: 0, // Stock is 0 for cancelled
  //   },
  // ];

  // const productsCategory = [
  //   "Cookware",
  //   "Bakeware",
  //   "Cutlery",
  //   "Storage",
  //   "Kitchen Appliances",
  //   "Tableware",
  //   "Others",
  // ];

  const handleCloseModel = () => {
    setShowModel(false);
  };
  const handleCloseAddProductModel = () => {
    setShowModel1(false);
  };
  const handleCloseEditProductModel = () => {
    setShowModel2(false);
  };
  const handleUpdateForm = async (data: FormData) => {
    const res = await updateProductForm(data, productId);
    console.log(res, "update form data is here");
  };
  function handleOnChange(pageNo: number) {
    if (pageNo >= 1 && pageNo <= totalPages) {
      setCurrentPage(pageNo);
    }
  }
  async function deleteProductData() {
    const data = await deleteProduct(productId);
    console.log(data, "data");
    loadProducts();
    handleCloseModel();
  }
  async function loadProducts() {
    const catData = await getcategories();
    setProductsCategory(catData);
    const data = await showProducts(
      debouncedData as string,
      productCategory,
      currentPage
    );
    // console.log(data.data, "customer data");
    setProducts(data?.data);
    setTotalPages(data?.totalPages);
    // setIsLoading(false);
  }
  useEffect(() => {
    // setIsLoading(true);

    loadProducts();
  }, [currentPage, debouncedData, productCategory]);
  return (
    <AdminLayout>
      <div className="h-screen overflow-y-hidden overflow-x-hidden w-full flex fortext relative">
        {showModel ? (
          <DeleteModel
            handleCloseModel={handleCloseModel}
            category={"Product"}
            deleteData={deleteProductData}
          ></DeleteModel>
        ) : (
          ""
        )}
        {showModel1 ? (
          <AddProductForm
            handleCloseModel={handleCloseAddProductModel}
          ></AddProductForm>
        ) : (
          ""
        )}
        {showModel2 ? (
          <EditProductForm
            handleCloseModel={handleCloseEditProductModel}
            fields={product.productFields}
            title={"Product"}
            // data={product.productData}
            onsubmit={handleUpdateForm}
            productId={productId}
          ></EditProductForm>
        ) : (
          ""
        )}
        <Sidebar></Sidebar>
        <div className="flex-1  h-[100dvh] text-gray-700 ">
          <div className="primary w-full h-[70px] px-[2rem] sm:px-[4rem] flex items-center text-[20px] font-bold justify-end">
            <span
              className="px-3 py-1 rounded-md  adminbg fortext text-[16px] font-normal hover:shadow-lg cursor-pointer"
              onClick={() => setShowModel1((prev) => !prev)}
            >
              + New Product
            </span>
          </div>
          <div className=" max-w-[90dvw] mx-auto h-full overflow-x-auto overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            <div className="px-[2rem] sm:px-[4rem] w-full adminbg space-y-5  min-w-[900px] overflow-x-auto  h-[92%] py-[2rem] text-[14px] ">
              <div className="primary h-[5rem]  w-full rounded-lg px-[1.5rem] fortext flex items-center gap-3">
                <span className="w-full flex  items-start flex-col  ">
                  Search
                  <input
                    type="search"
                    value={searchProduct}
                    onChange={(e) => setSearchProduct(e.target.value)}
                    placeholder="Search by Product Name"
                    className="adminbg fortext py-1 px-2 w-full border-2 border-gray-50/10 rounded-md  "
                  ></input>
                </span>
                <span className="flex items-start flex-col ">
                  Category
                  <select
                    onChange={(e) => setProductCategory(e.target.value)}
                    className="adminbg py-1 px-2 w-[160px] border-2 border-gray-50/10 rounded-md  "
                  >
                    <option value="none">None</option>
                    {productsCategory?.map((item, index) => (
                      <option key={index} value={item?.name}>
                        {item?.name}
                      </option>
                    ))}
                  </select>
                </span>
              </div>
              <div className="h-fit max-h-[60dvh]  primary rounded-lg overflow-y-auto w-full">
                {/* Header */}
                <ul className="mx-0 p-0 flex items-center primary2 fortext py-3 rounded-lg shadow-sm px-[1.5rem]">
                  <li className="w-[35%]">Product Name</li>
                  <li className="w-[25%]">Category</li>
                  <li className="w-[16%]">Price</li>
                  <li className="w-[18%]">Date</li>
                  <li className="w-[11%]">Actions</li>
                </ul>

                {/* Records */}
                {products ? (
                  products.map((item: productsData, index: number) => (
                    <ul
                      key={index}
                      className="my-1 p-0 flex items-center py-3 px-[1.5rem] primary2 fortext rounded-lg shadow-sm"
                    >
                      <li className="w-[35%] line-clamp-1 pr-2">
                        {item?.productTitle}
                      </li>
                      <li className="w-[25%] line-clamp-1 pr-2">
                        {item?.category}
                      </li>
                      <li className="w-[16%] flex h-full gap-1 items-center">
                        {item?.price}
                      </li>
                      <li className="w-[18%]">{dateFormate(item.date)}</li>

                      <li className="w-[11%] flex items-center gap-3">
                        <span
                          className="text-[18px] fortext cursor-pointer"
                          title="edit"
                          onClick={() => {
                            setShowModel2(true);
                            setProductId(item?._id);
                          }}
                        >
                          <FiEdit />
                        </span>
                        <span
                          className="text-[18px] text-red-700 cursor-pointer"
                          title="Delete"
                          onClick={() => {
                            setShowModel(true);
                            setProductId(item?._id);
                          }}
                        >
                          <FaRegTrashAlt />
                        </span>
                      </li>
                    </ul>
                  ))
                ) : (
                  <div className="w-full text-center py-5 text-md fortext">
                    No Data Found
                  </div>
                )}
              </div>

             {products? <div className="  flex items-center justify-between  w-full">
                <Pagination
                  totalPages={totalPages}
                  currentPage={currentPage}
                  handleOnChange={handleOnChange}
                  user="admin"
                ></Pagination>
              </div>:""}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ProductManagement;
