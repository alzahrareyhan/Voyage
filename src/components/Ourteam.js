import React from "react";

function Services() {
    return (
        <section className="section-white">
            <div className="container">
                <div className="row">
                    <div className="col-md-12 text-center">
                        <h2 className="section-title" style={{ color: 'white' }}>The Team Voyage</h2>
                    </div>
                </div>

                {/* Bagian atas (3 kolom) */}
                <div className="row">
                    <div className="col-sm-6 col-md-4">
                        <div className="team-item">
                            <img src="https://demo.epic-webdesign.com/tf-pacifico/v1/images/team1a.jpg" className="team-img" alt="pic" />
                            <h3>Reyhan Nandita Al Zahra</h3>
                            <div className="team-info"><p>Coder Team</p></div>
                            <p>One of our coders responsible for implementing from design to website.</p>
                        </div>
                    </div>

                    <div className="col-sm-6 col-md-4">
                        <div className="team-item">
                            <img src="https://demo.epic-webdesign.com/tf-pacifico/v1/images/team2a.jpg" className="team-img" alt="pic" />
                            <h3>Kenny Belle Lesmana</h3>
                            <div className="team-info"><p>Project Manager</p></div>
                            <p>Responsible to keep our team in check to make the best website</p>
                        </div>
                    </div>

                    <div className="col-sm-6 col-md-4">
                        <div className="team-item">
                            <img src="https://demo.epic-webdesign.com/tf-pacifico/v1/images/team3a.jpg" className="team-img" alt="pic" />
                            <h3>Rendi Prasetyo</h3>
                            <div className="team-info"><p>Coder Team</p></div>
                            <p>One of our coders responsible for implementing from design to website.</p>
                        </div>
                    </div>
                </div>

                {/* Bagian bawah (3 kolom) */}
                <div className="row">

                   <div className="col-sm-6 col-md-4">
                        <div className="team-item">
                            <img src="https://demo.epic-webdesign.com/tf-pacifico/v1/images/team2a.jpg" className="team-img" alt="pic" />
                            <h3>Kristalina Chandra R</h3>
                            <div className="team-info"><p>Designer Team</p></div>
                            <p>One of our designers is responsible for the design of our website.</p>
                        </div>
                    </div>


                    <div className="col-sm-6 col-md-4">
                      <div className="team-item">
                            <img src="https://demo.epic-webdesign.com/tf-pacifico/v1/images/team3a.jpg" className="team-img" alt="pic" />
                            <h3>Muhammad Kaisar AN</h3>
                            <div className="team-info"><p>Designer Team</p></div>
                            <p>One of our designers is responsible for the design of our website.</p>
                        </div>
                    </div>
                    <div className="col-sm-6 col-md-4">
                        <div className="team-item">
                            <img src="https://demo.epic-webdesign.com/tf-pacifico/v1/images/team2a.jpg" className="team-img" alt="pic" />
                            <h3>Sesilia Tahulending</h3>
                            <div className="team-info"><p>Designer Team</p></div>
                            <p>One of our designers is responsible for the design of our website.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Services;
