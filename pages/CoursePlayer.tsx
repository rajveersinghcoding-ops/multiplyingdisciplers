import React, { useState } from 'react';
import { PageState, Course } from '../types';
import { Flag, Download, Link, Paperclip, Play, CheckCircle, Lock, UploadCloud } from 'lucide-react';

interface CoursePlayerProps {
  course: Course;
  onNavigate: (page: PageState) => void;
  onToggleVideo: (courseId: string, moduleId: number, videoId: string) => void;
  onSubmitProject: (courseId: string, moduleId: number) => void;
}

const CoursePlayer: React.FC<CoursePlayerProps> = ({ course, onNavigate, onToggleVideo, onSubmitProject }) => {
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const modules = course.modules || [];
  const currentModule = modules[activeModuleIdx];
  
  // Safety check if no modules
  if (!currentModule) {
      return <div>No modules found for this course.</div>
  }

  const handleDownload = (e: React.MouseEvent, title: string) => {
      e.preventDefault();
      // Mock download interaction
      const btn = e.currentTarget as HTMLButtonElement;
      const originalText = btn.innerHTML;
      btn.innerHTML = "Downloading...";
      btn.disabled = true;
      setTimeout(() => {
          btn.innerHTML = originalText;
          btn.disabled = false;
          alert(`Downloaded: ${title}`);
      }, 1500);
  };

  const handleProjectSubmit = () => {
      setIsSubmitting(true);
      setTimeout(() => {
          onSubmitProject(course.id, currentModule.id);
          setIsSubmitting(false);
          alert("Project submitted successfully!");
      }, 2000);
  };

  const allModulesCompleted = modules.every(m => m.videos.every(v => v.isCompleted));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-start">
         <div>
            <h1 className="text-3xl font-bold text-brand-blue">{course.title}</h1>
            <div className="flex items-center gap-2 text-sm font-bold text-brand-red mt-2">
                <Flag size={16} />
                Course Level: {course.level}
            </div>
         </div>
         
         {/* Quick Progress Indicator */}
         <div className="text-right">
             <div className="text-sm font-bold text-brand-blue">{course.progress}% Completed</div>
             <div className="w-32 h-2 bg-gray-200 rounded-full mt-1 overflow-hidden">
                 <div className="h-full bg-brand-red transition-all duration-500" style={{width: `${course.progress}%`}}></div>
             </div>
         </div>
      </div>

      {/* Current Module Info */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
         <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-brand-blue text-xl">Module-{currentModule.id} : {currentModule.title}</h2>
            <span className="bg-blue-50 text-brand-blue text-xs font-bold px-3 py-1 rounded-full border border-blue-100">
                {currentModule.videos.filter(v => v.isCompleted).length}/{currentModule.videos.length} Completed
            </span>
         </div>
         
         <div className="text-sm text-gray-500 space-y-1 mb-4">
            {currentModule.videos.map(v => (
                <div key={v.id} className="flex items-center gap-2">
                    {v.isCompleted ? <CheckCircle size={14} className="text-green-500" /> : <div className="w-3.5 h-3.5 rounded-full border border-gray-300"></div>}
                    <span>{v.title} - Duration: {v.duration}</span>
                </div>
            ))}
         </div>
         <hr className="my-4 border-gray-100"/>
         <h3 className="font-bold text-gray-800 mb-2">Details About this Module-{currentModule.id}</h3>
         <p className="text-sm text-gray-600">In this module I will teach you Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore.</p>
      </div>

      {/* Video List */}
      <div className="space-y-6">
         {currentModule.videos.map((video, idx) => (
             <div key={video.id} className={`bg-white p-6 rounded-lg shadow-sm border transition-all ${video.isCompleted ? 'border-green-200 bg-green-50/30' : 'border-gray-100'} flex flex-col lg:flex-row gap-6`}>
                 <div className="lg:w-1/2 bg-black rounded-lg h-64 flex items-center justify-center relative group cursor-pointer overflow-hidden">
                      <img src={`https://picsum.photos/600/400?random=${parseInt(course.id)*100 + currentModule.id*10 + idx}`} className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700" alt="Video Thumbnail" />
                      <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:bg-brand-red/80 transition-all">
                              <Play fill="white" className="text-white ml-1" size={32} />
                          </div>
                      </div>
                 </div>
                 <div className="flex-1 flex flex-col">
                      <div className="text-brand-red font-bold text-sm mb-1">Module-{currentModule.id}:</div>
                      <div className="text-brand-red font-bold text-lg mb-2">Video-{idx + 1} :</div>
                      <h4 className="text-xl font-bold text-brand-blue mb-4">{video.title}</h4>
                      <p className="text-sm text-gray-600 mb-6 flex-1">
                          In this video, we explore key concepts related to {video.title}. Lorem ipsum dolor sit amet.
                      </p>
                      <button 
                          onClick={() => onToggleVideo(course.id, currentModule.id, video.id)}
                          className={`self-start px-6 py-2 rounded text-sm font-bold transition-all flex items-center gap-2 ${
                              video.isCompleted 
                              ? 'bg-green-600 hover:bg-green-700 text-white shadow-md' 
                              : 'bg-brand-blue hover:bg-blue-900 text-white shadow'
                          }`}
                      >
                          {video.isCompleted ? (
                              <> <CheckCircle size={16}/> Completed </>
                          ) : (
                              "Mark as Completed"
                          )}
                      </button>
                 </div>
             </div>
         ))}
      </div>

      {/* Download Resources */}
      <div className="bg-brand-blue text-white p-8 rounded-lg">
          <h3 className="font-bold text-xl mb-6">Download Resources</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1, 2, 3].map(i => (
                  <div key={i} className="bg-white rounded p-4 text-gray-800 flex flex-col">
                      <h4 className="font-bold text-xs text-brand-blue mb-2">Resource {i}: Study Guide</h4>
                      <p className="text-xs text-gray-500 mb-4 flex-1">Detailed notes and discussion questions for Module {currentModule.id}.</p>
                      <button 
                        onClick={(e) => handleDownload(e, `Resource ${i}`)}
                        className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-brand-red transition-colors w-fit"
                      >
                          <Download size={14} /> Download the Pdf
                      </button>
                  </div>
              ))}
          </div>
      </div>

      {/* Submit Project */}
      <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 relative overflow-hidden">
          {currentModule.isProjectSubmitted && (
              <div className="absolute inset-0 bg-white/90 z-10 flex flex-col items-center justify-center text-center p-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
                      <CheckCircle size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">Project Submitted!</h3>
                  <p className="text-gray-500">Your submission for this module has been received.</p>
                  <button onClick={() => alert("Opening submission details...")} className="mt-4 text-brand-blue font-bold text-sm hover:underline">View Submission</button>
              </div>
          )}

          <h3 className="font-bold text-brand-blue text-xl mb-6">Submit your project</h3>
          <textarea 
             className="w-full border border-gray-200 rounded p-4 text-sm mb-2 focus:outline-none focus:border-brand-blue h-32 resize-none"
             placeholder="Write your submission context here..."
          ></textarea>
          <div className="text-right text-xs text-gray-400 mb-4">Max 500 words</div>
          
          <div className="flex flex-wrap gap-4 mb-6">
              <button className="border border-gray-300 rounded px-4 py-2 text-sm text-gray-600 flex items-center gap-2 hover:bg-gray-50 transition-colors">
                  <Paperclip size={16} /> Attach Document
              </button>
              <button className="border border-gray-300 rounded px-4 py-2 text-sm text-gray-600 flex items-center gap-2 hover:bg-gray-50 transition-colors">
                  <Link size={16} /> Add Link
              </button>
              <button className="border border-gray-300 rounded px-4 py-2 text-sm text-gray-600 flex items-center gap-2 hover:bg-gray-50 transition-colors">
                  <UploadCloud size={16} /> Cloud Storage
              </button>
               <button 
                  onClick={handleProjectSubmit}
                  disabled={isSubmitting}
                  className="bg-brand-red text-white px-6 py-2 rounded font-bold shadow hover:bg-red-600 ml-auto disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
               >
                  {isSubmitting ? 'Submitting...' : 'Submit Project'}
              </button>
          </div>
          <button className="text-xs font-bold text-brand-blue hover:underline">+ Add New Submission</button>
      </div>

      {/* Navigation / Certificate */}
      <div className="flex justify-between items-center pt-8 border-t border-gray-200">
          {activeModuleIdx > 0 ? (
               <button 
                 onClick={() => { setActiveModuleIdx(activeModuleIdx - 1); window.scrollTo(0,0); }}
                 className="text-gray-500 hover:text-brand-blue font-medium text-sm flex items-center gap-2"
               >
                   ← Previous Module
               </button>
          ) : ( <div></div> )}
          
          {activeModuleIdx < modules.length - 1 ? (
              <button 
                onClick={() => { setActiveModuleIdx(activeModuleIdx + 1); window.scrollTo(0,0); }}
                className="bg-brand-red text-white px-8 py-3 rounded font-bold shadow hover:bg-red-600 transition-transform hover:-translate-y-0.5"
              >
                  Next: Module-{modules[activeModuleIdx + 1].id}
              </button>
          ) : (
               <div className="flex flex-col sm:flex-row items-center gap-4">
                   {allModulesCompleted ? (
                        <>
                            <span className="font-bold text-brand-blue text-xl animate-pulse">🎉 Course Completed!</span>
                            <button className="bg-green-600 text-white px-6 py-3 rounded font-bold shadow-lg hover:bg-green-700 flex items-center gap-2 transition-all hover:scale-105">
                                <Download size={18} /> Download Certificate
                            </button>
                        </>
                   ) : (
                        <div className="flex items-center gap-3 text-gray-400 bg-gray-100 px-4 py-2 rounded">
                            <Lock size={16} />
                            <span className="text-sm font-medium">Complete all videos to unlock Certificate</span>
                        </div>
                   )}
               </div>
          )}
      </div>

    </div>
  );
};

export default CoursePlayer;