import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./components/Home";
import AddContact from "./components/AddContact";
import ViewContact from "./components/ViewContact";
import UpdateContact from "./components/UpdateContact";
import DeleteContact from "./components/DeleteContact";
import Card from "./components/Card";
import EditCard from "./components/EditCard";
import Delete from "./components/Delete";

export default function App() {
  const [search, setSearch] = useState("");

  return (
    <>
      <div className="container mt-4">
        <Header setSearch={setSearch} />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/insert" element={<AddContact />} />
          <Route path="/view" element={<ViewContact search={search} />} />

          <Route path="/card/:id" element={<Card />}></Route>
          <Route path="/edit/:id" element={<EditCard />}></Route>
          <Route path="/delete/:id" element={<Delete />}></Route>

          <Route path="/update" element={<UpdateContact />} />
          <Route path="/delete" element={<DeleteContact />} />

          <Route path="*" element={<h1>page not found</h1>} />
        </Routes>
      </div>
    </>
  );
}
