import { Link } from "react-router-dom";

export default function OrganizerIndex() {
  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <h1>Welcome to Organizer Dashboard</h1>
              <p>Manage your campaigns, track donations, and engage with donors.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="row">
            
            {/* Dashboard Overview */}
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="featured-block text-center">
                <Link to="/organizer/dashboard" className="d-block">
                  <img src="assets/images/icons/dashboard.png" className="featured-block-image img-fluid" alt="Dashboard" />
                  <p className="featured-block-text"><strong>Dashboard</strong> Overview</p>
                  <small>Get insights into your campaigns and donations</small>
                </Link>
              </div>
            </div>

            {/* Manage Campaigns */}
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="featured-block text-center">
                <Link to="/organizer/manage-campaigns" className="d-block">
                  <img src="assets/images/icons/campaign.png" className="featured-block-image img-fluid" alt="Manage Campaigns" />
                  <p className="featured-block-text"><strong>Manage</strong> Your Campaigns</p>
                  <small>View, Edit, or Delete Campaigns</small>
                </Link>
              </div>
            </div>

            {/* Donation Tracking */}
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="featured-block text-center">
                <Link to="/organizer/donations" className="d-block">
                  <img src="assets/images/icons/donation.png" className="featured-block-image img-fluid" alt="Donations" />
                  <p className="featured-block-text"><strong>Track</strong> Donations</p>
                  <small>Monitor incoming donations and donor activity</small>
                </Link>
              </div>
            </div>

            {/* Updates Management */}
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="featured-block text-center">
                <Link to="/organizer/updates" className="d-block">
                  <img src="assets/images/icons/updates.png" className="featured-block-image img-fluid" alt="Updates" />
                  <p className="featured-block-text"><strong>Post</strong> Updates</p>
                  <small>Share updates and announcements with your donors</small>
                </Link>
              </div>
            </div>

            {/* Messaging Panel */}
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="featured-block text-center">
                <Link to="/organizer/messages" className="d-block">
                  <img src="assets/images/icons/message.png" className="featured-block-image img-fluid" alt="Messages" />
                  <p className="featured-block-text"><strong>Messaging</strong> Panel</p>
                  <small>Engage directly with donors and volunteers</small>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
