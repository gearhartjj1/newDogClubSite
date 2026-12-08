import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Classes from './pages/Classes';
import ClassDescriptions from './pages/ClassDescriptions';
import AddClass from './pages/AddClass';
import ClassSignup from './pages/ClassSignup';
import Login from './pages/Login';
import Profile from './pages/Profile';
import BuildingUsage from './pages/BuildingUsage';
import ClassPrices from './pages/ClassPrices';
import ContactUs from './pages/ContactUs';
import Directions from './pages/Directions';
import Forms from './pages/Forms';
import GettingStarted from './pages/GettingStarted';
import GiftCertificates from './pages/GiftCertificates';
import History from './pages/History';
import Membership from './pages/Membership';
import MembersOnly from './pages/MembersOnly';
import OfficersAndBoard from './pages/OfficersAndBoard';
import MemberManagement from './pages/MemberManagement';
import PaymentManagement from './pages/PaymentManagement';
import EmailManagement from './pages/EmailManagement';
import { UserDataProvider } from './context/UserDataContext';
import './App.css';

function App() {
  return (
    <Router>
      <UserDataProvider>
        <Navigation />
        <div className="app-body">
          <Sidebar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/classes" element={<Classes />} />
              <Route path="/class-descriptions" element={<ClassDescriptions />} />
              <Route path="/classes/edit" element={<Classes editMode={true} />} />
              <Route path="/classes/add" element={<AddClass />} />
              <Route path="/classes/edit/:classId" element={<AddClass />} />
              <Route path="/signup" element={<ClassSignup />} />
              <Route path="/login" element={<Login />} />
              <Route path="/login/:classId" element={<Login />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/profile/user/:userId" element={<Profile />} />
              <Route path="/profile/:classId" element={<Profile />} />
              <Route path="/building-usage" element={<BuildingUsage />} />
              <Route path="/class-prices" element={<ClassPrices />} />
              <Route path="/contact" element={<ContactUs />} />
              <Route path="/directions" element={<Directions />} />
              <Route path="/forms" element={<Forms />} />
              <Route path="/getting-started" element={<GettingStarted />} />
              <Route path="/gift-certificates" element={<GiftCertificates />} />
              <Route path="/history" element={<History />} />
              <Route path="/membership" element={<Membership />} />
              <Route path="/members-only" element={<MembersOnly />} />
              <Route path="/officers-and-board" element={<OfficersAndBoard />} />
              <Route path="/admin/members" element={<MemberManagement />} />
              <Route path="/admin/payments" element={<PaymentManagement />} />
              <Route path="/admin/emailer" element={<EmailManagement />} />
            </Routes>
          </main>
        </div>
      </UserDataProvider>
    </Router>
  );
}

export default App;
