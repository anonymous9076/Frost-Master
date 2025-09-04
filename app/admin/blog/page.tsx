"use client";
import React, { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Pagination from "@/components/Pagination";
import { FiEdit } from "react-icons/fi";
import { MdDelete } from "react-icons/md";
import BlogForm from "./BlogForm";
import DeleteModel from "@/components/DeleteModel";
import { toast } from "react-toastify";
import EditBlogForm from "./EditBlog";
import { deleteBlog, getAllBlogs } from "@/app/api/Blog";

interface Article {
  _id: string;
  title: string;
  imagePath?: string;
  status?: string;
  content: string;
  category: string;
}

const BlogCreation = () => {
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [showModel1, setShowModel1] = useState<boolean>(false);
  const [showModel, setShowModel] = useState<boolean>(false);
  const [showEditModel, setShowEditModel] = useState<boolean>(false);
  const [blogId, setBlogId] = useState<string>("");
  const [blogsData, setBlogsData] = useState<Article[]>([]);

  function handleOnChange(pageNo: number) {
    if (pageNo >= 1 && pageNo <= totalPages) {
      setCurrentPage(pageNo);
    }
  }

  async function showBlogData() {
    try {
      const blogs = await getAllBlogs();
      setBlogsData(blogs);
    } catch (err) {
      console.log(err);
      toast.error("Failed to fetch blogs");
    }
  }

  async function deleteBlogData() {
    try {
      await deleteBlog(blogId);
      toast.success("Blog deleted successfully");
      setShowModel(false);
      showBlogData();
    } catch (err) {
      console.log(err);
      toast.error("Failed to delete blog");
    }
  }

  useEffect(() => {
    setTotalPages(2);
    showBlogData();
  }, []);

  const handleCloseModel = () => {
    setShowModel(false);
  };
  const handleCloseModel1 = () => {
    setShowModel1(false);
    setShowEditModel(false);
    showBlogData();
  };

  return (
    <div className="h-screen w-full flex adminbg overflow-hidden">
      <Sidebar />

      {showModel && (
        <DeleteModel
          handleCloseModel={handleCloseModel}
          category={"Blog"}
          deleteData={deleteBlogData}
        />
      )}

      <div className="flex-1 flex flex-col h-[100dvh] text-gray-800">
        {/* Header */}
        <div className="w-full h-[70px] py-4  sm:px-[4rem] px-[2rem] flex items-center justify-end ">
          <span
            className="px-5 py-2 rounded-lg forbtn text-[15px] hover:!text-white font-medium hover:light transition cursor-pointer"
            onClick={() => setShowModel1((prev) => !prev)}
          >
            {!showModel1 ? "+ New Blog" : "Back"}
          </span>
        </div>

        {/* Main Content */}
        <div className=" max-w-[90dvw] mx-auto w-full  h-full  overflow-x-auto overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {showModel1 || showEditModel ? (
            showModel1 ? (
              <div className="px-[5%]  w-[90%] my-3 forcards  mx-auto rounded-lg  overflow-x-auto  h-[90%] py-[2rem] text-[14px] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden  ">
                <BlogForm handleCloseModel1={handleCloseModel1}></BlogForm>
              </div>
            ) : (
              <div className="h-full w-full flex items-center justify-center rounded-lg overflow-hidden">

              <div className="px-[5%]  w-[90%] my-3 forcards  mx-auto rounded-lg  overflow-x-auto  h-[90%] py-[2rem] text-[14px] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ">
                <EditBlogForm
                  blogId={blogId}
                  handleCloseModel1={handleCloseModel1}
                  ></EditBlogForm>
              </div>
                  </div>
            )
          ) : (
            <div className="px-[2rem] sm:px-[3rem]   w-full  min-w-[900px] overflow-x-auto   h-[92%]  text-[14px] ">
              <div>
                <div className=" h-fit max-h-[60dvh] forcards p-5  rounded-xl overflow-y-auto w-full ">
                  <ul className=" mx-0 p-0 font-bold fordarktext flex items-center bg-gray-50  py-3 rounded-lg shadow-sm  px-[1.5rem]">
                    <li className="w-[25%]">Title</li>
                    <li className="w-[30%]">Content</li>
                    <li className="w-[10%]"></li>
                    <li className="w-[15%]">Category</li>
                    <li className="w-[12%]">Status</li>
                    <li className="w-[8%]">Actions</li>
                  </ul>

                  {blogsData ? (
                    blogsData?.map((data, index) => (
                      <div key={index}>
                        <ul className=" my-2 p-0 flex items-center py-3 px-[1.5rem]  fortext rounded-lg shadow-sm  ">
                          <li className="w-[25%] line-clamp-1 pr-2 ">
                            {data.title}
                          </li>
                          <li className="w-[30%] line-clamp-1 pr-2 ">
                            {data.content}
                          </li>
                          <li className="w-[10%]"></li>

                          <li className="w-[15%] ">{data.category}</li>
                          <li className="w-[12%]">{data.status}</li>

                          <li className="w-[8%] flex items-center gap-3">
                            <span
                              className="text-[20px] fortext cursor-pointer"
                              title="Edit"
                              onClick={() => {
                                setShowEditModel(true);
                                //give id here
                                setBlogId(data?._id);
                              }}
                            >
                              <FiEdit></FiEdit>
                            </span>
                            <span
                              className="text-[20px] text-red-700 cursor-pointer"
                              title="delete"
                              onClick={() => {
                                setShowModel(true);
                                setBlogId(data?._id);
                              }}
                            >
                              <MdDelete></MdDelete>
                            </span>
                          </li>
                        </ul>
                      </div>
                    ))
                  ) : (
                    <div className="w-full text-center py-5 text-xl">
                      No Date Found
                    </div>
                  )}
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
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogCreation;
