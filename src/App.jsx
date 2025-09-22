import { useState } from "react";
import Logo from "./assets/Logo.png";
import Model1 from "./assets/model1.jpg";
import Model2 from "./assets/model2.jpg";
import Model3 from "./assets/model3.jpg";
import Model4 from "./assets/model4.jpg";
import Model5 from "./assets/model5.jpg";
import Model6 from "./assets/model6.jpg";

import "./App.css";

function App() {
  const menu = [
    {
      id: "1",
      type: "Women",
    },
    {
      id: "2",
      type: "Men",
    },
    {
      id: "3",
      type: "Kids",
    },
    { id: "4", type: "Sign Up" },
    { id: "5", type: "Basket" },
  ];

  const mainMenu = menu.slice(0, 3);
  const actions = menu.slice(3);

  return (
    <main className="min-h-screen bg-white overflow-y-scroll scrollbar-hide">
      <nav className="p-8 flex items-center justify-between">
        <img src={Logo} alt="logo" className="h-12" />

        <div className="flex gap-4">
          {mainMenu.map((item) => (
            <div
              key={item.id}
              className="uppercase font-bold cursor-pointer relative group"
            >
              {item.type}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-black transition-all duration-300 group-hover:w-full"></span>
            </div>
          ))}
        </div>

        <div className="flex gap-4">
          {actions.map((item) => (
            <div
              className="uppercase font-bold cursor-pointer relative group"
              key={item.id}
            >
              {item.type}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-black transition-all duration-300 group-hover:w-full"></span>
            </div>
          ))}
        </div>
      </nav>

      <section className="flex justify-evenly w-full h-full p-8">
        <div className="w-1/2">
          <section className="max-w-xl mx-auto p-8">
            <h2 className="text-3xl font-bold mb-2">About</h2>

            <p className="text-gray-500 mb-6">
              Subheading for description or instructions
            </p>

            <p className="text-gray-700 leading-relaxed">
              Body text for your whole article or post. We’ll put in some lorem
              ipsum to show how a filled-out page might look:
            </p>

            <p className="text-gray-700 leading-relaxed mt-4">
              Excepteur efficient emerging, minim veniam anim aute carefully
              curated Ginza conversation exquisite perfect nostrud nisi
              intricate Content. Qui international first-class nulla ut.
              Punctual adipisicing, essential lovely queen tempor eiusmod irure.
              Exclusive izakaya charming Scandinavian impeccable aute quality of
              life soft power pariatur Melbourne occaecat discerning. Qui
              wardrobe aliquip, et Porter destination Toto remarkable officia
              Helsinki excepteur Basset hound. Zürich sleepy perfect
              consectetur.
            </p>
          </section>
        </div>
        <div className="w-1/2 flex justify-center">
          <img
            src={Model1}
            alt="model"
            className="h-full w-full rounded-md object-cover "
          />
        </div>
      </section>

      <section className="min-h-screen bg-gray-100  ">
        <div className="grid grid-rows-6 grid-cols-6 w-full h-full">
          <div className="row-span-4 col-span-3 flex items-center justify-center">
            <img src={Model2} className="h-full w-full object-cover" />
          </div>
          <div className="row-span-4 col-span-3 bg-[rgba(173,46,33,0.5)] flex items-center justify-center">
            <img src={Model3} className="h-full w-full object-cover" />
          </div>
          <div className="row-span-2 col-span-2 bg-[rgba(134,153,141,0.5)] flex items-center justify-center">
            <img src={Model4} className="h-full w-full object-cover" />
          </div>
          <div className="row-span-2 col-span-2 bg-[rgba(68,225,37,0.5)] flex items-center justify-center">
            <img src={Model5} className="h-full w-full object-cover" />
          </div>
          <div className="row-span-2 col-span-2 bg-[rgba(232,199,20,0.5)] flex items-center justify-center">
            <img src={Model6} className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="p-10 bg-gray-200 text-center overflow-x-hidden">
        <p className="text-gray-700">
          © 2025 Your Company. All rights reserved.
        </p>
      </footer>
    </main>
  );
}

export default App;
