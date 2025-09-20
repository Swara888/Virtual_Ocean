import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import oceanData from "../data/oceanData";

const Dashboard = () => (
  <div className="dashboard-container">
    <h2>📊 Ocean Parameters</h2>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={oceanData}>
        <XAxis dataKey="parameter" />
        <YAxis />
        <CartesianGrid strokeDasharray="3 3" />
        <Tooltip />
        <Bar dataKey="value" fill="url(#colorUv)" radius={[10,10,0,0]} />
        <defs>
          <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00aaff" stopOpacity={0.8}/>
            <stop offset="100%" stopColor="#0077cc" stopOpacity={0.2}/>
          </linearGradient>
        </defs>
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export default Dashboard;
