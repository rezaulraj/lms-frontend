import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import img1 from "../assets/download.svg";
import img4 from "../assets/peep1.f4841716.svg";
import Instructor from "../assets/Ibrahim.jpg";
import Review1 from "../assets/23.jpeg";
import Merinasoft from "../assets/merinasoft.png";
import { useTheme } from "../components/ThemeContext";
import axiosInstance from "../components/axiosInstance";
import RatingStars from "../components/RatingStars";
import { IoIosArrowDown } from "react-icons/io";
import {
  FaBookReader,
  FaChartLine,
  FaClipboardList,
  FaQuestionCircle,
} from "react-icons/fa";
import SupportButton from "../components/SupportButton";
import DownloadAppBanner from "../components/DownloadAppBanner ";
import LoadingCard from "../components/LoadingCard";
import Faqs from "./faq/FaqsCard";

const imageStyle = {
  position: "absolute",
  top: 0,
  left: 0,
  bottom: 0,
  right: 0,
  boxSizing: "border-box",
  padding: 0,
  border: "none",
  margin: "auto",
  display: "block",
  width: 0,
  height: 0,
  minWidth: "100%",
  maxWidth: "100%",
  minHeight: "100%",
  maxHeight: "100%",
  objectFit: "cover",
};

const learningTools = [
  {
    title: "Exam Center",
    desc: "Browse the available exams and test what you have learned.",
    to: "/exam-center",
    action: "View Exams",
    Icon: FaClipboardList,
  },
  {
    title: "Quick Quiz",
    desc: "Answer a short timed quiz and see your result.",
    to: "/quiz",
    action: "Start Quiz",
    Icon: FaQuestionCircle,
  },
  {
    title: "My Courses",
    desc: "Go back to your enrolled courses and continue your lessons.",
    to: "/user/my-courses",
    action: "Continue Learning",
    Icon: FaBookReader,
  },
  {
    title: "My Dashboard",
    desc: "See an overview of your learning in one place.",
    to: "/user/dashboard",
    action: "Open Dashboard",
    Icon: FaChartLine,
  },
];

