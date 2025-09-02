import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layouts/Layout'
import Index from './components/pages/Index'
import Volunteer from './components/pages/Volunteer'
import Contact from './components/pages/contact'
import Donate from './components/pages/donate'
import NewsDetail from './components/pages/newsDetail'
import News from './components/pages/news'
import Causes from './components/pages/Causes'
import About from './components/pages/About'
import Login from './components/auth/Login'
import { ToastContainer } from 'react-toastify'
import Main from './components/Organizer/pages/organizerDashboard'
import OrganizerLayout from './components/Organizer/organizerLayout'
import OrganizerDashboard from './components/Organizer/pages/organizerDashboard'
import OrganizerIndex from './components/Organizer/pages/organizerIndex'
import AdminLayout from './components/Admin/Layouts/AdminLayout'
import AdminDashboard from './components/Admin/pages/AdminDashboard'
import AdminSidebar from './components/Admin/pages/adminSidebar'
import CampaignList from './components/Admin/Campaigns/CampaignList'
import CampaignDetails from './components/Admin/Campaigns/CampaignDetails'
import UserList from './components/Admin/users/userList'
import DonationList from './components/Admin/Donations/Donations'
import OrganizerRegister from './components/auth/OrganizerRegister'
import AnnoncementList from './components/Admin/Announcements/AnnouncementList'
import SettingsDashboard from './components/Admin/Settings/settingsDashboard'
import GeneralSettings from './components/Admin/Settings/generalSettings'
import UserSettings from './components/Admin/Settings/userSetting'
import CampaignSettings from './components/Admin/Settings/campaignSetting'
import DonationSettings from './components/Admin/Settings/donationSetting'
import NotificationSettings from './components/Admin/Settings/notificationSetting'
import Profile from './components/Admin/pages/profile'
import ManageCampaign from './components/Organizer/campaigns/manageCampaigns';

import { useEffect } from 'react';
import OrganizerList from './components/Admin/users/OrganizerList'
import ManageCategory from './components/Admin/Category/ManageCategory'
import AddCategory from './components/Admin/Category/AddCategory'
import UpdateCategory from './components/Admin/Category/UpdateCategory'
import AddDrives from './components/Organizer/drives/AddDrives'
import ManageDrives from './components/Organizer/drives/ManageDrive'
import UpdateDrives from './components/Organizer/drives/UpdateDrives'
import AdminManageDrives from './components/Admin/drives/AdminManageDrives'
import AddCompaign from './components/Organizer/campaigns/AddCampaign'
import UpdateCompaign from './components/Organizer/campaigns/UpdateCompaign'
import AdminManageCompaign from './components/Admin/Campaigns/AdminManageCompaign'
import ViewCategories from './components/pages/ViewCategories'
import ViewDrives from './components/pages/ViewDrives'
import ViewCompaign from './components/pages/ViewCompaign'
import ManageRequests from './components/pages/ManageRequests'
import OrganizerManageRequests from './components/Organizer/request/OrganizerManageRequest'
import ViewRequests from './components/Admin/requests/ViewRequests'
import AddAnouncements from './components/Organizer/Announcements/AddAnouncements'
import ManageAnouncements from './components/Organizer/Announcements/ManageAnouncements'
import UpdateAnouncements from './components/Organizer/Announcements/UpdateAnouncements'
import ViewAnouncements from './components/pages/ViewAnouncements'
import ViewDonations from './components/pages/ViewDonation'
import OrganizerViewDonations from './components/Organizer/donation/OrganizerViewDonation'
import UserProfile from './components/pages/UserProfile'
import UserUpdateProfile from './components/pages/UserUpdateProfile'
import UserChangePassword from './components/pages/UserChangePassword'
import OrganizerProfile from './components/Organizer/pages/OrganizerProfile'
import UpdateOrganizerProfile from './components/Organizer/pages/UpdateOrganizerProfile'
import OrganizerChangePassword from './components/Organizer/pages/OrganizerChangePassword'

