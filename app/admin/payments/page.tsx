"use client";
const Sidebar = dynamic(() => import("@/components/Sidebar"));
import React, { useEffect, useState } from "react";
const Pagination = dynamic(() => import("@/components/Pagination"));
import { IoReload } from "react-icons/io5";
const AdminLayout = dynamic(() => import("@/components/AdminLayout"));
import dynamic from "next/dynamic";
import { showPaymentsData } from "@/app/api/Admin/routeData";
import { dateFormate } from "@/app/utlis/dateFormate/dateFormating";

interface PaymentInterface {
  transactionId: string;
  paymentMethod: string;
  paymentStatus: string;
  createdAt: string;
  totalAmount: number;
}
const ShowPayments = () => {
  const [paymentData, setPaymentData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  // const [isLoading, setIsLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);
  const [filterTransactionId, setFilterTransactionId] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  // const paymentData = [
  //   {
  //     orderId: "ORD123456",
  //     customerName: "John Doe",
  //     date: "2025-03-20",
  //     totalAmount: 259.99,
  //     status: "Delivered",
  //     paymentMethod: "Credit Card",
  //     paymentId: "PAY987654",
  //   },
  //   {
  //     orderId: "ORD789012",
  //     customerName: "Jane Smith",
  //     date: "2025-03-18",
  //     totalAmount: 149.5,
  //     status: "Pending",
  //     paymentMethod: "PayPal",
  //     paymentId: "PAY654321",
  //   },
  //   {
  //     orderId: "ORD345678",
  //     customerName: "Michael Johnson",
  //     date: "2025-03-15",
  //     totalAmount: 89.99,
  //     status: "Cancelled",
  //     paymentMethod: "Debit Card",
  //     paymentId: "PAY123789",
  //   },
  // ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Paid":
        return "bg-green-200 text-green-500"; // Green for Delivered
      case "Pending":
        return "bg-yellow-200 text-yellow-700"; // Yellow for Pending
      case "Failed":
        return "bg-red-200 text-red-500"; // Red for Cancelled
      default:
        return "bg-gray-200"; // Gray for other cases
    }
  };
  function handleOnChange(pageNo: number) {
    if (pageNo >= 1 && pageNo <= totalPages) {
      setCurrentPage(pageNo);
    }
  }

  async function showPaymentDetails() {
    const res = await showPaymentsData(
      filterTransactionId,
      filterDate,
      filterStatus,
      currentPage
    );
    console.log(res.data, "res payment data");
    setPaymentData(res?.data);
    setTotalPages(res?.totalPages);
  }
  useEffect(() => {
    showPaymentDetails();
  }, [filterTransactionId, filterDate, filterStatus, currentPage]);
  return (
    <AdminLayout>
      <div className="h-screen overflow-y-hidden overflow-x-hidden w-full flex adminbg">
        <Sidebar></Sidebar>
        <div className="flex-1  h-[100dvh] text-gray-700 ">
        
        <div className=" max-w-[90dvw] mx-auto h-full overflow-x-auto overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">

          <div className="px-[2rem] space-y-5 sm:px-[4rem] w-full min-w-[900px] overflow-x-auto  h-[92%] py-[2rem] text-[14px] ">
            <div className="  w-full rounded-lg justify-end flex items-center gap-3">
              <span className="w-full flex  items-start flex-col ">
                <input
                  type="search"
                  onChange={(e) => setFilterTransactionId(e.target.value)}
                  value={filterTransactionId}
                  placeholder="Search by Transaction ID or Order ID"
                  className="forcards py-2 px-5 w-full border-2 border-gray-200 rounded-full  "
                ></input>
              </span>
              <span className="flex items-start flex-col ">
                <input
                  type="date"
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                  className="forcards py-[8px] px-2 w-[160px] border-2 border-gray-200 rounded-md  "
                ></input>
              </span>
              <span className="flex items-start flex-col ">
                <select
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="forcards py-[10px] px-2 w-[160px] border-2 border-gray-200 rounded-md  "
                >
                  <option value="none">None</option>
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                  <option value="Failed">Failed</option>
                </select>
              </span>
            </div>
            <div className=" h-fit max-h-[60dvh] p-5 overflow-y-auto w-full forcards rounded-xl ">
              <ul className=" m-0 p-0 flex items-center bg-gray-50  py-3  rounded-lg  px-[1.5rem]">
                <li className="w-[19%]">Transaction ID</li>
                <li className="w-[22%]">Payment Method</li>
                <li className="w-[18%]">Status</li>
                <li className="w-[15%]">Date</li>
                <li className="w-[15%]">Total Amount</li>
                <li className="w-[11%]">Actions</li>
              </ul>

              {paymentData
                ? paymentData?.map((item: PaymentInterface, index: number) => (
                    <ul
                      className=" my-1 p-0 flex items-center py-3 px-[1.5rem] bg-white rounded-sm shadow-sm  "
                      key={index}
                    >
                      <li className="w-[19%]">#{item?.transactionId}</li>
                      <li className="w-[22%] flex h-full gap-1 items-center">
                        {item?.paymentMethod}
                      </li>
                      <li className="w-[18%]">
                        <span
                          className={`w-fit h-fit bg-gray-100 rounded-xl px-4 py-1 ${getStatusColor(
                            item?.paymentStatus
                          )}`}
                        >
                          {item?.paymentStatus}
                        </span>
                      </li>
                      <li className="w-[15%]">
                        {dateFormate(item?.createdAt)}
                      </li>

                      <li className="w-[15%]">${item?.totalAmount}</li>
                      <li className="w-[11%] flex items-center gap-3">
                        <span
                          className="text-[18px] text-[#35736E]"
                          title="view"
                        >
                          {/* <LuEye></LuEye> */}
                        </span>
                        <span
                          className="text-[16px] text-[#35736E]"
                          title="edit"
                        >
                          {/* <FiEdit></FiEdit> */}
                        </span>
                        <span
                          className="text-[16px] text-[#35736E]"
                          title="reload"
                        >
                          <IoReload></IoReload>
                        </span>
                      </li>
                    </ul>
                  ))
                : <div className="w-full text-center py-5 text-xl">
                      No Date Found
                    </div>}
            </div>
              <div className="  flex items-center justify-between  w-full">
                <Pagination
                  totalPages={totalPages}
                  currentPage={currentPage}
                  handleOnChange={handleOnChange}
                  user="admin"
                ></Pagination>
              </div>
          </div>
        </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ShowPayments;
