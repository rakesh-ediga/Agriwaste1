import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const wasteByCategory = [
  { category: "Fruits & Veggies", waste: 45 },
  { category: "Cereals", waste: 30 },
  { category: "Dairy", waste: 20 },
  { category: "Meat", waste: 10 },
  { category: "Others", waste: 15 },
];

const wasteDistribution = [
  { name: "Households", value: 44 },
  { name: "Restaurants", value: 26 },
  { name: "Farms", value: 19 },
  { name: "Retail", value: 11 },
];

const COLORS = ["#16a34a", "#22c55e", "#65a30d", "#84cc16"];

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-green-50 text-gray-800">
      {/* Header Section */}
      <div className="bg-green-600 text-white py-12 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">About AgriWaste</h1>
        <p className="max-w-3xl mx-auto text-lg">
          We are dedicated to reducing food wastage and promoting sustainable
          agriculture practices. Together, we can create a future where food is
          valued, resources are preserved, and no one goes hungry.
        </p>
      </div>

      {/* Mission Section */}
      <div className="max-w-6xl mx-auto py-12 px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img
            // src="https://img.freepik.com/free-photo/wasted-vegetables-fruits_23-2149072706.jpg"
            
            alt="Food Wastage"
            className="rounded-lg shadow-md w-full h-72 object-cover"
          />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-green-800 mb-4">
            Our Mission: Reduce Food Wastage
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Every year, nearly <strong>1.3 billion tons</strong> of food is
            wasted worldwide. This not only increases hunger but also harms the
            environment. Our mission is to provide smart solutions through
            technology, awareness, and community efforts to reduce food waste at
            every stage—from farms to homes.
          </p>
        </div>
      </div>

      {/* Guidance Section */}
      <div className="bg-white py-12 px-6">
        <h2 className="text-3xl font-bold text-green-800 text-center mb-8">
          Food Wastage Guidance
        </h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-green-100 rounded-lg shadow-sm p-6 hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-green-700 mb-3">
              Smart Purchasing
            </h3>
            <p className="text-gray-700">
              Buy only what you need. Plan meals ahead and make use of shopping
              lists to avoid unnecessary purchases.
            </p>
          </div>
          <div className="bg-green-100 rounded-lg shadow-sm p-6 hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-green-700 mb-3">
              Proper Storage
            </h3>
            <p className="text-gray-700">
              Store fruits, vegetables, and grains in the right conditions to
              extend their shelf life and prevent spoilage.
            </p>
          </div>
          <div className="bg-green-100 rounded-lg shadow-sm p-6 hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-green-700 mb-3">
              Creative Reuse
            </h3>
            <p className="text-gray-700">
              Use leftovers creatively in soups, salads, or smoothies instead of
              throwing them away.
            </p>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="bg-green-50 py-12 px-6">
        <h2 className="text-3xl font-bold text-green-800 text-center mb-8">
          Food Waste Statistics
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Bar Chart */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-green-700 mb-4">
              Waste by Food Category
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={wasteByCategory}>
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="waste" fill="#16a34a" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-green-700 mb-4">
              Waste Distribution by Source
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={wasteDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name}: ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {wasteDistribution.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Sustainable Agriculture Section */}
      <div className="max-w-6xl mx-auto py-12 px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-green-800 mb-4">
            Promoting Sustainable Agriculture
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Sustainable agriculture is the backbone of food security. By
            implementing eco-friendly farming techniques, reducing chemical
            usage, and focusing on renewable resources, we can minimize waste
            and maximize productivity.
          </p>
          <ul className="list-disc list-inside text-gray-700 mt-4 space-y-2">
            <li>Encourage organic farming</li>
            <li>Adopt precision farming technologies</li>
            <li>Promote farm-to-table distribution</li>
            <li>Educate communities about waste reduction</li>
          </ul>
        </div>
        <div>
          <img
            src="https://img.freepik.com/free-photo/green-agriculture-fields.jpg"
            alt="Sustainable Farming"
            className="rounded-lg shadow-md w-full h-72 object-cover"
          />
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-green-600 text-white py-12 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Join Us in Reducing Waste</h2>
        <p className="max-w-3xl mx-auto mb-6">
          Be part of the change. Whether you’re a farmer, retailer, or consumer,
          your actions can make a huge difference. Together, we can build a
          world with less waste and more sustainability.
        </p>
        <button className="bg-white text-green-700 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100 transition">
          Get Involved
        </button>
      </div>
    </div>
  );
};

export default About;
