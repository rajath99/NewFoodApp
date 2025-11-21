import React from "react";

const PageWrapper = ({ children }) => {
  return (
    <div style={styles.wrapper}>
      {children}
    </div>
  );
};

const styles = {
  wrapper: {
    padding: "20px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
};

export default PageWrapper;
