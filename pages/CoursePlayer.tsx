import React, { useState } from 'react';
import { PageState, Course } from '../types';
import { Flag, Download, Link, Paperclip, Play, CheckCircle, Lock, UploadCloud, Plus } from 'lucide-react';

interface CoursePlayerProps {
  course: Course;
  onNavigate: (page: PageState) => void;
  onToggleVideo: (courseId: string, moduleId: number, videoId: string) => void;
  onSubmitProject: (courseId: string, moduleId: number) => void;
}

// Helper component for smooth image loading
const ImageWithSkeleton = ({ src, className, alt }: { src: string, className: string, alt: string }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`relative ${className} bg-gray-200 overflow-hidden`}>
       {!loaded && (
         <div className="absolute inset-0 animate-pulse bg-gray-300 z-10" />
       )}
       <img 
         src={src} 
         alt={alt}
         className={`${className} ${loaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}
         onLoad={() => setLoaded(true)}
         loading="lazy"
       />
    </div>
  );
};

const CoursePlayer: React.FC<CoursePlayerProps> = ({ course, onNavigate, onToggleVideo, onSubmitProject }) => {
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionText, setSubmissionText] = useState("");

  const modules = course.modules || [];
  const currentModule = modules[activeModuleIdx];
  
  // Safety check if no modules
  if (!currentModule) {
      return <div>No modules found for this course.</div>
  }

  const handleDownload = (e: React.MouseEvent, title: string) => {
      e.preventDefault();
      const btn = e.currentTarget as HTMLButtonElement;
      const originalContent = btn.innerHTML;
      btn.innerText = "Downloading...";
      btn.disabled = true;
      
      // Reduced delay for snappier feel
      setTimeout(() => {
          btn.innerHTML = originalContent;
          btn.disabled = false;
          // Non-blocking notification
          const notification = document.createElement('div');
          notification.className = 'fixed bottom-4 right-4 bg-gray-800 text-white px-4 py-2 rounded shadow-lg z-50 animate-bounce';
          notification.innerText = `Downloaded: ${title}`;
          document.body.appendChild(notification);
          setTimeout(() => notification.remove(), 2000);
      }, 800);
  };

  const handleProjectSubmit = () => {
      if (!submissionText.trim()) {
          alert("Please write some context before submitting.");
          return;
      }
      setIsSubmitting(true);
      setTimeout(() => {
          onSubmitProject(course.id, currentModule.id);
          setIsSubmitting(false);
          setSubmissionText("");
      }, 1000);
  };

  const handlePlaceholderClick = (action: string) => {
      alert(`${action} functionality would open a file picker or modal here.`);
  };

  const allModulesCompleted = modules.every(m => m.videos.every(v => v.isCompleted));

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-4">
         <div>
            <h1 className="text-2xl md:text-3xl font-bold text-brand-blue">{course.title}</h1>
            <div className="flex items-center gap-2 text-sm font-bold text-brand-red mt-2">
                <Flag size={16} />
                Course Level: {course.level}
            </div>
         </div>
         
         {/* Quick Progress Indicator */}
         <div className="w-full md:w-auto text-right">
             <div className="text-sm font-bold text-brand-blue">{course.progress}% Completed</div>
             <div className="w-full md:w-48 h-3 bg-gray-200 rounded-full mt-1 overflow-hidden border border-gray-100">
                 <div className="h-full bg-brand-red transition-all duration-700 ease-out" style={{width: `${course.progress}%`}}></div>
             </div>
         </div>
      </div>

      {/* Current Module Info */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
         <div className="flex flex-wrap justify-between items-center mb-4 gap-2">
            <h2 className="font-bold text-brand-blue text-xl">Module-{currentModule.id} : {currentModule.title}</h2>
            <span className="bg-blue-50 text-brand-blue text-xs font-bold px-3 py-1 rounded-full border border-blue-100 whitespace-nowrap">
                {currentModule.videos.filter(v => v.isCompleted).length} / {currentModule.videos.length} Completed
            </span>
         </div>
         
         <div className="text-sm text-gray-500 space-y-2 mb-4">
            {currentModule.videos.map(v => (
                <div key={v.id} className="flex items-center gap-2">
                    {v.isCompleted ? (
                        <CheckCircle size={16} className="text-green-500 shrink-0" />
                    ) : (
                        <div className="w-4 h-4 rounded-full border-2 border-gray-300 shrink-0"></div>
                    )}
                    <span className={v.isCompleted ? "text-gray-400 line-through" : "text-gray-700"}>
                        {v.title} - Duration: {v.duration}
                    </span>
                </div>
            ))}
         </div>
         <hr className="my-4 border-gray-100"/>
         <h3 className="font-bold text-gray-800 mb-2">Details About this Module-{currentModule.id}</h3>
         <p className="text-sm text-gray-600 leading-relaxed">
             In this module, we will cover the essential aspects of the topic. You will engage with video content designed to equip you with practical skills. Please ensure you watch all videos to mark the module as complete.
         </p>
      </div>

      {/* Video List */}
      <div className="space-y-6">
         {currentModule.videos.map((video, idx) => (
             <div key={video.id} className={`bg-white p-6 rounded-lg shadow-sm border transition-all duration-300 ${video.isCompleted ? 'border-green-200 bg-green-50/30' : 'border-gray-100 hover:border-blue-200'} flex flex-col lg:flex-row gap-6`}>
                 <div className="lg:w-1/2 bg-black rounded-lg h-64 flex items-center justify-center relative group cursor-pointer overflow-hidden shadow-inner">
                      <ImageWithSkeleton 
                          src={`https://picsum.photos/800/450?random=${parseInt(course.id)*100 + currentModule.id*10 + idx}`} 
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700"
                          alt={video.title}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:bg-brand-red/90 transition-all duration-300 group-hover:scale-110">
                              <Play fill="white" className="text-white ml-1" size={32} />
                          </div>
                      </div>
                 </div>
                 <div className="flex-1 flex flex-col">
                      <div className="flex items-center justify-between">
                        <div>
                            <div className="text-brand-red font-bold text-xs uppercase tracking-wide mb-1">Module-{currentModule.id}</div>
                            <div className="text-brand-red font-bold text-lg mb-2">Video-{idx + 1}</div>
                        </div>
                        {video.isCompleted && <span className="text-green-600 font-bold text-xs bg-green-100 px-2 py-1 rounded">WATCHED</span>}
                      </div>
                      
                      <h4 className="text-xl font-bold text-brand-blue mb-3">{video.title}</h4>
                      <p className="text-sm text-gray-600 mb-6 flex-1 leading-relaxed">
                          This video segment covers critical components of {video.title}. Watch carefully to understand the core principles discussed.
                      </p>
                      <button 
                          onClick={() => onToggleVideo(course.id, currentModule.id, video.id)}
                          className={`self-start px-6 py-3 rounded-md text-sm font-bold transition-all flex items-center gap-2 shadow-sm active:scale-95 ${
                              video.isCompleted 
                              ? 'bg-white border-2 border-green-500 text-green-600 hover:bg-green-50' 
                              : 'bg-brand-blue hover:bg-blue-900 text-white hover:shadow-md'
                          }`}
                      >
                          {video.isCompleted ? (
                              <> <CheckCircle size={18} fill="currentColor" className="text-green-100" /> Completed </>
                          ) : (
                              <> <div className="w-4 h-4 rounded-full border-2 border-white/50 mr-1"></div> Mark as Completed </>
                          )}
                      </button>
                 </div>
             </div>
         ))}
      </div>

      {/* Download Resources */}
      <div className="bg-brand-blue text-white p-8 rounded-lg shadow-lg">
          <h3 className="font-bold text-xl mb-6 flex items-center gap-2"><Download size={24}/> Download Resources</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1, 2, 3].map(i => (
                  <div key={i} className="bg-white rounded p-5 text-gray-800 flex flex-col shadow-md hover:shadow-lg transition-shadow">
                      <h4 className="font-bold text-xs text-brand-blue mb-2 uppercase">Resource {i}</h4>
                      <h5 className="font-bold text-sm text-gray-900 mb-1">Study Guide & Notes</h5>
                      <p className="text-xs text-gray-500 mb-4 flex-1">Supplementary materials for Module {currentModule.id}.</p>
                      <button 
                        onClick={(e) => handleDownload(e, `Resource ${i}`)}
                        className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-brand-red transition-colors w-fit mt-auto"
                      >
                          <Download size={14} /> Download PDF
                      </button>
                  </div>
              ))}
          </div>
      </div>

      {/* Submit Project */}
      <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 relative overflow-hidden">
          {currentModule.isProjectSubmitted && (
              <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-center p-8 animate-in fade-in duration-500">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4 shadow-sm">
                      <CheckCircle size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Project Submitted!</h3>
                  <p className="text-gray-500 max-w-md">Your submission for "Module-{currentModule.id}" has been received successfully. Our mentors will review it shortly.</p>
                  <button onClick={() => alert("This would open a read-only view of your submission.")} className="mt-6 text-brand-blue font-bold text-sm hover:underline">View My Submission</button>
              </div>
          )}

          <h3 className="font-bold text-brand-blue text-xl mb-6">Submit your project</h3>
          <textarea 
             className="w-full border border-gray-200 rounded-lg p-4 text-sm mb-2 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue h-32 resize-none transition-all"
             placeholder="Write your submission context here..."
             value={submissionText}
             onChange={(e) => setSubmissionText(e.target.value)}
          ></textarea>
          <div className="flex justify-between text-xs text-gray-400 mb-4">
              <span>Markdown supported</span>
              <span>{submissionText.length}/500 chars</span>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button onClick={() => handlePlaceholderClick('Attach Document')} className="border border-gray-300 rounded px-4 py-2.5 text-sm text-gray-600 flex items-center justify-center gap-2 hover:bg-gray-50 hover:border-brand-blue transition-all">
                  <Paperclip size={16} /> Attach Document
              </button>
              <button onClick={() => handlePlaceholderClick('Add Link')} className="border border-gray-300 rounded px-4 py-2.5 text-sm text-gray-600 flex items-center justify-center gap-2 hover:bg-gray-50 hover:border-brand-blue transition-all">
                  <Link size={16} /> Add Link
              </button>
              <button onClick={() => handlePlaceholderClick('Cloud Storage')} className="border border-gray-300 rounded px-4 py-2.5 text-sm text-gray-600 flex items-center justify-center gap-2 hover:bg-gray-50 hover:border-brand-blue transition-all">
                  <UploadCloud size={16} /> Cloud Storage
              </button>
               <button 
                  onClick={handleProjectSubmit}
                  disabled={isSubmitting}
                  className="bg-brand-red text-white px-8 py-2.5 rounded font-bold shadow hover:bg-red-600 sm:ml-auto disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 min-w-[160px]"
               >
                  {isSubmitting ? (
                      <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Submitting...</>
                  ) : (
                      'Submit Project'
                  )}
              </button>
          </div>
          <button onClick={() => handlePlaceholderClick('Add New Submission')} className="text-xs font-bold text-brand-blue hover:underline flex items-center gap-1">
              <Plus size={14}/> Add New Submission
          </button>
      </div>

      {/* Navigation / Certificate */}
      <div className="sticky bottom-0 bg-white/90 backdrop-blur border-t border-gray-200 p-4 -mx-4 md:-mx-8 md:px-8 flex justify-between items-center shadow-lg transform transition-transform">
          {activeModuleIdx > 0 ? (
               <button 
                 onClick={() => { setActiveModuleIdx(activeModuleIdx - 1); window.scrollTo(0,0); }}
                 className="text-gray-500 hover:text-brand-blue font-bold text-sm flex items-center gap-2 px-4 py-2 rounded hover:bg-gray-100"
               >
                   ← Previous Module
               </button>
          ) : ( <div></div> )}
          
          {activeModuleIdx < modules.length - 1 ? (
              <button 
                onClick={() => { setActiveModuleIdx(activeModuleIdx + 1); window.scrollTo(0,0); }}
                className="bg-brand-red text-white px-6 py-3 rounded font-bold shadow hover:bg-red-600 transition-transform hover:-translate-y-0.5 hover:shadow-lg"
              >
                  Next: Module-{modules[activeModuleIdx + 1].id} →
              </button>
          ) : (
               <div className="flex flex-col sm:flex-row items-center gap-4">
                   {allModulesCompleted ? (
                        <>
                            <span className="font-bold text-brand-blue hidden sm:inline animate-pulse">🎉 Course Completed!</span>
                            <button className="bg-green-600 text-white px-6 py-3 rounded font-bold shadow-lg hover:bg-green-700 flex items-center gap-2 transition-all hover:scale-105 ring-4 ring-green-100">
                                <Download size={18} /> Download Certificate
                            </button>
                        </>
                   ) : (
                        <div className="flex items-center gap-3 text-gray-400 bg-gray-100 px-4 py-2 rounded border border-gray-200">
                            <Lock size={16} />
                            <span className="text-xs font-bold uppercase tracking-wide">Finish all videos to unlock Certificate</span>
                        </div>
                   )}
               </div>
          )}
      </div>

    </div>
  );
};

export default CoursePlayer;