import React, { useState } from 'react';
import { User } from '../types';
import { Check, User as UserIcon, CreditCard, Bell, Lock, ArrowLeft } from 'lucide-react';

interface SettingsProps {
  user: User;
  onLogout: () => void;
}

type SettingsTab = 'PROFILE' | 'ACCOUNT' | 'PREFERENCES' | 'SUBSCRIPTIONS';

const Settings: React.FC<SettingsProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('PROFILE');
  const [billingEditMode, setBillingEditMode] = useState(false);

  // Billing Edit Mock View
  if (billingEditMode) {
      return (
          <div className="space-y-6">
             <div className="flex items-center gap-4">
                 <button onClick={() => setBillingEditMode(false)} className="p-2 hover:bg-gray-200 rounded-full"><ArrowLeft /></button>
                 <h2 className="text-3xl font-bold text-brand-blue">Billing Information</h2>
             </div>
             <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 max-w-3xl">
                 <form className="space-y-4">
                     <div><label className="block text-sm text-gray-600 mb-1">Full Name</label><input type="text" className="w-full border p-2 rounded" defaultValue={user.name}/></div>
                     <div><label className="block text-sm text-gray-600 mb-1">Country</label>
                        <select className="w-full border p-2 rounded"><option>United States</option></select>
                     </div>
                     <div><label className="block text-sm text-gray-600 mb-1">Address Line-1</label><input type="text" className="w-full border p-2 rounded" placeholder="Street address"/></div>
                     <div className="grid grid-cols-2 gap-4">
                        <div><label className="block text-sm text-gray-600 mb-1">State</label><input type="text" className="w-full border p-2 rounded"/></div>
                        <div><label className="block text-sm text-gray-600 mb-1">City</label><input type="text" className="w-full border p-2 rounded"/></div>
                     </div>
                     <div className="flex gap-4 mt-6">
                         <button type="button" onClick={() => setBillingEditMode(false)} className="bg-brand-red text-white px-6 py-2 rounded font-bold">Save Changes</button>
                         <button type="button" onClick={() => setBillingEditMode(false)} className="border border-gray-300 text-gray-600 px-6 py-2 rounded font-bold">Cancel</button>
                     </div>
                 </form>
             </div>
          </div>
      )
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-brand-blue">Settings</h2>
      
      {/* Tab Nav */}
      <div className="flex gap-8 border-b border-gray-200 text-sm font-medium text-gray-500">
          <button onClick={() => setActiveTab('PROFILE')} className={`pb-2 ${activeTab === 'PROFILE' ? 'text-brand-red border-b-2 border-brand-red' : 'hover:text-gray-800'}`}>Profile</button>
          <button onClick={() => setActiveTab('ACCOUNT')} className={`pb-2 ${activeTab === 'ACCOUNT' ? 'text-brand-red border-b-2 border-brand-red' : 'hover:text-gray-800'}`}>Account</button>
          <button onClick={() => setActiveTab('PREFERENCES')} className={`pb-2 ${activeTab === 'PREFERENCES' ? 'text-brand-red border-b-2 border-brand-red' : 'hover:text-gray-800'}`}>Preferences</button>
          <button onClick={() => setActiveTab('SUBSCRIPTIONS')} className={`pb-2 ${activeTab === 'SUBSCRIPTIONS' ? 'text-brand-red border-b-2 border-brand-red' : 'hover:text-gray-800'}`}>Subscriptions</button>
      </div>

      {/* Content Area */}
      <div className="py-4">
          {activeTab === 'PROFILE' && <ProfileSettings user={user} />}
          {activeTab === 'ACCOUNT' && <AccountSettings user={user} />}
          {activeTab === 'PREFERENCES' && <PreferencesSettings />}
          {activeTab === 'SUBSCRIPTIONS' && <SubscriptionSettings onEditBilling={() => setBillingEditMode(true)} />}
      </div>
    </div>
  );
};

const ProfileSettings = ({ user }: { user: User }) => (
    <div className="max-w-2xl space-y-6">
        <h3 className="text-xl font-bold text-brand-blue">Profile Settings</h3>
        <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center">
                 <UserIcon size={40} className="text-gray-400" />
            </div>
            <button className="bg-brand-red text-white text-sm px-4 py-2 rounded font-medium">Edit Profile Image</button>
        </div>
        
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">User Name</label>
                <input type="text" className="w-full border border-gray-300 rounded p-2" defaultValue={user.name} />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Level</label>
                <select className="w-full border border-gray-300 rounded p-2" defaultValue={user.level}>
                    <option>Explorer</option>
                    <option>Practitioner</option>
                    <option>Multiplier</option>
                    <option>Catalyst</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">User / Learner Bio</label>
                <textarea className="w-full border border-gray-300 rounded p-2 h-24" defaultValue={user.bio}></textarea>
            </div>
            <button className="bg-brand-red text-white px-6 py-2 rounded font-bold shadow hover:bg-red-600">Save Changes</button>
        </div>
    </div>
);

