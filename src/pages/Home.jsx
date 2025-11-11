import React from "react";
import Layout from "../components/Layout";
import DealsList from "../components/DealsList";
import CustomersList from "../components/CustomersList";

const Home = () => {
  return (
    <Layout>
      <DealsList />
      <CustomersList/>
    </Layout>
  );
};

export default Home;
