import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import DealForm from "../components/DealForm";
import { getDealById, updateDeal } from "../api/deals";
import { useParams, useNavigate } from "react-router-dom";

const EditDeal = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [deal, setDeal] = useState(null);

  useEffect(() => {
    getDealById(id)
      .then((res) => setDeal(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  const handleSubmit = (data) => {
    updateDeal(id, data)
      .then(() => navigate("/"))
      .catch((err) => console.error(err));
  };

  if (!deal) return <p>Loading...</p>;

  return (
    <Layout>
      <h2 className="text-2xl font-bold mb-4">Edit Deal</h2>
      <DealForm deal={deal} onSubmit={handleSubmit} />
    </Layout>
  );
};

export default EditDeal;