function App() {
  const [count, setCount] = useState(0)



  return (
    <>
      <ToastContainer></ToastContainer>


      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout></Layout>}>
            <Route path='/' element={<Index></Index>}></Route>
            <Route path='about' element={<About></About>}></Route>
            <Route path='news' element={<News></News>}></Route>
            <Route path='newsDetail' element={<NewsDetail></NewsDetail>}></Route>
            <Route path='Volunteer' element={<Volunteer></Volunteer>}></Route>
            <Route path='donate' element={<Donate></Donate>}></Route>
            <Route path='contact' element={<Contact></Contact>}></Route>
            <Route path='causes' element={<Causes></Causes>}></Route>
            <Route path='login' element={<Login></Login>} />
            <Route path='/viewCategories' element={<ViewCategories />} />
            <Route path='/viewDrives/:id' element={<ViewDrives />} />
            <Route path='/viewCompaign/:id' element={<ViewCompaign />} />
             <Route path='/manageRequests' element={<ManageRequests />} />
            <Route path='become-organizer' element={<OrganizerRegister></OrganizerRegister>}></Route>
            <Route path='/viewanouncements/:id' element={<ViewAnouncements />} />
             <Route path='/viewDonations' element={<ViewDonations />} />
              <Route path='/profile' element={<UserProfile />} />
               <Route path='/updateProfile' element={<UserUpdateProfile/>} />
             <Route path='/changePassword' element={<UserChangePassword/>} />

          </Route>

          <Route path='/organizer' element={<OrganizerLayout></OrganizerLayout>}>
            <Route path='/organizer' element={<OrganizerDashboard></OrganizerDashboard>}></Route>
            <Route path='/organizer/index' element={<OrganizerIndex></OrganizerIndex>}></Route>
            <Route path='/organizer/managecampaigns' element={<ManageCampaign></ManageCampaign>}></Route>
            <Route path='/organizer/addDrives' element={<AddDrives />} />
            <Route path='/organizer/manageDrives' element={<ManageDrives />} />
            <Route path='/organizer/updateDrives/:id' element={<UpdateDrives />} />
            <Route path='/organizer/addCompaign' element={<AddCompaign />} />
            <Route path='/organizer/updateCompaign/:id' element={<UpdateCompaign />} />
            <Route path='/organizer/manageRequests' element={<OrganizerManageRequests />} />
             <Route path='/organizer/addanouncements' element={<AddAnouncements/>} />
             <Route path='/organizer/manageanouncements' element={<ManageAnouncements/>} />
             <Route path='/organizer/updateanouncements/:id' element={<UpdateAnouncements/>} />
             <Route path='/organizer/viewDonation' element={<OrganizerViewDonations/>} />
              <Route path='/organizer/profile' element={<OrganizerProfile/>} />
                <Route path='/organizer/profileUpdate' element={<UpdateOrganizerProfile/>} />
                 <Route path='/organizer/changePassword' element={<OrganizerChangePassword />} />



          </Route>

          <Route path='/admin' element={<AdminLayout></AdminLayout>}>
            <Route path='/admin' element={<AdminDashboard></AdminDashboard>} />

            <Route path='/admin/sidebar' element={<AdminSidebar></AdminSidebar>} />
            <Route path='/admin/campaigns' element={<CampaignList></CampaignList>} />
            <Route path='/admin/campaignDetails/:id' element={<CampaignDetails></CampaignDetails>} />
            <Route path='/admin/users' element={<UserList></UserList>} />
            <Route path='/admin/donations' element={<DonationList></DonationList>} />
            <Route path='/admin/announcements' element={<AnnoncementList></AnnoncementList>} />
            <Route path="/admin/profile" element={<Profile></Profile>} />
            <Route path="/admin/organizer" element={<OrganizerList />} />
            <Route path="/admin/managecategory" element={<ManageCategory />} />
            <Route path="/admin/addcategory" element={<AddCategory />} />
            <Route path="/admin/updateCategory/:id" element={<UpdateCategory />} />
            <Route path="/admin/manageDrives" element={<AdminManageDrives />} />
            <Route path="/admin/manageCompaigns" element={<AdminManageCompaign />} />
            <Route path="/admin/viewRequests" element={<ViewRequests />} />

            <Route path="/admin/settings" element={<SettingsDashboard></SettingsDashboard>}></Route>
            <Route path='/admin/settings/general' element={<GeneralSettings></GeneralSettings>} />
            <Route path='/admin/settings/users' element={<UserSettings></UserSettings>} />
            <Route path='/admin/settings/campaigns' element={<CampaignSettings></CampaignSettings>} />
            <Route path='/admin/settings/donations' element={<DonationSettings></DonationSettings>} />
            <Route path='/admin/settings/notifications' element={<NotificationSettings></NotificationSettings>} />
          </Route>

        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
