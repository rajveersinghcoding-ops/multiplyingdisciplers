import React from 'react';
import { PageState, Course } from '../types';
import { Flag, Clock, Users, PlayCircle } from 'lucide-react';

interface CourseDetailProps {
  course: Course;
  onNavigate: (page: PageState, id: string) => void;
}

const CourseDetail: React.FC<CourseDetailProps> = ({ course, onNavigate }) => {
  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm font-bold text-brand-red mb-4">
          <Flag size={16} />
          {course.level}
      </div>

      {/* Banner Section */}
      <div className="flex flex-col lg:flex-row gap-8 bg-white p-8 rounded-lg shadow-sm border border-gray-100">
          <div className="flex-1 space-y-6">
             <h1 className="text-4xl font-bold text-brand-blue">{course.title}</h1>
             <h3 className="text-xl text-gray-600 font-medium">{course.category} | {course.instructor || 'Instructor Name'}</h3>
             <p className="text-gray-500 leading-relaxed">
                 {course.shortDescription} Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.
             </p>
             <button 
                onClick={() => onNavigate('COURSE_PLAYER', course.id)}
                className="bg-brand-red text-white px-8 py-3 rounded font-bold shadow-lg hover:bg-red-600 transition-all"
             >
                 {course.progress > 0 ? 'Continue Course' : 'Get Started'}
             </button>
          </div>
          <div className="lg:w-1/3">
              <img src={course.image} alt="Course" className="rounded-lg shadow-md w-full object-cover h-64" />
          </div>
      </div>

      {/* Details Grid */}
      <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
          <h3 className="font-bold text-brand-blue text-xl mb-6">Details About the Course</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700 mb-6">
              <div className="flex gap-2"><strong>• Course Instructor:</strong> {course.instructor || 'Person Name'}</div>
              <div className="flex gap-2"><strong>• Format:</strong> Self Paced + Cohort Sessions</div>
              <div className="flex gap-2"><strong>• Duration:</strong> {course.duration || '6 Weeks'}</div>
              <div className="flex gap-2"><strong>• Certificate:</strong> Available</div>
              <div className="flex gap-2"><strong>• Progress:</strong> {course.progress}%</div>
          </div>
          <p className="text-sm text-gray-500">
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.
          </p>
      </div>

      {/* What you will learn (Modules) */}
      <div className="space-y-6">
          <h3 className="font-bold text-brand-blue text-xl">What you will learn?</h3>
          <div className="text-sm text-gray-500 mb-4">1 Introduction | {course.totalModules} Modules</div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Intro Module Mockup */}
              <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 group cursor-pointer hover:shadow-md transition-shadow" onClick={() => onNavigate('COURSE_PLAYER', course.id)}>
                  <div className="h-40 bg-gray-200 relative">
                       <img src={`https://picsum.photos/400/200?random=${parseInt(course.id) * 100}`} className="w-full h-full object-cover opacity-90" alt="Intro"/>
                       <div className="absolute inset-0 flex items-center justify-center">
                          <PlayCircle size={48} className="text-white opacity-80 group-hover:opacity-100 transition-opacity" />
                       </div>
                  </div>
                  <div className="p-4">
                      <h4 className="font-bold text-gray-800 text-sm mb-1">Introduction: About the Course Contents</h4>
                      <p className="text-xs text-gray-400">1 Video | Duration: 12 Minutes</p>
                  </div>
              </div>

              {course.modules?.map((mod, idx) => (
                  <div key={mod.id} className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 group cursor-pointer hover:shadow-md transition-shadow" onClick={() => onNavigate('COURSE_PLAYER', course.id)}>
                    <div className="h-40 bg-gray-200 relative">
                         <img src={`https://picsum.photos/400/200?random=${parseInt(course.id) * 100 + idx + 1}`} className="w-full h-full object-cover opacity-90" alt={`Module ${mod.id}`}/>
                         <div className="absolute inset-0 flex items-center justify-center">
                             <PlayCircle size={48} className="text-white opacity-80 group-hover:opacity-100 transition-opacity" />
                         </div>
                         {mod.videos.every(v => v.isCompleted) && (
                             <div className="absolute top-2 right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">DONE</div>
                         )}
                    </div>
                    <div className="p-4">
                        <h4 className="font-bold text-gray-800 text-sm mb-1">Module-{mod.id}: {mod.title}</h4>
                        <p className="text-xs text-gray-400">{mod.videos.length} Videos | Duration: 45 Minutes</p>
                    </div>
                </div>
              ))}
          </div>
      </div>

      {/* Testimonials */}
      <div className="bg-brand-blue text-white p-8 rounded-lg">
          <h3 className="font-bold text-xl mb-6">What leaders say about this course</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 p-4 rounded backdrop-blur-sm">
                  <p className="italic text-sm mb-4">"Our small groups have grown deeper, the cohort structure saved us months of prep."</p>
                  <div className="font-bold text-xs opacity-75">— Pastor Elena, Grace Fellowship</div>
              </div>
              <div className="bg-white/10 p-4 rounded backdrop-blur-sm">
                  <p className="italic text-sm mb-4">"I finished the Foundations track and felt equipped for teaching our youth group."</p>
                  <div className="font-bold text-xs opacity-75">— Marcus, learner</div>
              </div>
               <div className="bg-white/10 p-4 rounded backdrop-blur-sm">
                  <p className="italic text-sm mb-4">"The Moodle compatibility made migration smooth."</p>
                  <div className="font-bold text-xs opacity-75">— Admin, Community Church</div>
              </div>
          </div>
      </div>

       {/* Course Content List */}
       <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
           <h3 className="font-bold text-brand-blue text-lg mb-4">Course Contents</h3>
           <div className="space-y-2">
               <div className="p-3 bg-gray-50 rounded border border-gray-100">
                   <div className="font-bold text-sm text-gray-800">Introduction</div>
                   <div className="text-xs text-gray-500 mt-1">• About the course contents - Duration: 12 Minutes</div>
               </div>
               {course.modules?.map(mod => (
                   <div key={mod.id} className="p-3 bg-gray-50 rounded border border-gray-100">
                       <div className="font-bold text-sm text-gray-800 flex justify-between">
                           <span>Module-{mod.id} : {mod.title}</span>
                           {mod.videos.every(v => v.isCompleted) && <span className="text-green-600 text-xs">Completed</span>}
                       </div>
                       <div className="text-xs text-gray-500 mt-1 space-y-1">
                           {mod.videos.map(v => (
                               <div key={v.id} className="flex items-center gap-2">
                                   <span>• {v.title} - Duration: {v.duration}</span>
                                   {v.isCompleted && <span className="text-brand-red">✓</span>}
                               </div>
                           ))}
                       </div>
                   </div>
               ))}
           </div>
       </div>

    </div>
  );
};

export default CourseDetail;