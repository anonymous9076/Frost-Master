"use client";
const Sidebar = dynamic(() => import("@/components/Sidebar"));
import React, { useEffect, useState } from "react";
import { BsPerson } from "react-icons/bs";
const Pagination = dynamic(() => import("@/components/Pagination"));
import { FaRegTrashAlt } from "react-icons/fa";
const DeleteModel = dynamic(() => import("@/components/DeleteModel"));
const AdminLayout = dynamic(() => import("@/components/AdminLayout"));
import { deleteCustomer, showCustomers } from "@/app/api/Admin/routeData";
import { dateFormate } from "@/app/utlis/dateFormate/dateFormating";
import useDebouncing from "@/app/hooks/useDebouncing";
import dynamic from "next/dynamic";

interface CustomerData {
  userName: string;
  email: string;
  createdAt: string;
  _id: string;
}
const ShowUsers = () => {
  const [deleteModel, setDeleteModel] = useState<boolean>(false);
  // const [isLoading, setIsLoading] = useState(false);
  const [customers, setCustomers] = useState([]);
  // const { user } = useContext(UserAuthContext);
  const [searchName, setSeachName] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [customerId, setCustomerId] = useState("");
  const debouncedData = useDebouncing(searchName, 800);

  // const users = [
  //   {
  //     userId: "USR123456",
  //     name: "John Doe",
  //     email: "john.doe@example.com",
  //     registrationDate: "2025-03-20",
  //     status: "Active",
  //   },
  //   {
  //     userId: "USR789012",
  //     name: "Jane Smith",
  //     email: "jane.smith@example.com",
  //     registrationDate: "2025-03-18",
  //     status: "Pending",
  //   },
  //   {
  //     userId: "USR345678",
  //     name: "Michael Johnson",
  //     email: "michael.johnson@example.com",
  //     registrationDate: "2025-03-15",
  //     status: "Inactive",
  //   },
  // ];

  // const getStatusColor = (status: string) => {
  //   switch (status) {
  //     case "Delivered":
  //       return "bg-green-200 text-green-500"; // Green for Delivered
  //     case "Pending":
  //       return "bg-yellow-200 text-yellow-700"; // Yellow for Pending
  //     case "Approved":
  //       return "bg-blue-200 text-blue-500"; // Blue for Approved
  //     case "Cancelled":
  //       return "bg-red-200 text-red-500"; // Red for Cancelled
  //     default:
  //       return "bg-gray-200"; // Gray for other cases
  //   }
  // };

  const handleCloseModel = () => {
    setDeleteModel(false);
    setCustomerId("");
  };

  function handleOnChange(pageNo: number) {
    if (pageNo >= 1 && pageNo <= totalPages) {
      setCurrentPage(pageNo);
    }
  }
  async function loadCustomer() {
    // setIsLoading(true);
    const data = await showCustomers(debouncedData as string, currentPage);
    console.log(data.data, "customer data");
    setCustomers(data.data);
    setTotalPages(data.totalPages);
    // setIsLoading(false);
  }
  useEffect(() => {
    loadCustomer();
  }, [debouncedData, currentPage]);
  async function deleteCustomerData() {
    const data = await deleteCustomer(customerId);
    console.log(data, "data");
    loadCustomer();
    setDeleteModel(false);
  }

  return (
    <AdminLayout>
      <div className="h-screen  overflow-y-hidden overflow-x-hidden w-full flex adminbg">
        {deleteModel ? (
          <DeleteModel
            handleCloseModel={handleCloseModel}
            deleteData={deleteCustomerData}
            category={"UsersetCustomerId"}
          ></DeleteModel>
        ) : (
          ""
        )}
        <Sidebar></Sidebar>
        <div className="flex-1 h-[100dvh] adminbg ">
          <div className="primary  w-full h-[70px] px-[2rem] sm:px-[4rem] flex items-center text-[20px] font-bold justify-between"></div>
          <div className=" max-w-[90dvw] mx-auto h-full overflow-x-auto overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            <div className="px-[2rem] sm:px-[4rem] w-full fortext min-w-[900px] overflow-x-auto  h-[92%] space-y-5 py-[2rem] text-[14px] ">
              <div className="primary h-[5rem] w-full rounded-lg px-[1.5rem] flex items-center gap-3">
                <span className="w-full flex   items-start flex-col ">
                  Search
                  <input
                    type="search"
                    value={searchName}
                    onChange={(e) => setSeachName(e.target.value)}
                    placeholder="Search Customer By Name"
                    className="adminbg outline-none py-1 px-2 w-full border-2 border-gray-50/10 rounded-md  "
                  ></input>
                </span>
              </div>
              <div className="h-fit max-h-[60dvh] primary rounded-lg overflow-y-auto w-full pt-2 ">
                {/* Header */}
                <ul className="m-0 p-0 flex items-center primary fortext py-3 rounded-lg shadow-sm px-[1.5rem]">
                  <li className="w-[17%]">User ID</li>
                  <li className="w-[22%]">Name</li>
                  <li className="w-[30%]">Email Address</li>
                  <li className="w-[20%]">Registration Date</li>
                  <li className="w-[11%]">Actions</li>
                </ul>

                {/* Records */}
                {customers && customers.length > 0 ? (
                  customers.map((item: CustomerData, index: number) => (
                    <ul
                      className="my-1 p-0 flex items-center py-3 px-[1.5rem] primary fortext rounded-lg shadow-sm"
                      key={index}
                    >
                      <li className="w-[17%]">{index + 1}</li>
                      <li className="w-[22%] flex h-full gap-1 items-center overflow-hidden text-ellipsis">
                        <BsPerson /> {item?.userName}
                      </li>
                      <li className="w-[30%] overflow-hidden text-ellipsis">
                        {item?.email}
                      </li>
                      <li className="w-[20%]">
                        {dateFormate(item?.createdAt)}
                      </li>
                      <li className="w-[11%] flex items-center gap-3 cursor-pointer">
                        <span
                          className="text-[16px] text-red-400"
                          title="Delete"
                          onClick={() => {
                            setDeleteModel(true);
                            setCustomerId(item?._id);
                          }}
                        >
                          <FaRegTrashAlt />
                        </span>
                      </li>
                    </ul>
                  ))
                ) : (
                  <div className="w-full text-center py-5 text-md ">
                    No Data Found
                  </div>
                )}
              </div>

            {  customers && customers.length > 0 ?<div className="  flex items-center justify-between  w-full">
                <Pagination
                  totalPages={totalPages}
                  currentPage={currentPage}
                  handleOnChange={handleOnChange}
                  user="admin"
                ></Pagination>
              </div>:''}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ShowUsers;
