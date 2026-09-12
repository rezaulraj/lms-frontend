/* eslint-disable react/no-unescaped-entities */
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Modal } from "antd";
import { MdOutlineWatchLater, MdOutlineOndemandVideo } from "react-icons/md";
import { CgLock } from "react-icons/cg";
import { FaPlay, FaFilePdf, FaLink } from "react-icons/fa";
import "@dotlottie/player-component";
import axiosInstance from "../components/axiosInstance";
import { useTheme } from "../components/ThemeContext";
import img1 from "../assets/download.svg";
import img3 from "../assets/peep4.d500693a.svg";
import img4 from "../assets/peep1.f4841716.svg";
import Instructor from "../assets/Ibrahim.jpg";
import Merinasoft from "../assets/merinasoft.png";

const Enrollment = () => {
  const { theme } = useTheme();
  const { name } = useParams();
  const navigate = useNavigate();
  const [videoData, setVideoData] = useState([]);
  const [Course, setCourse] = useState(null);
  const [userCourse, setUserCourse] = useState([]);
  const [loading, setLoading] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [modal1Open, setModal1Open] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [expandedChapters, setExpandedChapters] = useState({});

  const username = localStorage.getItem("username");
  const useremail = localStorage.getItem("email");
  const userid = localStorage.getItem("userid");

  // Function to get Google Drive direct image URL
  const getGoogleDriveImageUrl = (url) => {
    if (!url) return null;

    if (
      url.includes("drive.google.com") ||
      url.includes("googleusercontent.com")
    ) {
      let fileId = null;
      let match = url.match(/[?&]id=([^&]+)/);
      if (match && match[1]) {
        fileId = match[1];
        return `https://drive.google.com/uc?export=view&id=${fileId}`;
      }
      match = url.match(/\/d\/([^/?]+)/);
      if (match && match[1]) {
        fileId = match[1].split("?")[0];
        return `https://drive.google.com/uc?export=view&id=${fileId}`;
      }
      match = url.match(/\/file\/d\/([^/]+)/);
      if (match && match[1]) {
        fileId = match[1];
        return `https://drive.google.com/uc?export=view&id=${fileId}`;
      }
      return null;
    }
    return url;
  };

  // Get image source with fallback
  const getImageSrc = () => {
    if (imageError || !Course?.Image?.imageUrl) {
      return "https://via.placeholder.com/800x450/f5f5f5/666666?text=Course+Image";
    }
    const directUrl = getGoogleDriveImageUrl(Course.Image.imageUrl);
    return (
      directUrl ||
      "https://via.placeholder.com/800x450/f5f5f5/666666?text=Course+Image"
    );
  };

  useEffect(() => {
    const fetchCourse = async () => {
      setLoading(true);
      try {
        const response = await axiosInstance.get("/courses/getAll");
        const filter = response.data.find((data) => data.courseName === name);

        if (filter) {
          localStorage.setItem("idCourse", filter.idCourse);
          localStorage.setItem("cPrice", filter.price);

          try {
            const videoResponse = await axiosInstance.post(
              "/chapters/getVideosByChapters",
              { idCourse: filter?.idCourse },
            );
            setVideoData(videoResponse.data);
          } catch (error) {
            console.error("Error fetching videos:", error);
          }
          setCourse(filter);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchCourse();
  }, [name]);

  useEffect(() => {
    const fetchEnroleCourse = async () => {
      try {
        const response = await axiosInstance.get(
          `/transaction/getTransactionByUserId?idUser=${userid}`,
        );
        setUserCourse(response.data);
      } catch (error) {
        console.error("Error fetching enrole courses:", error);
      }
    };

    if (userid) {
      fetchEnroleCourse();
    }
  }, [userid]);

  const handleNavigate = () => {
    const currentCourseId = Number(localStorage.getItem("idCourse"));
    const isUserEnrolled = userCourse?.some(
      (course) => course?.idCourse === currentCourseId,
    );

    if (useremail && username) {
      if (isUserEnrolled) {
        navigate("/user/my-courses");
      } else {
        navigate("/enroll");
      }
    } else {
      navigate("/login");
    }
  };

  // Extract YouTube ID from URL
  const getYouTubeId = (url) => {
    if (!url) return null;
    const regex =
      /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  const handleOpen = (video) => {
    setSelectedVideo(video);
    setModal1Open(true);
  };

  const handleCancel = () => {
    setModal1Open(false);
    setSelectedVideo(null);
  };

  // Toggle chapter expansion
  const toggleChapter = (chapterId) => {
    setExpandedChapters((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  // Check if user can access video (only first video of first chapter is free)
  const canAccessVideo = (videoIndex, chapterIndex) => {
    return chapterIndex === 0 && videoIndex === 0;
  };

  // Calculate total videos and duration
  const getTotalVideos = () => {
    return videoData.reduce(
      (total, chapter) => total + (chapter.Videos?.length || 0),
      0,
    );
  };

  const getTotalDuration = () => {
    return videoData.reduce((total, chapter) => {
      return (
        total +
        (chapter.Videos || []).reduce((chapTotal, video) => {
          return chapTotal + (parseInt(video.duration) || 0);
        }, 0)
      );
    }, 0);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#987E0A]"></div>
      </div>
    );
  }

  if (!Course) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">Course not found</h2>
          <p className="text-gray-600 mt-2">
            The course you're looking for doesn't exist.
          </p>
          <button
            onClick={() => navigate("/course")}
            className="mt-4 bg-[#987E0A] text-white px-6 py-2 rounded-lg hover:bg-[#af9006]"
          >
            Browse Courses
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen py-20 ${theme === "light" ? "bg-gray-50" : "bg-gray-900"}`}
    >
      {/* Hero Section */}
      <div
        className={`relative overflow-hidden ${theme === "light" ? "bg-white" : "bg-gray-800"} py-16`}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                <span
                  className={theme === "light" ? "text-gray-800" : "text-white"}
                >
                  Master{" "}
                </span>
                <span className="text-[#987E0A]">{Course?.courseName}</span>
              </h1>

              <div
                className={`text-lg mb-8 leading-relaxed ${theme === "light" ? "text-gray-600" : "text-gray-300"}`}
                dangerouslySetInnerHTML={{ __html: Course?.courseDesc || "" }}
              />

              <div className="flex flex-wrap gap-6 mb-8 justify-center lg:justify-start">
                <div
                  className={`flex items-center gap-2 ${theme === "light" ? "text-gray-600" : "text-gray-300"}`}
                >
                  <MdOutlineOndemandVideo className="text-[#987E0A] text-xl" />
                  <span>{getTotalVideos()} videos</span>
                </div>
                <div
                  className={`flex items-center gap-2 ${theme === "light" ? "text-gray-600" : "text-gray-300"}`}
                >
                  <MdOutlineWatchLater className="text-[#987E0A] text-xl" />
                  <span>{getTotalDuration()} hours</span>
                </div>
                <div className="text-2xl font-bold text-[#987E0A]">
                  {Course?.price} BDT
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  onClick={handleNavigate}
                  className="bg-[#987E0A] hover:bg-[#af9006] text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Enroll Now - {Course?.price} BDT
                </button>
                {videoData[0]?.Videos?.[0] && (
                  <button
                    onClick={() => handleOpen(videoData[0].Videos[0])}
                    className={`border-2 px-8 py-4 rounded-2xl font-bold cursor-pointer text-lg transition-all ${
                      theme === "light"
                        ? "border-[#987E0A] text-[#987E0A] hover:bg-orange-50"
                        : "border-[#987E0A] text-[#987E0A] hover:bg-orange-900/20"
                    }`}
                  >
                    Preview First Video
                  </button>
                )}
              </div>
            </div>

            <div className="flex-1">
              <div className="relative">
                <div className="aspect-video overflow-hidden rounded-3xl shadow-2xl">
                  <img
                    src={getImageSrc()}
                    alt={Course?.courseName}
                    className="w-full h-full object-cover"
                    onError={() => setImageError(true)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content Section */}
      <section
        className={`py-16 ${theme === "light" ? "bg-gray-50" : "bg-gray-800"}`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              <span
                className={theme === "light" ? "text-gray-800" : "text-white"}
              >
                Course
              </span>
              <span className="text-[#987E0A]"> Content</span>
            </h2>
            <p
              className={`text-lg ${theme === "light" ? "text-gray-600" : "text-gray-300"}`}
            >
              {videoData.length} chapters • {getTotalVideos()} lectures •{" "}
              {getTotalDuration()}h total length
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {videoData.length > 0 ? (
              videoData.map((chapter, chapterIndex) => {
                const isExpanded =
                  expandedChapters[chapter.idChapter] !== false;

                return (
                  <div
                    key={chapter.idChapter}
                    className={`rounded-2xl shadow-lg overflow-hidden ${
                      theme === "light" ? "bg-white" : "bg-gray-700"
                    }`}
                  >
                    {/* Chapter Header - Clickable */}
                    <div
                      className={`p-6 cursor-pointer hover:bg-opacity-50 transition-all ${
                        theme === "light"
                          ? "hover:bg-gray-50"
                          : "hover:bg-gray-600"
                      }`}
                      onClick={() => toggleChapter(chapter.idChapter)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3
                            className={`text-xl font-bold ${theme === "light" ? "text-gray-800" : "text-white"}`}
                          >
                            {chapter.name || `Chapter ${chapterIndex + 1}`}
                          </h3>
                          <p
                            className={`mt-1 ${theme === "light" ? "text-gray-600" : "text-gray-300"}`}
                          >
                            {chapter.Videos?.length || 0} videos
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span
                            className={`text-sm ${theme === "light" ? "text-gray-500" : "text-gray-400"}`}
                          >
                            {isExpanded ? "▼" : "▶"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Videos List - Collapsible */}
                    {isExpanded && (
                      <div className="divide-y divide-gray-200 dark:divide-gray-600">
                        {(chapter.Videos || []).map((video, videoIndex) => {
                          const isAccessible = canAccessVideo(
                            videoIndex,
                            chapterIndex,
                          );
                          const youtubeId = getYouTubeId(video.videoUrl);

                          return (
                            <div
                              key={video.idVideo}
                              className={`p-6 transition-all ${
                                isAccessible
                                  ? "cursor-pointer hover:bg-orange-50 dark:hover:bg-orange-900/10"
                                  : "cursor-not-allowed"
                              }`}
                              onClick={() => isAccessible && handleOpen(video)}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4 flex-1">
                                  <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                                      isAccessible
                                        ? "bg-[#987E0A] text-white"
                                        : "bg-gray-300 dark:bg-gray-600 text-gray-500"
                                    }`}
                                  >
                                    {isAccessible ? (
                                      <FaPlay size={16} />
                                    ) : (
                                      <CgLock size={20} />
                                    )}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <h4
                                      className={`font-semibold truncate ${
                                        theme === "light"
                                          ? "text-gray-800"
                                          : "text-white"
                                      } ${isAccessible ? "" : "text-gray-500"}`}
                                    >
                                      {video.videoName || "Untitled Video"}
                                    </h4>
                                    <div className="flex items-center gap-3 flex-wrap">
                                      <p
                                        className={`text-sm ${theme === "light" ? "text-gray-600" : "text-gray-400"}`}
                                      >
                                        {video.duration || 0} min
                                      </p>
                                      {video.videoType && (
                                        <span
                                          className={`text-xs px-2 py-0.5 rounded-full ${
                                            video.videoType === "pdf"
                                              ? "bg-red-100 text-red-600"
                                              : video.videoType === "url"
                                                ? "bg-blue-100 text-blue-600"
                                                : "bg-green-100 text-green-600"
                                          }`}
                                        >
                                          {video.videoType}
                                        </span>
                                      )}
                                      {youtubeId && isAccessible && (
                                        <span className="text-xs text-[#987E0A]">
                                          • YouTube
                                        </span>
                                      )}
                                      {video.vdoCipherVideoId && (
                                        <span className="text-xs text-purple-500">
                                          • VdoCipher
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-3 ml-4">
                                  {!isAccessible && (
                                    <span
                                      className={`text-sm px-3 py-1 rounded-full whitespace-nowrap ${
                                        theme === "light"
                                          ? "bg-gray-100 text-gray-600"
                                          : "bg-gray-600 text-gray-300"
                                      }`}
                                    >
                                      Locked
                                    </span>
                                  )}
                                  {isAccessible && (
                                    <span className="text-[#987E0A] text-sm font-semibold whitespace-nowrap">
                                      Free Preview
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">
                  No course content available yet.
                </p>
              </div>
            )}
          </div>

          {/* Enrollment CTA */}
          <div className="text-center mt-12">
            <div
              className={`inline-flex flex-col items-center gap-6 p-8 rounded-3xl ${
                theme === "light" ? "bg-gray-100" : "bg-orange-900/20"
              }`}
            >
              <h3
                className={`text-2xl font-bold ${theme === "light" ? "text-gray-800" : "text-white"}`}
              >
                Ready to unlock all {getTotalVideos()} videos?
              </h3>
              <button
                onClick={handleNavigate}
                className="bg-[#987E0A] hover:bg-[#ac8e0a] text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Enroll Now for {Course?.price} BDT
              </button>
              <p
                className={`text-sm ${theme === "light" ? "text-gray-600" : "text-gray-300"}`}
              >
                Full lifetime access • Certificate of completion • 30-day
                money-back guarantee
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section
        className={`py-16 ${theme === "light" ? "bg-white" : "bg-gray-800"}`}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
            Ready to Master {Course?.courseName}?
          </h2>
          <p className="text-gray-800 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of students who have transformed their skills with
            this comprehensive course.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleNavigate}
              className="bg-white text-[#221c01] hover:bg-gray-100 px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Enroll Now for {Course?.price} BDT
            </button>
            {videoData[0]?.Videos?.[0] && (
              <button
                onClick={() => handleOpen(videoData[0].Videos[0])}
                className="border-2 border-white text-gray-900 hover:bg-white hover:text-[#221c01] px-8 py-4 rounded-2xl font-bold text-lg transition-all"
              >
                Watch Free Preview
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <Modal
        title={
          <span
            className={`text-xl font-bold ${theme === "light" ? "text-gray-800" : "text-white"}`}
          >
            {selectedVideo?.videoName || "Course Preview"}
          </span>
        }
        centered
        open={modal1Open}
        onCancel={handleCancel}
        closable
        width={800}
        footer={false}
        className={theme === "light" ? "" : "dark-modal"}
      >
        <div className="mb-6">
          {selectedVideo?.videoUrl ? (
            <div className="aspect-video w-full">
              {selectedVideo.videoType === "pdf" ? (
                <iframe
                  src={selectedVideo.videoUrl}
                  className="w-full h-[400px] rounded-lg"
                  title={selectedVideo.videoName}
                />
              ) : (
                <iframe
                  src={`https://www.youtube.com/embed/${getYouTubeId(selectedVideo.videoUrl)}`}
                  width="100%"
                  height="400"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-lg"
                  title={selectedVideo.videoName}
                />
              )}
            </div>
          ) : (
            <div className="w-full h-96 bg-gray-100 rounded-lg flex items-center justify-center">
              <p className="text-gray-500">Video not available</p>
            </div>
          )}
        </div>
        {selectedVideo && (
          <div
            className={`p-4 rounded-lg ${theme === "light" ? "bg-gray-50" : "bg-gray-700"}`}
          >
            <h3
              className={`font-semibold mb-2 ${theme === "light" ? "text-gray-800" : "text-white"}`}
            >
              {selectedVideo.videoName}
            </h3>
            <p
              className={`text-sm ${theme === "light" ? "text-gray-600" : "text-gray-300"}`}
            >
              Duration: {selectedVideo.duration} minutes
            </p>
            {selectedVideo.videoUrl && (
              <p
                className={`text-sm mt-2 ${theme === "light" ? "text-gray-500" : "text-gray-400"}`}
              >
                This is a free preview video. Enroll to access all course
                content.
              </p>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Enrollment;
