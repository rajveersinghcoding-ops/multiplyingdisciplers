import React, { useState, useEffect } from 'react';
import { PageState, User, Course, Module } from './types';
import AuthPage from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import Sessions from './pages/Sessions';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import CourseDetail from './pages/CourseDetail';
import CoursePlayer from './pages/CoursePlayer';
import Layout from './components/Layout';

const MOCK_USER: User = {
  name: "Emanuel Prinz",
  email: "emanuel@example.com",
  level: "Explorer",
  bio: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.",
  avatar: "https://picsum.photos/200/200"
};

// Helper to generate dummy modules
const generateModules = (count: number): Module[] => {
  return Array.from({ length: count }).map((_, mIdx) => ({
    id: mIdx + 1,
    title: `Title and Content of Module ${mIdx + 1}`,
    isProjectSubmitted: false,
    videos: Array.from({ length: 3 }).map((_, vIdx) => ({
      id: `m${mIdx+1}-v${vIdx+1}`,
      title: `Content Title ${vIdx + 1}`,
      duration: `${10 + vIdx * 5} Minutes`,
      isCompleted: false
    }))
  }));
};

// Initial Mock Data
const INITIAL_COURSES: Course[] = [
  { 
    id: '1', 
    title: 'Intro to the Gospel of John', 
    category: 'Biblical Studies', 
    progress: 0, 
    totalModules: 4, 
    completedModules: 0, 
    image: 'https://picsum.photos/400/220?random=1', 
    level: 'Explorer',
    modules: generateModules(4),
    shortDescription: "A deep dive into the themes and theology of the fourth gospel.",
    instructor: "Dr. Sarah Smith",
    duration: "6 Weeks"
  },
  { 
    id: '2', 
    title: 'Discipleship Foundations', 
    category: 'Ministry', 
    progress: 30, 
    totalModules: 5, 
    completedModules: 1, 
    image: 'https://picsum.photos/400/220?random=2', 
    level: 'Explorer',
    modules: generateModules(5),
    shortDescription: "Building the core habits necessary for a lifetime of following Jesus.",
    instructor: "Pastor James Doe",
    duration: "8 Weeks"
  },
  { 
    id: '3', 
    title: 'Leading Small Groups', 
    category: 'Leadership', 
    progress: 0, 
    totalModules: 6, 
    completedModules: 0, 
    image: 'https://picsum.photos/400/220?random=3', 
    level: 'Practitioner',
    modules: generateModules(6),
    shortDescription: "Practical tools for facilitating transformative community.",
    instructor: "Rev. Elena Rodriguez",
    duration: "10 Weeks"
  },
];

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageState>('LOGIN');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);

  const handleLogin = () => {
    setCurrentUser(MOCK_USER);
    setCurrentPage('DASHBOARD');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('LOGIN');
  };

  const navigateTo = (page: PageState, courseId?: string) => {
    if (courseId) setSelectedCourseId(courseId);
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  // Logic to recalculate progress when a video is toggled
  const handleToggleVideoCompletion = (courseId: string, moduleId: number, videoId: string) => {
    setCourses(prevCourses => {
      return prevCourses.map(course => {
        if (course.id !== courseId || !course.modules) return course;

        const newModules = course.modules.map(mod => {
          if (mod.id !== moduleId) return mod;
          return {
            ...mod,
            videos: mod.videos.map(video => 
              video.id === videoId ? { ...video, isCompleted: !video.isCompleted } : video
            )
          };
        });

        // Calculate new progress
        let totalVideos = 0;
        let completedVideos = 0;
        let completedModulesCount = 0;

        newModules.forEach(mod => {
          const modTotal = mod.videos.length;
          const modCompleted = mod.videos.filter(v => v.isCompleted).length;
          totalVideos += modTotal;
          completedVideos += modCompleted;
          if (modTotal > 0 && modTotal === modCompleted) completedModulesCount++;
        });

        const newProgress = totalVideos === 0 ? 0 : Math.round((completedVideos / totalVideos) * 100);

        return {
          ...course,
          modules: newModules,
          progress: newProgress,
          completedModules: completedModulesCount
        };
      });
    });
  };

  const handleSubmitProject = (courseId: string, moduleId: number) => {
     setCourses(prevCourses => prevCourses.map(c => {
         if(c.id !== courseId || !c.modules) return c;
         return {
             ...c,
             modules: c.modules.map(m => m.id === moduleId ? {...m, isProjectSubmitted: true} : m)
         }
     }));
  };

  if (!currentUser || ['LOGIN', 'SIGNUP', 'FORGOT_PASSWORD'].includes(currentPage)) {
    return <AuthPage currentPage={currentPage} onNavigate={navigateTo} onLogin={handleLogin} />;
  }

  // Helper to get selected course
  const selectedCourse = courses.find(c => c.id === selectedCourseId) || courses[0];

  const renderContent = () => {
    switch (currentPage) {
      case 'DASHBOARD':
        return <Dashboard onNavigate={navigateTo} user={currentUser} courses={courses} />;
      case 'COURSES':
        return <Courses onNavigate={navigateTo} courses={courses} />;
      case 'SESSIONS':
        return <Sessions />;
      case 'PROFILE':
        return <Profile user={currentUser} />;
      case 'SETTINGS':
        return <Settings user={currentUser} onLogout={handleLogout} />;
      case 'COURSE_DETAIL':
        return <CourseDetail course={selectedCourse} onNavigate={navigateTo} />;
      case 'COURSE_PLAYER':
        return (
            <CoursePlayer 
                course={selectedCourse} 
                onNavigate={navigateTo} 
                onToggleVideo={handleToggleVideoCompletion}
                onSubmitProject={handleSubmitProject}
            />
        );
      default:
        return <Dashboard onNavigate={navigateTo} user={currentUser} courses={courses} />;
    }
  };

  return (
    <Layout 
      currentPage={currentPage} 
      onNavigate={navigateTo} 
      user={currentUser}
      onLogout={handleLogout}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;