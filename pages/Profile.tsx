import React from 'react';
import { User } from '../types';
import { Flag, Download } from 'lucide-react';

interface ProfileProps {
  user: User;
}

const Profile: React.FC<ProfileProps> = ({ user }) => {
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-brand-blue">My Profile</h2>

      {/* User Bio Card */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6 items-start">
         <img src={user.avatar} alt={user.name} className="w-32 h-32 rounded object-cover shrink-0" />
         <div className="flex-1">
             <h3 className="text-xl font-bold text-brand-blue mb-2">{user.name}</h3>
             <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-brand-blue rounded-full"></div>
                <p className="text-sm text-gray-600">User Bio: {user.bio}</p>
             </div>
             <div className="flex items-center gap-2 text-brand-red font-semibold text-sm">
                 <Flag size={16} fill="currentColor"/>
                 Level - {user.level}
             </div>
             
             <div className="mt-6 text-sm text-gray-500 space-y-2">
                 <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.</p>
                 <p>Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.</p>
             </div>
         </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         <StatCard number="5" label="Courses Enrolled" />
         <StatCard number="2" label="Certificates Earned" />
         <StatCard number="12" label="Community Posts" />
         <StatCard number="3" label="Sessions Booked" />
      </div>

      {/* Certificates */}
      <div>
         <h3 className="text-xl font-bold text-brand-blue mb-4">Certificates</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             <CertificateCard />
             <CertificateCard />
             <CertificateCard />
         </div>
      </div>
    </div>
  );
};

const StatCard = ({ number, label }: { number: string, label: string }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 text-center flex flex-col justify-center items-center h-32">
        <div className="text-3xl font-bold text-brand-blue mb-1">{number}</div>
        <div className="text-xs text-gray-500 font-medium">{label}</div>
    </div>
);

const CertificateCard = () => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 text-center flex flex-col items-center">
        <h4 className="text-lg font-bold text-brand-blue mb-1">Certificate</h4>
        <p className="text-sm text-gray-500 mb-6">Course Name and Level</p>
        <button className="bg-brand-red text-white px-4 py-2 rounded text-sm font-bold flex items-center gap-2 hover:bg-red-600 transition">
            <Download size={16} />
            Download Certificate
        </button>
    </div>
);

export default Profile;