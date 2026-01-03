import React from "react";
import Heading from "../Heading/Heading";
import { FaTruck, FaIndustry, FaCheckCircle, FaLeaf } from "react-icons/fa";

const Process = () => {
  return (
    <section>
      <div className="max-w-[1150px] mx-auto py-10">
        <div className="md:w-fit items-center mr-auto">
          <Heading highlight="Ours" heading="Process" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-10 place-items-center mt-10">
          {/* Step 1 */}
          <div className="sm:col-start-1 sm:row-start-2 flex flex-col items-center text-center">
            <div className="w-16 h-16 flex items-center justify-center rounded-full border-4 border-dotted border-black text-xl font-bold">
              1
            </div>
            <div className="flex items-center gap-3 mt-4">
              <FaLeaf className="w-10 h-10 text-orange-500" />
              <div>
                <h3 className="font-semibold text-lg">Sourcing</h3>
                <p className="text-sm text-gray-600 max-w-[150px]">
                  It is a long established fact that a reader
                </p>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="sm:col-start-2 sm:row-start-1 flex flex-col items-center text-center">
            <div className="w-16 h-16 flex items-center justify-center rounded-full border-4 border-dotted border-black text-xl font-bold">
              2
            </div>
            <div className="flex items-center gap-3 mt-4">
              <FaIndustry className="w-10 h-10 text-orange-500" />
              <div>
                <h3 className="font-semibold text-lg">Manufacturing</h3>
                <p className="text-sm text-gray-600 max-w-[150px]">
                  It is a long established fact that a reader
                </p>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="sm:col-start-3 sm:row-start-2 flex flex-col items-center text-center">
            <div className="w-16 h-16 flex items-center justify-center rounded-full border-4 border-dotted border-black text-xl font-bold">
              3
            </div>
            <div className="flex items-center gap-3 mt-4">
              <FaCheckCircle className="w-10 h-10 text-orange-500" />
              <div>
                <h3 className="font-semibold text-lg">Quality Control</h3>
                <p className="text-sm text-gray-600 max-w-[150px]">
                  It is a long established fact that a reader
                </p>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="sm:col-start-4 sm:row-start-1 flex flex-col items-center text-center">
            <div className="w-16 h-16 flex items-center justify-center rounded-full border-4 border-dotted border-black text-xl font-bold">
              4
            </div>
            <div className="flex items-center gap-3 mt-4">
              <FaTruck className="w-10 h-10 text-orange-500" />
              <div>
                <h3 className="font-semibold text-lg">Logistics</h3>
                <p className="text-sm text-gray-600 max-w-[150px]">
                  It is a long established fact that a reader
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;

const steps = [
  {
    id: 1,
    title: "Sourcing",
    description: "It is a long established fact that a reader",
    icon: <FaLeaf className="w-10 h-10 text-orange-500" />,
  },
  {
    id: 2,
    title: "Manufacturing",
    description: "It is a long established fact that a reader",
    icon: <FaIndustry className="w-10 h-10 text-orange-500" />,
  },
  {
    id: 3,
    title: "Quality Control",
    description: "It is a long established fact that a reader",
    icon: <FaCheckCircle className="w-10 h-10 text-orange-500" />,
  },
  {
    id: 4,
    title: "Logistics",
    description: "It is a long established fact that a reader",
    icon: <FaTruck className="w-10 h-10 text-orange-500" />,
  },
];
