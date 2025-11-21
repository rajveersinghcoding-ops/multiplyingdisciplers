import React from 'react';

const Sessions: React.FC = () => {
  return (
    <div className="space-y-8">
       <h2 className="text-3xl font-bold text-brand-blue">Sessions</h2>
       
       {/* Cohort Sessions */}
       <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
           <h3 className="font-bold text-brand-blue text-lg mb-4">My Cohort Sessions</h3>
           <div className="space-y-4">
                <SessionItem date="Sept 25, 10:00 AM" title="Coaching Session" action="View" />
                <SessionItem date="Sept 28, 6:00 PM" title="Group Discussion: Gospel of John" action="View" />
                <SessionItem date="Oct 2, 4:00 PM" title="Live Q&A" action="Join" />
           </div>
       </div>

       {/* Personal Coaching */}
       <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
           <h3 className="font-bold text-brand-blue text-lg mb-4">My Personal Coaching Sessions</h3>
           <div className="space-y-4">
                <SessionItem date="Sept 25, 10:00 AM" title="Coaching Session" action="View" />
                <SessionItem date="Sept 28, 6:00 PM" title="Group Discussion: Gospel of John" action="View" />
                <SessionItem date="Oct 2, 4:00 PM" title="Live Q&A" action="Join" />
           </div>
       </div>
    </div>
  );
};

const SessionItem = ({ date, title, action }: { date: string, title: string, action: string }) => (
    <div className="flex justify-between items-center text-sm py-2 border-b border-gray-50 last:border-0">
        <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-brand-blue rounded-full shrink-0"></div>
            <span className="text-gray-700 font-medium">{date} - <span className="font-normal text-gray-600">{title}</span></span>
        </div>
        <button className="text-brand-red font-bold hover:underline px-2">{action}</button>
    </div>
);

export default Sessions;