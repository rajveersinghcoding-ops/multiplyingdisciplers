import React from 'react';
import { PageState, User, Course } from '../types';
import { Flag } from 'lucide-react';

interface DashboardProps {
  onNavigate: (page: PageState, courseId?: string) => void;
  user: User;
  courses: Course[];
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate, user, courses }) => {
  
  const completedCoursesCount = courses.filter(c => c.progress === 100).length;
  const inProgressCourses = courses.filter(c => c.progress < 100 && c.progress > 0);
  // Fallback if no in-progress courses, show all for demo
  const displayCourses = inProgressCourses.length > 0 ? inProgressCourses : courses.slice(0, 3);

  return (
    <div className="space-y-8">
      
      <div className="flex items-center justify-between">
         <h2 className="text-3xl font-bold text-brand-blue">Overview</h2>
         <div className="text-xl font-medium text-brand-red">Welcome Back, {user.name}</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Progress Overview */}
         <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-brand-blue text-lg mb-4">Progress Overview</h3>
            <div className="bg-gray-50 p-4 rounded border border-gray-100 flex justify-between items-center">
               <span className="text-gray-600 text-sm">Joined Courses Completed</span>
               <span className="font-bold text-gray-800">{completedCoursesCount} / {courses.length}</span>
            </div>
         </div>

         {/* Next Cohort Session */}
         <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 lg:col-span-2">
            <h3 className="font-bold text-brand-blue text-lg mb-4">Next Cohort Session</h3>
            <div className="space-y-2">
               <div className="flex justify-between items-center p-3 hover:bg-gray-50 rounded transition-colors">
                  <span className="text-gray-700">Intro to Gospel of John | Dr. Smith</span>
                  <span className="text-gray-500 font-medium">Oct-20</span>
               </div>
               <div className="h-px bg-gray-100"></div>
               <div className="flex justify-between items-center p-3 hover:bg-gray-50 rounded transition-colors">
                  <span className="text-gray-700">Discipleship Foundations | Pastor James</span>
                  <span className="text-gray-500 font-medium">Oct-22</span>
               </div>
            </div>
         </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
         <h3 className="font-bold text-brand-blue text-lg mb-4">Recent Activity</h3>
         <div className="space-y-4">
            <div className="flex items-start gap-3">
               <div className="mt-1 w-3 h-3 rounded-full bg-brand-blue shrink-0"></div>
               <p className="text-gray-600 text-sm">Completed lesson 2 in Intro to the Gospel of John</p>
            </div>
            <div className="flex items-start gap-3">
               <div className="mt-1 w-3 h-3 rounded-full bg-brand-blue shrink-0"></div>
               <p className="text-gray-600 text-sm">Booked Cohort Session for September 20</p>
            </div>
            <div className="flex items-start gap-3">
               <div className="mt-1 w-3 h-3 rounded-full bg-brand-blue shrink-0"></div>
               <p className="text-gray-600 text-sm">Posted in Faith and Community forum</p>
            </div>
         </div>
      </div>

      {/* Level Reached */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 overflow-hidden">
         <h3 className="font-bold text-brand-blue text-lg mb-6">Level Reached</h3>
         <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
             {['Explorer', 'Practitioner', 'Multiplier', 'Catalyst', 'Movement Leader'].map((level, idx) => (
                <div key={level} className={`flex items-center gap-2 ${idx < 3 ? 'text-brand-blue' : 'text-gray-300'}`}>
                   <Flag fill="currentColor" className={idx < 3 ? 'text-brand-red' : 'text-gray-200'} size={20} />
                   <span className="font-semibold text-sm">{level}</span>
                </div>
             ))}
         </div>
      </div>
      
      {/* Courses Completed Stats */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
         <h3 className="font-bold text-brand-blue text-lg mb-4">Courses Completed</h3>
         <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
             {[
               {l: 'Explorer', c: 2}, 
               {l: 'Practitioner', c: 2}, 
               {l: 'Multiplier', c: 1}, 
               {l: 'Catalyst', c: 0}, 
               {l: 'Movement Leader', c: 0}
              ].map((item) => (
                <div key={item.l}>
                   <div className="flex items-center justify-center gap-1 mb-2">
                      <Flag size={16} className="text-brand-red" fill="currentColor"/>
                      <span className="text-xs font-bold text-gray-600">{item.l}</span>
                   </div>
                   <div className="text-2xl font-bold text-gray-800">{item.c}</div>
                </div>
             ))}
         </div>
      </div>

      {/* My Courses In Progress */}
      <div>
         <div className="flex justify-between items-end mb-4">
            <h3 className="font-bold text-brand-blue text-xl">My Courses In Progress</h3>
            <button onClick={() => onNavigate('COURSES')} className="text-sm text-gray-500 hover:text-brand-red">View All</button>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayCourses.map(course => (
               <div key={course.id} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden flex flex-col transition-all hover:shadow-md">
                  <div className="relative h-40">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                    {course.progress === 100 && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-bold tracking-wider">
                            COMPLETED
                        </div>
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                     <div className="flex justify-between text-xs font-bold text-gray-400 mb-1">
                        <span>{course.progress}%</span>
                        <span>100%</span>
                     </div>
                     {/* Progress Bar */}
                     <div className="w-full bg-red-100 h-2 rounded-full mb-2 relative overflow-hidden">
                        <div className="absolute left-0 top-0 h-full bg-brand-blue rounded-full transition-all duration-500" style={{width: `${course.progress}%`}}></div>
                     </div>
                     
                     <div className="text-right text-xs font-bold text-brand-blue mb-2">{course.completedModules} / {course.totalModules} Modules</div>
                     
                     <div className="text-xs text-gray-500 font-semibold uppercase">{course.category}</div>
                     <h4 className="font-bold text-lg text-gray-900 mb-2 line-clamp-1">{course.title}</h4>
                     <p className="text-xs text-gray-500 mb-4 line-clamp-2">{course.shortDescription || "A little bit of explanation and description about the course."}</p>
                     
                     <div className="mt-auto flex items-center justify-between">
                        <button 
                          onClick={() => onNavigate('COURSE_DETAIL', course.id)}
                          className="bg-gray-500 hover:bg-brand-blue text-white text-xs font-bold px-4 py-2 rounded transition-colors"
                        >
                           {course.progress > 0 ? 'Continue' : 'View Course'}
                        </button>
                        <div className="flex items-center gap-1 text-brand-red text-xs font-bold">
                           <Flag size={14} fill="currentColor" />
                           {course.level}
                        </div>
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </div>

      {/* My Cohort Sessions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
             <h3 className="font-bold text-brand-blue text-lg mb-4">My Cohort Sessions</h3>
             <div className="space-y-4">
                 <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-brand-blue rounded-full"></div>
                        <span className="text-gray-700">Sept 25, 10:00 AM - Coaching Session</span>
                    </div>
                    <button className="text-brand-red font-bold hover:underline">View</button>
                 </div>
                 <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-brand-blue rounded-full"></div>
                        <span className="text-gray-700">Sept 28, 6:00 PM - Group Discussion: Gospel of John</span>
                    </div>
                    <button className="text-brand-red font-bold hover:underline">View</button>
                 </div>
                 <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-brand-blue rounded-full"></div>
                        <span className="text-gray-700">Oct 2, 4:00 PM - Live Q&A</span>
                    </div>
                    <button className="text-brand-red font-bold hover:underline">Join</button>
                 </div>
             </div>
          </div>

          {/* My Personal Coaching Sessions */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
             <h3 className="font-bold text-brand-blue text-lg mb-4">My Personal Coaching Sessions</h3>
             <div className="space-y-4">
                 <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-brand-blue rounded-full"></div>
                        <span className="text-gray-700">Sept 25, 10:00 AM - Coaching Session</span>
                    </div>
                    <button className="text-brand-red font-bold hover:underline">View</button>
                 </div>
                 <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-brand-blue rounded-full"></div>
                        <span className="text-gray-700">Sept 28, 6:00 PM - Group Discussion: Gospel of John</span>
                    </div>
                    <button className="text-brand-red font-bold hover:underline">View</button>
                 </div>
                 <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-brand-blue rounded-full"></div>
                        <span className="text-gray-700">Oct 2, 4:00 PM - Live Q&A</span>
                    </div>
                    <button className="text-brand-red font-bold hover:underline">Join</button>
                 </div>
             </div>
          </div>
      </div>

    </div>
  );
};

export default Dashboard;