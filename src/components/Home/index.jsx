// pages/Dashboard.jsx
import Header from "../Header";
import StatsCard from "../StatsCard";
import ReferralLinks from "../ReferralLinks";
import Table from "../Table";
import './index.css'
import Footer from '../Footer'

const Home = () => {
  const stats = [
  { title: "Total Balance", value: "$1200" },
  { title: "Discount Percentage", value: "20%" },
  { title: "Total Referral", value: "45" },
  { title: "Discount Amount", value: "$150" },
  { title: "Commission Amount", value: "$300" },
  { title: "Total Earning", value: "$2000" },
  { title: "Commission Discount", value: "$80" },
  { title: "Total Bank Transfer", value: "$500" },
];

 return (
  <div className="dashboard">
    <Header />
    <div className="top-bar">
  <h2 className="dashboard-title">Referral Dashboard</h2>

  <div className="search-box">
    <input
      className="dashboard-search"
      placeholder="Search..."
    />
    <button className="search-btn">Search</button>
  </div>
</div>

    <div className="cards">
      {stats.map((s, i) => (
        <StatsCard key={i} {...s} />
      ))}
    </div>
    

    <div className="referral-section">
      <ReferralLinks />
    </div>

    <div className="table-section">
      <Table />
    </div>
    <div className="table-section">
      <Footer />
    </div>
  </div>
);
};

export default Home;