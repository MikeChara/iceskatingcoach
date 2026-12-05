import React from "react";

export default function Coaching({ OnNavigate }) {
  return (
    <div>
      <div className="section-header">
        <h2>Coaching for any age or level of experience</h2>
      </div>
      <p>
        Age is not a factor; I teach pupils of all ages. All that matters is a
        desire to improve and the joy of being on ice. It doesn't matter if
        you're an experienced skater looking to reach your next certified level
        or improve a particular aspect of your skating, or a new starter looking
        to find confidence to grow.
      </p>
      <p>
        We focus on your preferences, at your own pace, with one-to-one lessons.
      </p>
      <p>
        Looking for an ice skating coach in Slough? Private lessons are available
        for children and adult skaters, complete beginners, improvers and skaters
        working towards their next certified level. Coaching can focus on confidence,
        skating basics, technique or a particular skill.
      </p>
      <button
        onClick={() => OnNavigate("bookingsPage")}
        className="link-button"
      >
        How do I book a lesson?
      </button>
      <br />
      <button onClick={() => OnNavigate("FAQ")} className="link-button">
        Frequently Asked Questions
      </button>
    </div>
  );
}
