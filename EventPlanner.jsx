import React from 'react';
import './EventPlanner.css'; // Import CSS file for styling

const EventPlanner = () => {
    return (
        <div className="event-planner-container">
            <header>
                <h1>Welcome to Event Planner</h1>
            </header>
             {/*& Section for describing the purpose or overview of the app */}
            <section className="description">
                {/* Brief introduction or markiting message */}
                <p>
                    Plan and organize your events effortlrssly with Event Planner. Frome birthdays to corporate meeting, we've got you coverd.
                </p>
                {/* Primary call-to-action button */}
                <button
                 className="get-started-button"
                 onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}
                >
                 Get Started
                </button>
            </section>
            {/* Section to list or categorize different types of events */}
            <section className="events_categories">
                {/* Social event types */}
                <ul>
                    <h2>Social Events:</h2>
                    <li>Birthday parties</li>
                    <li>Anniversary celebrations</li>
                    <li>Wedding receptions</li>
                    <li>Baby showers</li>
                    <li>Graduation parties</li>
                    <li>Family reunions</li>
                </ul>
                {/* Entertainment-based event types */}
                <ul>
                    <h2>Entertainment Events:</h2>
                    <li>Concerts</li>
                    <li>Music festivals</li>
                    <li>Film screenings</li>
                    <li>Comedy shows</li>
                    <li>Art exhibilitions</li>
                    <li>Cultural events</li>
                </ul>
                {/* Community-focused event types */}
                <ul>
                    <h2>Community Events:</h2>
                    <li>Fundraising events</li>
                    <li>Charity galas</li>
                    <li>Volunteer drivers</li>
                    <li>Neighborhood block parties</li>
                    <li>Community festivals</li>
                    <li>Cultural celebations</li>
                </ul>
                {/* Event categories content goes here */}
            </section>
            {/* Section to highlight app features or functionalities */}
            <section className="features">
                {/* Section heading */}
                <h2>Features</h2>
                {/* list of key platform features */}
                <ul>
                    <li>Easy event creation and management</li>
                    <li>Customizable event templates</li>
                    <li>Guest list management</li>
                    <li>Real-time collaboration</li>
                    <li>Reminders and notifications</li>
                </ul>
            </section>
            {/* Section to showcase user reviews or testimonials */}
            <section className="testimonials">
            {/* Section heading */}
            <h2>Testimonials</h2>

            {/* Individual testimonial block */}
           <div className="testimonial">
           <p>"Event Planner made organizing my wedding a breeze. Highly recommended!"</p>
           <p className="author">- Emily Johnson</p>
         </div>

          {/* Another testimonial block */}
          <div className="testimonial">
          <p>"I use Event Planner for all my corporate events. It saves me so much time and effort!"</p>
          <p className="author">- John Smith</p>
         </div>
      </section>

            {/* Section to provide contact information or a contact form */}
            <section calssNAme ="contact" id="contact">
                {/* Section heading */}
                <h2>Contact Us</h2>
                {/* Contact form */}
                <form>
                    {/* Name input field */}
                    <input type="text" placeholder="Name" requard />
                    {/* Email input field */}
                    <input type="email" placeholder="Email" requard />
                    {/* Message textarea */}
                    <textarea placeholder="Message" rows="5" requard ></textarea>
                    {/* Submit buttom */}
                    <button className="submit-buttom" type="submit">Send</button>
                </form>
            </section>
        </div>
    );
};
       
export default EventPlanner;
