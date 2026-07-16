import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../components/axiosInstance";

const Exams = () => {
  const [loading, setLoading] = useState(false);
  const [allCourses, setAllCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [nonEnrolledCourses, setNonEnrolledCourses] = useState([]);
  const navigate = useNavigate();
  const userId = localStorage.getItem("userid");

  const fetchAllCourses = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/courses/getAll");
      const examCourses = response.data.filter(
        (course) => course.CourseCategory?.courseCategories === "exam"
      );
      setAllCourses(examCourses);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching courses:", error);
      setLoading(false);
    }
  };

  const fetchEnrolledCourses = async () => {
    try {
      const response = await axiosInstance.get(
        `/transaction/getTransactionByUserId?idUsers=${userId}`
      );
      const enrolledData = response.data;
      setEnrolledCourses(enrolledData);

      // Filter out enrolled courses
      const enrolledCourseIds = enrolledData
        .filter((transaction) => transaction.Course)
        .map((transaction) => transaction.Course.idCourses);

      const nonEnrolled = allCourses.filter(
        (course) => !enrolledCourseIds.includes(course.idCourses)
      );

      setNonEnrolledCourses(nonEnrolled);
    } catch (error) {
      console.error("Error fetching enrolled courses:", error);
    }
  };

  const handleCardClick = (course) => {
    navigate(`/course-details/${course.course_name}`);
    console.log("course data", course);
  };

  useEffect(() => {
    fetchAllCourses();
  }, []);

  useEffect(() => {
    if (allCourses.length > 0 && userId) {
      fetchEnrolledCourses();
    }
  }, [allCourses, userId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-20 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mb-4"></div>
          <div className="text-xl font-semibold text-gray-600">
            Loading courses...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Available Courses
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our courses and start your learning journey today
          </p>
        </div>

        {nonEnrolledCourses.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🎓</div>
            <div className="text-gray-500 text-xl mb-2">
              No courses available
            </div>
            <div className="text-gray-400">
              You have enrolled in all available courses or no courses are
              currently available.
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {nonEnrolledCourses.map((course) => (
              <div
                key={course.idCourses}
                onClick={() => handleCardClick(course)}
                className="group cursor-pointer transform hover:scale-105 transition-all duration-300"
              >
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-gray-200 overflow-hidden transition-all duration-300 h-full flex flex-col">
                  {/* Course Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={
                        course.Image?.image_url || "/api/placeholder/400/200"
                      }
                      alt={course.course_name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        {course.CoursesPriority?.priority || "New"}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  {/* Course Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
                        {course.course_name}
                      </h3>

                      <div className="flex items-center text-gray-600 mb-3">
                        <svg
                          className="w-4 h-4 mr-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                        <span className="text-sm">
                          {course.Teacher?.name || "Unknown Instructor"}
                        </span>
                      </div>

                      <p
                        className="text-gray-600 text-sm mb-4 line-clamp-2"
                        dangerouslySetInnerHTML={{ __html: course.course_desc }}
                      />
                    </div>

                    {/* Course Details */}
                    <div className="space-y-3 pt-4 border-t border-gray-200">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center text-gray-600">
                          <svg
                            className="w-4 h-4 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          <span>
                            {course.duration > 0
                              ? `${course.duration} mins`
                              : "Self-paced"}
                          </span>
                        </div>

                        <div className="flex items-center text-gray-600">
                          <svg
                            className="w-4 h-4 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                            />
                          </svg>
                          <span className="font-semibold text-green-600">
                            ${course.price}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center text-gray-600">
                          <svg
                            className="w-4 h-4 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                            />
                          </svg>
                          <span>{course.Subject?.name || "General"}</span>
                        </div>

                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            course.CourseCategory?.courseCategories === "exam"
                              ? "bg-purple-100 text-purple-800"
                              : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {course.CourseCategory?.courseCategories || "Course"}
                        </span>
                      </div>
                    </div>

                    {/* Enroll Button */}
                    <button className="w-full mt-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl">
                      <span>Enroll Now</span>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Exams;