const HomePage = () => {
  const { theme } = useTheme();
  const [feedBackData, setFeedBack] = useState([]);
  const containerRef = useRef(null);
  const [visibleButton, setvisibleButton] = useState(false);
  const [course, setCourse] = useState([]);
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState({});

  // Function to get Google Drive direct image URL
  const getGoogleDriveImageUrl = (url) => {
    if (!url) return null;

    // If it's a Google Drive link
    if (
      url.includes("drive.google.com") ||
      url.includes("googleusercontent.com")
    ) {
      // Extract the file ID from various formats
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
      return "/placeholder.png";
    }

    const imageUrl = course.Image?.imageUrl;
    if (!imageUrl) {
      return "/placeholder.png";
    }

    const directUrl = getGoogleDriveImageUrl(imageUrl);
    return directUrl || "/placeholder.png";
  };

  const fetchReveiw = async () => {
    try {
      const response = await axiosInstance.get("api/get_room/");
      setFeedBack(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const fetchCourse = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get("/courses/getAll");
      console.log("API Response:", response.data); // Debug log

      // Filter courses - using proper field name from your API
      const withoutExamCourses = response.data.filter(
        (course) =>
          course.CourseCategory?.courseCategory === "paid" ||
          course.CourseCategory?.courseCategory === "free",
      );

      // If no courses found with those categories, show all courses
      const coursesToShow =
        withoutExamCourses.length > 0 ? withoutExamCourses : response.data;

      setCourse(coursesToShow);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching courses:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReveiw();
    fetchCourse();
  }, []);

  useEffect(() => {
    const checkHeight = () => {
      if (containerRef.current) {
        setvisibleButton(containerRef.current.scrollHeight > 700);
      }
    };
    checkHeight();
    window.addEventListener("resize", checkHeight);
    return () => window.removeEventListener("resize", checkHeight);
  }, [feedBackData, theme]);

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
    const result = feedBackData.filter(
      (data) => data.idCourses === item.idCourses,
    );
    const ratingCounts = countRatings(result);
    return calculateAverageRating(ratingCounts);
  };

  console.log("Course data:", course);
  console.log("Course data length:", course.length);

  return (
    <div className="py-20 container m-auto">
      <section
        id="Home"
        className="grid sm:grid-cols-10 gap-10 justify-center items-center"
      >
        <div className="bg-coching-nav_color col-span-4 rounded-full flex justify-center items-center">
          <div className="w-90 h-90 rounded-full overflow-hidden">
            <img
              src={"/Images/banner.png"}
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
        </div>
        <div className="col-span-5 flex flex-col justify-center items-center">
          <h1 className="text_theme text-5xl sm:w-[400px] items-center font-bold sm:mb-3">
            Improve Your Online Learning Experience Better Instantly
          </h1>
          <p
            className={`${
              theme === "light" ? "text-black" : "text-white"
            }  text-xl mt-6 text-left sm:ml-20`}
          >
            We Have 7+ Online Courses more than 1000+ Online Registered
            Students. Find your desired course from them.
          </p>

          <div className="mt-8 sm:ml-[-100px]">
            <div className="flex items-center">
              <span className="w-[30px] h-[30px] bg-slate-200 rounded-full">
                <img
                  src={"/Images/img1.png"}
                  className="w-full h-full object-cover rounded-full"
                  alt=""
                />
              </span>
              <span className="w-[30px] h-[30px] bg-slate-200 rounded-full ml-[-15px] z-10">
                <img
                  src={"/Images/img2.jpg"}
                  className="w-full h-full object-cover rounded-full"
                  alt=""
                />
              </span>
              <span className="w-[30px] h-[30px] bg-slate-200 rounded-full ml-[-15px] z-20">
                <img
                  src={"/Images/img3.png"}
                  className="w-full h-full object-cover rounded-full"
                  alt=""
                />
              </span>
              <p
                className={`${
                  theme === "light" ? "text-black" : "text-white"
                } text-md text-left`}
              >
                1000+ Student Already trusted us.
              </p>
              <Link
                to={"/course"}
                className="text-coching-text_color ml-3 font-bold"
              >
                View Courses
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="Course" className="grid justify-center items-center">
        <span className="text-[40px] text_theme font-bold flex justify-center items-center mt-8 divide-y divide-yellow-300 ">
          Our <span className="ml-3 text-coching-text_color"> Courses</span>
        </span>
        <div className="w-full !grid grid-cols-2 md:!grid-cols-3 lg:!grid-cols-4 gap-2 md:!gap-3 py-3 mt-5 justify-center">
          {loading ? (
            Array.from({ length: 8 }, (_, index) => <LoadingCard key={index} />)
          ) : course.length > 0 ? (
            course.slice(0, 8).map((d, index) => {
              const { average, count } = filter(d);
              return (
                <Link key={index} to={`/course-details/${d.courseName}`}>
                  <div className="relative flex w-full flex-col gap-0 rounded-lg items-start shadow-md bg-trace-color overflow-hidden h-[330px] md:h-[315px] !border footer-border-color hover:!outline-1 hover:shadow">
                    <div className="h-40 w-full flex justify-center items-center bg-gray-100">
                      <img
                        src={getImageSrc(d)}
                        alt={d.courseName}
                        className="h-40 rounded-t-md w-full object-cover"
                        onError={() => handleImageError(d.idCourse)}
                        loading="lazy"
                      />
                    </div>

                    <div className="flex flex-col items-start justify-center gap-1 mt-2 px-2">
                      <p className="font-semibold line-clamp-2">
                        {d.courseName}
                      </p>
                      {count > 0 && (
                        <div className="flex items-center md:gap-2">
                          <span className="font-semibold">{average}</span>
                          <span>
                            <RatingStars rating={average} />
                          </span>
                          <span className="">({count})</span>
                        </div>
                      )}
                      <p className="text-left font-semibold">{d.price} BDT</p>
                    </div>
                    <div className="flex items-center justify-center w-full absolute bottom-2 px-2">
                      <button
                        className={` ${
                          theme === "light"
                            ? "bg-gray-200 hover:bg-gray-300"
                            : "border text-white border-gray-800 hover:bg-gray-800 "
                        } uppercase font-semibold text-sm text-black w-full py-2 rounded-md`}
                      >
                        See The Details
                      </button>
                    </div>
                  </div>
                </Link>
              );
            })
          ) : (
            <div className="col-span-4 text-center py-10">
              <p className="text-gray-500">No courses available.</p>
            </div>
          )}
        </div>

        <div className="flex justify-center items-center mt-3">
          <div className="w-1/2 md:w-1/4">
            <Link
              to={"/course"}
              className={`btn uppercase font-medium ${
                theme === "light"
                  ? "bg-gray-200"
                  : " border border-gray-800 text-white"
              }`}
              style={{
                borderRadius: "5px",
                height: "40px",
                padding: "8px 24px",
                fontSize: "14px",
              }}
            >
              <div className="flex justify-center items-center gap-2">
                <p className="whitespace-nowrap">See More</p>
                <div className="flex justify-center items-center">
                  <IoIosArrowDown size={18} />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Learning Corner */}
      <section className="border-b-4 border-t-4 border-lmsfontend-text_color mt-8 pb-10">
        <h2 className="text-[40px] text_theme font-bold flex justify-center items-center mt-8">
          Learning <span className="ml-3 text-coching-text_color">Corner</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 px-2">
          {learningTools.map(({ title, desc, to, action, Icon }) => (
            <Link
              key={to}
              to={to}
              className="bg-trace-color border footer-border-color rounded-lg shadow-md hover:shadow-lg transition p-6 flex flex-col items-start text-left gap-3"
            >
              <span className="bg-lmsfontend-secondary_color text-black rounded-full p-4">
                <Icon size={24} aria-hidden="true" />
              </span>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p>{desc}</p>
              <span className="mt-auto font-bold text-coching-text_color">
                {action}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Founder Corners */}
      <section
        className={`wrapper border-t ${
          theme === "light" ? "border-gray-100" : "border-gray-700"
        } !bg-primary1 mt-10`}
      >
        <div className="space-y-14">
          <h1
            className={`${
              theme === "light" ? "text-black" : "text-white"
            } text-center text-4xl font-semibold`}
          >
            A few words about the founder
          </h1>
          <div className="flex flex-col gap-y-10 lg:flex-row">
            <div className="relative w-full text-center">
              <div className="nextjs-image rounded-1 !shadow-1 relative z-10 mx-auto h-[300px] w-[200px] origin-bottom-right -rotate-6 transform !border-4 lg:h-[360px] lg:w-[280px]">
                <span className="style_course_instructor">
                  <span className="style_course_first_span">
                    <img src={img1} alt="" className="img_instructor" />
                  </span>
                  <img
                    alt="Sumit Saha - Instructor"
                    src={`./admin.jpg`}
                    decoding="async"
                    data-nimg="intrinsic"
                    className="instructor_second"
                  />
                  <noscript>
                    <img
                      alt="Sumit Saha - Instructor"
                      srcSet={`${Merinasoft}&w=640&q=75 1x, ${Merinasoft}&w=828&q=75 2x`}
                      src={`${Merinasoft}?w=828&q=75`}
                      decoding="async"
                      data-nimg="intrinsic"
                      style={imageStyle}
                      loading="lazy"
                    />
                  </noscript>
                </span>
              </div>
              <div className="rounded-1 absolute right-[25%] md:-top-[-20px] -bottom-3 z-0 mx-auto h-[300px] w-[200px] border-4 border-white !bg-[#8E6AC8] lg:h-[350px] lg:w-[280px]"></div>
            </div>
            <div className="w-full self-center p-6 lg:border-l-2 lg:border-yellow-400">
              <p className="text-normal font-medium text-gray-500 dark:text-slate-400">
                Shampod Bhowmick is a technology entrepreneur. In 2008, he
                founded Merinasoft, the Software Company in Bangladesh, while
                studying computer science and engineering at BUET. His passion
                for programming and interest in teaching people led him to
                establish the Trace Academi platform in 2020, where there are
                over 350 programming-related video tutorials. Trace Academi's
                YouTube channel and public Facebook group have attracted more
                than a million people who are learning programming for free.
              </p>
              <p className="text-normal font-medium mt-2 text-gray-500 dark:text-slate-400">
                He is also a full-stack web developer and software architect
                with over 3 years of experience in web development and software
                professions.
              </p>
              <h1 className="text-small mt-8 font-bold text-slate-50">
                Shampod Bhowmick
              </h1>
              <p className="text-small text-white">
                Founder - Crowning English
              </p>
              <div className="nextjs-image mt-4 pb-3 h-15 w-[60px]">
                <span
                  style={{
                    boxSizing: "border-box",
                    display: "inline-block",
                    overflow: "hidden",
                    width: "initial",
                    height: "initial",
                    background: "none",
                    opacity: 1,
                    border: 0,
                    margin: 0,
                    padding: 0,
                    position: "relative",
                    maxWidth: "100%",
                  }}
                >
                  <span className="style_course_first_span">
                    <img
                      src={"./Logomark.png"}
                      alt=""
                      className="img_instructor"
                    />
                  </span>
                  <img src={"./Logomark.png"} alt="" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="Feedback" className="divide-y-4 divide-green-200">
        <span className="text-[40px] font-bold flex justify-center items-center mt-4 text_theme divide-y divide-yellow-300 ">
          প্রায়শই জিজ্ঞাসিত
          <span className="ml-3 text-coching-text_color">
            {" "}
            প্রশ্ন এবং উত্তর
          </span>
        </span>
        <Faqs />
      </section>
    </div>
  );
};

export default HomePage;