const AccountSettings = ({ user }: { user: User }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
            <h3 className="text-xl font-bold text-brand-blue">Account Details</h3>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input type="text" className="w-full border border-gray-300 rounded p-2" defaultValue={user.name} />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" className="w-full border border-gray-300 rounded p-2" defaultValue={user.email} />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mobile No. (Optional)</label>
                <input type="tel" className="w-full border border-gray-300 rounded p-2" placeholder="0000-000-000" />
            </div>
            <button className="bg-brand-red text-white px-6 py-2 rounded font-bold shadow hover:bg-red-600">Save Changes</button>
        </div>
        
        <div className="space-y-4">
             <h3 className="text-xl font-bold text-brand-blue">Password & Security</h3>
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                <input type="password" className="w-full border border-gray-300 rounded p-2" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                <input type="password" className="w-full border border-gray-300 rounded p-2" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                <input type="password" className="w-full border border-gray-300 rounded p-2" />
            </div>
             <button className="bg-brand-red text-white px-6 py-2 rounded font-bold shadow hover:bg-red-600">Save Changes</button>
        </div>
    </div>
);

const PreferencesSettings = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
            <h3 className="text-xl font-bold text-brand-blue">Notifications Preferences</h3>
            <div className="flex items-center gap-3 p-3 bg-white rounded border border-gray-100">
                <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-gray-500"><Check size={16}/></div>
                <span className="text-gray-700">Email Updates</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white rounded border border-gray-100">
                <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-gray-500"><Check size={16}/></div>
                <span className="text-gray-700">Course Reminders</span>
            </div>
            <button className="bg-brand-red text-white px-6 py-2 rounded font-bold shadow hover:bg-red-600">Save Preferences</button>
        </div>
        <div className="space-y-4">
            <h3 className="text-xl font-bold text-brand-blue">Privacy Settings</h3>
             <div className="flex items-center gap-3 p-3 bg-white rounded border border-gray-100">
                <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-gray-500"><Check size={16}/></div>
                <span className="text-gray-700">Show Profile to Other Users</span>
            </div>
             <div className="flex items-center gap-3 p-3 bg-white rounded border border-gray-100">
                <div className="w-6 h-6 border border-gray-300 rounded flex items-center justify-center text-transparent"></div>
                <span className="text-gray-700">Share Location</span>
            </div>
            <button className="bg-brand-red text-white px-6 py-2 rounded font-bold shadow hover:bg-red-600">Save Preferences</button>
        </div>
    </div>
);

const SubscriptionSettings = ({ onEditBilling }: { onEditBilling: () => void }) => (
    <div className="space-y-8">
        {/* Plan */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-brand-blue mb-4">My Subscription/Plans</h3>
            <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                <div>
                    <div className="font-bold text-gray-800">Plan / Subscription Name</div>
                    <div className="text-sm text-gray-500 mt-1">Your plan renews on Nov 22, 2025</div>
                </div>
                <div className="flex gap-2">
                    <button className="bg-brand-red text-white px-4 py-2 rounded text-xs font-bold">Upgrade Plan</button>
                    <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded text-xs font-bold">Stop Subscription</button>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Payments */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h3 className="font-bold text-brand-blue mb-4">Payments</h3>
                <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span>Plan Name - 12 Months</span><span>$ 0.00</span></div>
                    <div className="flex justify-between text-brand-red"><span>Free Trial (100% off)</span><span>-$ 0.00</span></div>
                    <div className="border-t pt-2 flex justify-between font-bold"><span>Total</span><span>$ 0.00</span></div>
                </div>
            </div>
             {/* Payment Method */}
             <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                 <h3 className="font-bold text-brand-blue mb-4">Payment Method</h3>
                 <div className="p-4 border border-gray-200 rounded mb-4">
                     <div className="flex justify-between items-center mb-2">
                         <span className="font-bold text-gray-700">Visa ****5987</span>
                         <span className="text-xs text-gray-500">Expires 10/2030</span>
                     </div>
                     <div className="flex gap-2">
                         <button className="bg-brand-red text-white text-xs px-2 py-1 rounded">Make Default</button>
                         <button className="border border-gray-300 text-gray-500 text-xs px-2 py-1 rounded">Delete</button>
                     </div>
                 </div>
                 <button className="text-brand-blue font-bold text-sm">+ Add Payment Method</button>
             </div>
        </div>

        {/* Billing Info Display */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
             <h3 className="font-bold text-brand-blue mb-4">Billing Information</h3>
             <div className="text-sm text-gray-600 space-y-1 mb-4">
                 <p className="font-bold text-gray-800">Person Name</p>
                 <p>XYZ Apartments, 1st Street, City, Pincode</p>
                 <p>000000, State, Country</p>
             </div>
             <button onClick={onEditBilling} className="bg-brand-red text-white px-4 py-2 rounded text-xs font-bold">Edit Info</button>
        </div>
    </div>
);

export default Settings;