import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axiosInstance from "../components/axiosInstance";
import { useTheme } from "../components/ThemeContext";
import RatingStars from "../components/RatingStars";
import LoadingCard from "../components/LoadingCard";
import { Helmet } from "react-helmet";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const Course = () => {
  const navigate = useNavigate();
  const [Subject, setSubject] = useState([]);
  const [course, setCourse] = useState([]);
  const [feedback, setFeedBack] = useState([]);
  const [Search, setSearch] = useState("");
  const [isSearch, setIsSearch] = useState(false);
  const [FilterData, setFilterData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [subjectName, setSubjectName] = useState("");
  const [currentPage, setCurrentPage] = useState({});
  const [imageError, setImageError] = useState({});
  const { theme } = useTheme();

  // Function to get Google Drive direct image URL
  const getGoogleDriveImageUrl = (url) => {
    if (!url) return null;

    if (
      url.includes("drive.google.com") ||
      url.includes("googleusercontent.com")
    ) {
      let fileId = null;

      // Format: https://drive.google.com/thumbnail?id=FILE_ID
      let match = url.match(/[?&]id=([^&]+)/);
      if (match && match[1]) {
        fileId = match[1];
        return `https://drive.google.com/uc?export=view&id=${fileId}`;
      }

      // Format: https://lh3.googleusercontent.com/d/FILE_ID=s220?authuser=0
      match = url.match(/\/d\/([^/?]+)/);
      if (match && match[1]) {
        fileId = match[1].split("?")[0];
        return `https://drive.google.com/uc?export=view&id=${fileId}`;
      }

      // Format: https://drive.google.com/file/d/FILE_ID/view
      match = url.match(/\/file\/d\/([^/]+)/);
      if (match && match[1]) {
        fileId = match[1];
        return `https://drive.google.com/uc?export=view&id=${fileId}`;
      }

      return null;
    }

    return url;
  };

  // Handle image error
  const handleImageError = (courseId) => {
    setImageError((prev) => ({ ...prev, [courseId]: true }));
  };

  // Get image source with fallback
  const getImageSrc = (course) => {
    if (imageError[course.idCourse]) {
      return "https://via.placeholder.com/400x300/f5f5f5/666666?text=Course+Image";
    }

    const imageUrl = course.Image?.imageUrl;
    if (!imageUrl) {
      return "https://via.placeholder.com/400x300/f5f5f5/666666?text=Course+Image";
    }

    const directUrl = getGoogleDriveImageUrl(imageUrl);
    return (
      directUrl ||
      "https://via.placeholder.com/400x300/f5f5f5/666666?text=Course+Image"
    );
  };

  useEffect(() => {
    const fetchSubject = async () => {
      try {
        const response = await axiosInstance.get("/subjects/getAll");
        setSubject(response.data);
        const initialPages = {};
        response.data.forEach((subject) => {
          initialPages[subject.name] = 0;
        });
        setCurrentPage(initialPages);
      } catch (error) {
        console.error("Error fetching subjects:", error);
      }
    };

    const fetchCourse = async () => {
      setLoading(true);
      try {
        const response = await axiosInstance.get("/courses/getAll");
        // Fixed: Using correct field name 'courseCategory' instead of 'courseCategories'
        const withoutExamCourses = response.data.filter(
          (course) =>
            course.CourseCategory?.courseCategory === "paid" ||
            course.CourseCategory?.courseCategory === "free",
        );
        // If no courses found with those categories, show all courses
        setCourse(
          withoutExamCourses.length > 0 ? withoutExamCourses : response.data,
        );
        setLoading(false);
      } catch (error) {
        console.error("Error fetching courses:", error);
        setLoading(false);
      }
    };

    const fetchReview = async () => {
      try {
        const response = await axiosInstance.get("/feedbacks/getAll");
        setFeedBack(response.data);
      } catch (error) {
        console.error("Error fetching feedback:", error);
      }
    };

    fetchSubject();
    fetchCourse();
    fetchReview();
  }, []);

  const handlenextPage = (name) => {
    navigate(`/course-details/${name}`);
  };

  function countRatings(ratingsArray) {
    const counts = {};
    for (let i = 1; i <= 5; i++) {
      counts[i] = 0;
    }
    ratingsArray.forEach((item) => {
      const rating = parseInt(item.rating, 10);
      if (counts[rating] !== undefined) {
        counts[rating]++;
      }
    });
    return counts;
  }

  function calculateAverageRating(ratings) {
    let totalRating = 0;
    let totalRatingsCount = 0;
    for (const [star, count] of Object.entries(ratings)) {
      totalRating += star * count;
      totalRatingsCount += count;
    }
    const averageRating =
      totalRatingsCount === 0 ? 0 : totalRating / totalRatingsCount;
    return {
      average: averageRating.toFixed(1),
      count: totalRatingsCount,
    };
  }

  const filter = (item) => {
    const result = feedback.filter((data) => data.idCourses === item.idCourses);
    const ratingCounts = countRatings(result);
    return calculateAverageRating(ratingCounts);
  };

  const handleChangeSubject = () => {
    setLoading(true);
    let filter = [];

    if (Search && subjectName) {
      filter = course.filter(
        (data) =>
          data.courseName.toLowerCase().includes(Search.toLowerCase()) &&
          data.Subject?.name === subjectName,
      );
    } else if (Search) {
      filter = course.filter((data) =>
        data.courseName.toLowerCase().includes(Search.toLowerCase()),
      );
    } else if (subjectName) {
      filter = course.filter((data) => data.Subject?.name === subjectName);
    }

    if (filter.length > 0) {
      setFilterData(filter);
      setIsSearch(true);
    } else if ((Search || subjectName) && filter.length === 0) {
      setFilterData([]);
      setIsSearch(true);
    } else {
      setFilterData([]);
      setIsSearch(false);
    }

    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const handleResetFilters = () => {
    setSearch("");
    setSubjectName("");
    setIsSearch(false);
    setFilterData([]);
  };

  // Pagination functions for each subject
  const nextPage = (subjectName, totalPages) => {
    setCurrentPage((prev) => ({
      ...prev,
      [subjectName]: Math.min(prev[subjectName] + 1, totalPages - 1),
    }));
  };

  const prevPage = (subjectName) => {
    setCurrentPage((prev) => ({
      ...prev,
      [subjectName]: Math.max(prev[subjectName] - 1, 0),
    }));
  };

  // Get courses for current page
  const getPaginatedCourses = (courses, subjectName) => {
    const page = currentPage[subjectName] || 0;
    const coursesPerPage = 4;
    const startIndex = page * coursesPerPage;
    return courses.slice(startIndex, startIndex + coursesPerPage);
  };

  // Calculate total pages for a subject
  const getTotalPages = (courses) => {
    const coursesPerPage = 4;
    return Math.ceil(courses.length / coursesPerPage);
  };

  const CourseCard = ({ course }) => {
    const { average, count } = filter(course);

    return (
      <div
        className={`flex flex-col rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border hover:scale-105 cursor-pointer h-[420px] ${
          theme === "light"
            ? "bg-white border-gray-200"
            : "bg-gray-800 border-gray-700"
        }`}
        onClick={() => handlenextPage(course.courseName)}
      >
        {/* Full Image Section */}
        <div className="h-56 w-full overflow-hidden bg-gray-100">
          <img
            src={getImageSrc(course)}
            alt={course.courseName}
            className="h-56 w-full object-cover hover:scale-110 transition-transform duration-500"
            onError={() => handleImageError(course.idCourse)}
            loading="lazy"
          />
        </div>

        {/* Content Section */}
        <div className="flex flex-col flex-grow p-5">
          <h3
            className={`font-bold text-xl mb-3 line-clamp-2 leading-tight ${
              theme === "light" ? "text-gray-800" : "text-white"
            }`}
          >
            {course.courseName}
          </h3>

          {/* Rating Section */}
          {count > 0 ? (
            <div className="flex items-center gap-3 mb-4">
              <div
                className={`flex items-center gap-2 px-3 py-1 rounded-full ${
                  theme === "light" ? "bg-orange-50" : "bg-orange-900/20"
                }`}
              >
                <span
                  className={`font-bold text-lg ${
                    theme === "light" ? "text-orange-600" : "text-orange-400"
                  }`}
                >
                  {average}
                </span>
                <RatingStars rating={average} />
                <span
                  className={`text-sm ${
                    theme === "light" ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  ({count})
                </span>
              </div>
            </div>
          ) : (
            <div className="mb-4">
              <span
                className={`text-sm px-3 py-1 rounded-full ${
                  theme === "light"
                    ? "text-gray-500 bg-gray-100"
                    : "text-gray-400 bg-gray-700"
                }`}
              >
                No ratings yet
              </span>
            </div>
          )}

          {/* Price and Duration */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span
                className={`text-2xl font-bold ${
                  theme === "light" ? "text-[#352b02]" : "text-orange-400"
                }`}
              >
                {course.price} BDT
              </span>
            </div>
            <div className="text-right">
              <span
                className={`text-sm px-3 py-1 rounded-full ${
                  theme === "light"
                    ? "text-gray-600 bg-gray-100"
                    : "text-gray-400 bg-gray-700"
                }`}
              >
                {course.duration} hours
              </span>
            </div>
          </div>

          {/* View Details Button */}
          <button className="w-full mt-auto py-3 px-4 rounded-xl font-bold text-white bg-[#aa901a] hover:bg-[#c29f05] transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            View Course Details
          </button>
        </div>
      </div>
    );
  };

  return (
    <div
      className={`min-h-screen py-20 ${
        theme === "light" ? "bg-gray-50" : "bg-gray-900"
      }`}
    >
      <Helmet>
        <title>English Courses - Learn English Online</title>
        <meta
          name="keywords"
          content="English for Beginner, English Course, English hsc, hsc english, Learn English"
        />
      </Helmet>

      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-[#aa901a] to-[#977d09] px-8 py-6 rounded-3xl shadow-2xl">
            <div className="w-16 h-16 bg-white rounded-2xl p-3">
              <img
                src="https://cdn-icons-png.flaticon.com/128/8521/8521795.png"
                alt="English Course Icon"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="text-left">
              <h1 className="text-4xl font-bold text-white mb-2">
                English Courses
              </h1>
              <p className="text-orange-100 text-lg">
                Master English with our comprehensive courses
              </p>
            </div>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div
          className={`rounded-3xl shadow-xl p-8 mb-12 border ${
            theme === "light"
              ? "bg-white border-gray-200"
              : "bg-gray-800 border-gray-700"
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Search Input */}
            <div className="lg:col-span-2">
              <label
                className={`block text-sm font-semibold mb-3 ${
                  theme === "light" ? "text-gray-700" : "text-gray-300"
                }`}
              >
                🔍 Search Courses
              </label>
              <input
                type="text"
                placeholder="Type course name to search..."
                value={Search}
                onChange={(e) => setSearch(e.target.value)}
                className={`w-full px-6 py-4 rounded-2xl border-2 focus:outline-none focus:border-[#aa901a] focus:ring-4 transition-all ${
                  theme === "light"
                    ? "border-gray-200 bg-gray-50 text-gray-900 focus:ring-orange-100"
                    : "border-gray-600 bg-gray-700 text-white focus:ring-orange-900/30"
                }`}
              />
            </div>

            {/* Subject Filter Dropdown */}
            <div>
              <label
                className={`block text-sm font-semibold mb-3 ${
                  theme === "light" ? "text-gray-700" : "text-gray-300"
                }`}
              >
                📚 Filter by Subject
              </label>
              <select
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                className={`w-full px-6 py-4 rounded-2xl border-2 focus:outline-none focus:border-[#aa901a] focus:ring-4 transition-all ${
                  theme === "light"
                    ? "border-gray-200 bg-gray-50 text-gray-900 focus:ring-orange-100"
                    : "border-gray-600 bg-gray-700 text-white focus:ring-orange-900/30"
                }`}
              >
                <option value="">All Subjects</option>
                {Subject.map((subject) => (
                  <option key={subject.idSubject} value={subject.name}>
                    {subject.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Action Buttons */}
            <div className="flex items-end gap-4">
              <button
                onClick={handleChangeSubject}
                className="flex-1 bg-[#9b7f05] hover:bg-[#c29f05] text-white py-4 px-6 rounded-2xl font-bold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Search
              </button>
              <button
                onClick={handleResetFilters}
                className={`px-6 py-4 rounded-2xl border-2 transition-all font-semibold ${
                  theme === "light"
                    ? "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                    : "border-gray-600 bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {Array.from({ length: 8 }, (_, index) => (
              <LoadingCard key={index} />
            ))}
          </div>
        ) : (
          <div>
            {/* Search Results */}
            {isSearch ? (
              <div>
                {FilterData.length === 0 ? (
                  <div
                    className={`text-center py-20 rounded-3xl shadow-lg ${
                      theme === "light" ? "bg-white" : "bg-gray-800"
                    }`}
                  >
                    <div className="w-32 h-32 mx-auto mb-6 text-gray-400">
                      <svg fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <h3
                      className={`text-3xl font-bold mb-4 ${
                        theme === "light" ? "text-gray-600" : "text-gray-400"
                      }`}
                    >
                      No courses found
                    </h3>
                    <p
                      className={`text-lg mb-6 ${
                        theme === "light" ? "text-gray-500" : "text-gray-400"
                      }`}
                    >
                      Try adjusting your search criteria
                    </p>
                    <button
                      onClick={handleResetFilters}
                      className="bg-[#9b7f05] hover:bg-[#c29f05] text-white px-8 py-3 rounded-xl font-semibold transition-colors"
                    >
                      Show All Courses
                    </button>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <h2
                        className={`text-3xl font-bold ${
                          theme === "light" ? "text-gray-800" : "text-white"
                        }`}
                      >
                        Search Results
                      </h2>
                      <span
                        className={`text-lg px-4 py-2 rounded-xl ${
                          theme === "light"
                            ? "text-gray-600 bg-gray-100"
                            : "text-gray-400 bg-gray-700"
                        }`}
                      >
                        {FilterData.length} courses found
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                      {FilterData.map((course) => (
                        <CourseCard key={course.idCourse} course={course} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Subject Sections */
              <div className="space-y-16">
                {Subject.map((subject) => {
                  const subjectCourses = course.filter(
                    (d) => d.Subject?.name === subject?.name,
                  );

                  if (subjectCourses.length === 0) return null;

                  const totalPages = getTotalPages(subjectCourses);
                  const currentCourses = getPaginatedCourses(
                    subjectCourses,
                    subject.name,
                  );
                  const currentPageNum = currentPage[subject.name] || 0;

                  return (
                    <div
                      key={subject.idSubject}
                      className={`rounded-3xl shadow-xl p-8 border ${
                        theme === "light"
                          ? "bg-white border-gray-200"
                          : "bg-gray-800 border-gray-700"
                      }`}
                    >
                      {/* Subject Header with Navigation */}
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-4">
                        <div>
                          <h2
                            className={`text-4xl font-bold mb-2 ${
                              theme === "light" ? "text-gray-800" : "text-white"
                            }`}
                          >
                            {subject.name}
                          </h2>
                          <p
                            className={`text-lg ${
                              theme === "light"
                                ? "text-gray-600"
                                : "text-gray-400"
                            }`}
                          >
                            {subjectCourses.length} courses available • Page{" "}
                            {currentPageNum + 1} of {totalPages}
                          </p>
                        </div>

                        {/* Navigation Buttons - Always Visible */}
                        <div className="flex items-center gap-4">
                          <button
                            onClick={() => prevPage(subject.name)}
                            disabled={currentPageNum === 0}
                            className={`flex items-center gap-2 px-6 py-3 rounded-2xl transition-all font-semibold ${
                              currentPageNum === 0
                                ? theme === "light"
                                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                  : "bg-gray-700 text-gray-400 cursor-not-allowed"
                                : "bg-[#c29f05] hover:bg-[#c29f05] text-white shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                            }`}
                          >
                            <IoIosArrowBack className="text-lg" />
                            Previous
                          </button>

                          <button
                            onClick={() => nextPage(subject.name, totalPages)}
                            disabled={currentPageNum === totalPages - 1}
                            className={`flex items-center gap-2 px-6 py-3 rounded-2xl transition-all font-semibold ${
                              currentPageNum === totalPages - 1
                                ? theme === "light"
                                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                  : "bg-gray-700 text-gray-400 cursor-not-allowed"
                                : "bg-[#c29f05] hover:bg-[#c29f05] text-white shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                            }`}
                          >
                            Next
                            <IoIosArrowForward className="text-lg" />
                          </button>
                        </div>
                      </div>

                      {/* Courses Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {currentCourses.map((course) => (
                          <CourseCard key={course.idCourse} course={course} />
                        ))}
                      </div>

                      {/* Pagination Dots */}
                      {totalPages > 1 && (
                        <div className="flex justify-center mt-10">
                          <div className="flex gap-3">
                            {Array.from({ length: totalPages }, (_, index) => (
                              <button
                                key={index}
                                onClick={() =>
                                  setCurrentPage((prev) => ({
                                    ...prev,
                                    [subject.name]: index,
                                  }))
                                }
                                className={`w-4 h-4 rounded-full transition-all ${
                                  currentPageNum === index
                                    ? "bg-[#c29f05] scale-125"
                                    : theme === "light"
                                      ? "bg-gray-300 hover:bg-orange-300"
                                      : "bg-gray-600 hover:bg-orange-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Course;
