export default function About(){
    return(
        <>
        <section className="section-padding section-bg" id="section_2">
  <div className="container">
    <div className="row">
      <div className="col-lg-6 col-12 mb-5 mb-lg-0">
        <img
          src="assets/images/group-people-volunteering-foodbank-poor-people.jpg"
          className="custom-text-box-image img-fluid"
          alt=""
        />
      </div>
      <div className="col-lg-6 col-12">
        <div className="custom-text-box">
          <h2 className="mb-2">Our Story</h2>
          <h5 className="mb-3">Kind Heart Charity, Non-Profit Organization</h5>
          <p className="mb-0">
           Every contribution brings us closer to our goal. This initiative raises awareness, inspires action, and builds a caring community. Join us in turning hope into lasting change.
          </p>
        </div>
        <div className="row">
          <div className="col-lg-6 col-md-6 col-12">
            <div className="custom-text-box mb-lg-0">
              <h5 className="mb-3">Our Mission</h5>
              <p>
                Sed leo nisl, posuere at molestie ac, suscipit auctor quis metus
              </p>
              <ul className="custom-list mt-2">
                <li className="custom-list-item d-flex">
                  <i className="bi-check custom-text-box-icon me-2" />
                 Gather support
                </li>
                <li className="custom-list-item d-flex">
                  <i className="bi-check custom-text-box-icon me-2" />
                 Funds to support
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-12">
            <div className="custom-text-box d-flex flex-wrap d-lg-block mb-lg-0">
              <div className="counter-thumb">
                <div className="d-flex">
                  <span
                    className="counter-number"
                    data-from={1}
                    data-to={2009}
                    data-speed={1000}
                  />
                  <span className="counter-number-text" />
                </div>
                <span className="counter-text">Founded</span>
              </div>
              <div className="counter-thumb mt-4">
                <div className="d-flex">
                  <span
                    className="counter-number"
                    data-from={1}
                    data-to={120}
                    data-speed={1000}
                  />
                  <span className="counter-number-text">B</span>
                </div>
                <span className="counter-text">Donations</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

        <section className="about-section section-padding">
  <div className="container">
    <div className="row">
      <div className="col-lg-6 col-md-5 col-12">
        <img
          src="assets/images/portrait-volunteer-who-organized-donations-charity.jpg"
          className="about-image ms-lg-auto bg-light shadow-lg img-fluid"
          alt=""
        />
      </div>
      <div className="col-lg-5 col-md-7 col-12">
        <div className="custom-text-block">
          <h2 className="mb-0">Sandy Chan</h2>
          <p className="text-muted mb-lg-4 mb-md-4">Founding Partner</p>
          <p>
           An inspiring and well-organized initiative. It’s rewarding to see how every contribution makes a real difference. Proud to support this cause
          </p>
          <ul className="social-icon mt-4">
            <li className="social-icon-item">
              <a href="#" className="social-icon-link bi-twitter" />
            </li>
            <li className="social-icon-item">
              <a href="#" className="social-icon-link bi-facebook" />
            </li>
            <li className="social-icon-item">
              <a href="#" className="social-icon-link bi-instagram" />
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

        </>
    )
}