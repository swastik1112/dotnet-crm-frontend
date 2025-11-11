import React from "react";
import Layout from "../components/Layout";
import DealForm from "../components/DealForm";
import { createDeal } from "../api/deals";
import { useNavigate } from "react-router-dom";

const AddDeal = () => {
  const navigate = useNavigate();

  const handleSubmit = (data) => {
    createDeal(data)
      .then(() => navigate("/"))
      .catch((err) => console.error(err));
  };

  return (
    <Layout>
      <h2 className="text-2xl font-bold mb-4">Add New Deal</h2>
      <DealForm onSubmit={handleSubmit} />
    </Layout>
  );
};

export default AddDeal;
