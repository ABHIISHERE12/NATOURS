import React from 'react';

const Journal = () => {
  return (
    <>
      <section id="journal" className="grid-row" aria-label="Journal Section Header">
        <div className="col">
          <div className="label">Journal</div>
        </div>
        <div className="col mobile-hide"></div>
        <div className="col span-2">
          <h2 className="text-large">
            Notes from our practice about mindful travel, honest cultures, and journeys built to be remembered.
          </h2>
        </div>
      </section>
    </>
  );
};

export default Journal;
