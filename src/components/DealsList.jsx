import React, { useEffect, useState } from "react";
import { getDeals, deleteDeal } from "../api/deals";
import { Link } from "react-router-dom";

const DealsList = () => {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDeals = () => {
    getDeals()
      .then((res) => {
        setDeals(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchDeals();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure?")) {
      deleteDeal(id).then(() => fetchDeals());
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Deals</h2>
      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-200">
          <tr>
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Customer</th>
            <th className="border px-4 py-2">Title</th>
            <th className="border px-4 py-2">Amount</th>
            <th className="border px-4 py-2">Stage</th>
            <th className="border px-4 py-2">Created At</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {deals.map((deal) => (
            <tr key={deal.id} className="hover:bg-gray-100">
              <td className="border px-4 py-2">{deal.id}</td>
              <td className="border px-4 py-2">{deal.customer?.name || "N/A"}</td>
              <td className="border px-4 py-2">{deal.title}</td>
              <td className="border px-4 py-2">{deal.amount.toFixed(2)}</td>
              <td className="border px-4 py-2">{deal.stage}</td>
              <td className="border px-4 py-2">{new Date(deal.createdAt).toLocaleString()}</td>
              <td className="border px-4 py-2">
                <Link
                  to={`/edit/${deal.id}`}
                  className="bg-yellow-500 text-white px-2 py-1 rounded mr-2"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(deal.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DealsList;
