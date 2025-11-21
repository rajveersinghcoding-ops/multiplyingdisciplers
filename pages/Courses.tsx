import React, { useState } from 'react';
import { PageState, Course } from '../types';
import { Flag, Search, PlusCircle, CheckCircle } from 'lucide-react';

interface CoursesProps {
  onNavigate: (page: PageState, courseId?: string) => void;
  courses: Course[];
}

const FEATURED_COURSES: Course[] = Array.from({ length: 3 }).map((_, i) => ({
    id: `featured-${i}`,
    title: 'Advanced Leadership Dynamics',
    category: 'Leadership',
    progress: 0,
    totalModules: 5,
    completedModules: 0,
    image: `https://picsum.photos/400/220?random=${i + 20}`,
    level: 'Multiplier',
    shortDescription: "Curated pathway for senior leaders looking to multiply their impact."
}));

const Courses: React.FC<CoursesProps> = ({ onNavigate, courses }) => {
  const [filterOpen, setFilterOpen] = useState(false);

  const inProgressCourses = courses.filter(c => c.progress > 0 && c.progress < 100);
  const allDisplayCourses = [...courses]; // In real app, this might fetch more

  return (
    <div className="space-y-10">
      
      {/* My Courses Section */}
      <div>
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
           <h2 className="text-2xl font-bold text-brand-blue">My Courses In Progress</h2>
           <div className="flex gap-2">
               <button className="bg-brand-red text-white px-4 py-2 rounded font-semibold text-sm shadow hover:bg-red-600 transition">Explore All Courses</button>
               <select className="border border-gray-300 rounded px-3 py-2 text-sm text-gray-600 bg-white focus:outline-none focus:border-brand-blue">
                  <option>Filter By</option>
                  <option>All</option>
                  <option>A to Z</option>
                  <option>Date Joined</option>
                  <option>Completed</option>
               </select>
               <select className="border border-gray-300 rounded px-3 py-2 text-sm text-gray-600 bg-white focus:outline-none focus:border-brand-blue">
                  <option>Sort by Format</option>
                  <option>Self Paced</option>
                  <option>Cohort Only</option>
               </select>
           </div>
        </div>

        {inProgressCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {inProgressCourses.map((course) => (
                <CourseCard key={course.id} course={course} onNavigate={onNavigate} />
            ))}
            </div>
        ) : (
            <div className="bg-gray-50 border border-dashed border-gray-300 rounded-lg p-8 text-center text-gray-500">
                You don't have any courses in progress. Start exploring below!
            </div>
        )}
      </div>

      {/* Explore All Courses */}
      <div>
         <h2 className="text-2xl font-bold text-brand-blue mb-6">Explore All Courses</h2>
         
         {/* Filters Bar */}
         <div className="flex flex-wrap gap-2 mb-6">
             <div className="relative group">
                 <button className="border border-gray-300 bg-white px-4 py-2 rounded text-sm text-gray-600 flex items-center justify-between w-40 hover:border-brand-blue">
                     Filter by Category
                 </button>
             </div>
             <div className="relative group">
                 <button className="border border-gray-300 bg-white px-4 py-2 rounded text-sm text-gray-600 flex items-center justify-between w-40 hover:border-brand-blue">
                     By Level
                 </button>
             </div>
             <div className="relative group">
                 <button className="border border-gray-300 bg-white px-4 py-2 rounded text-sm text-gray-600 flex items-center justify-between w-40 hover:border-brand-blue">
                     Sort by Format
                 </button>
             </div>
             <button className="ml-auto flex items-center gap-2 text-brand-red font-medium text-sm hover:bg-red-50 px-2 py-1 rounded transition-colors">
                 Shortlisted Courses <PlusCircle size={16}/>
             </button>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allDisplayCourses.map((course, idx) => (
                <CourseCard key={course.id} course={course} onNavigate={onNavigate} showAddButton={true} isExploreMode={true} />
            ))}
         </div>
      </div>

      {/* Featured Courses */}
      <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
          <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-brand-blue">Featured Courses</h2>
              <p className="text-gray-500 mt-1">Curated pathways to Help you grow — Individually or with a cohort</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {FEATURED_COURSES.map(course => (
                 <CourseCard key={course.id} course={course} onNavigate={onNavigate} showAddButton={true} />
             ))}
          </div>
      </div>

    </div>
  );
};

interface CourseCardProps {
    course: Course;
    onNavigate: (page: PageState, id: string) => void;
    showAddButton?: boolean;
    isExploreMode?: boolean;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onNavigate, showAddButton, isExploreMode }) => {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden flex flex-col relative group hover:shadow-md transition-all">
            <div className="relative h-40">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                {course.progress === 100 && !isExploreMode && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-bold tracking-wider">
                        COMPLETED
                    </div>
                )}
            </div>
            
            {showAddButton && (
                <button className="absolute top-3 right-3 bg-white rounded-full p-1 text-gray-400 hover:text-brand-blue shadow-sm transition-colors z-10">
                    <PlusCircle size={20} />
                </button>
            )}

            <div className="p-4 flex-1 flex flex-col">
                {!isExploreMode && (
                    <>
                        <div className="flex justify-between text-xs font-bold text-gray-400 mb-1">
                        <span>{course.progress}%</span>
                        <span>100%</span>
                        </div>
                        <div className="w-full bg-red-100 h-2 rounded-full mb-2 relative overflow-hidden">
                           <div className="absolute left-0 top-0 h-full bg-brand-blue rounded-full transition-all duration-500" style={{width: `${course.progress}%`}}></div>
                        </div>
                        <div className="text-right text-xs font-bold text-brand-blue mb-2">{course.completedModules} / {course.totalModules}</div>
                    </>
                )}
                
                <div className="text-xs text-gray-500 font-semibold uppercase mt-1">{course.category}</div>
                <h4 className="font-bold text-lg text-gray-900 mb-2 line-clamp-1">{course.title}</h4>
                <p className="text-xs text-gray-500 mb-4 line-clamp-2">{course.shortDescription || "A little bit of explanation and description about the course."}</p>
                
                <div className="mt-auto flex items-center justify-between">
                    <button 
                        onClick={() => onNavigate('COURSE_DETAIL', course.id)}
                        className={`${isExploreMode ? 'bg-gray-500 hover:bg-brand-blue' : 'bg-gray-500 hover:bg-brand-blue'} text-white text-xs font-bold px-4 py-2 rounded transition-colors`}
                    >
                        {isExploreMode ? 'Continue Learning' : (course.progress > 0 ? 'Continue' : 'View Course')}
                    </button>
                    <div className="flex items-center gap-1 text-brand-red text-xs font-bold">
                        <Flag size={14} fill="currentColor" />
                        {course.level}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Courses;