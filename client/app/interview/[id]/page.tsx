"use client";

import Step3Report from "@/components/Interview/Step3Report";
import { API_ENDPOINTS } from "@/utils/config";
import axios from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const page = () => {
  const { id } = useParams();
  const [report, setReport] = useState<any>(null);

  useEffect(() => {
    if (!id) return;

    const fetchReport = async () => {
      try {
        const token = localStorage.getItem("token")
        
        const res = await axios.get(
          `${API_ENDPOINTS.GET_PARTICULAR_INTERVIEW}/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setReport(res?.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchReport();
  }, [id]);

  if (!report) {
    return (
      <div className="min-h-screen bg-linear-to-br from-[#dff6ff] via-[#f8fbff] to-[#eef2ff] overflow-hidden flex items-center justify-center">
        <p className="text-3xl font-semibold text-orange-400">
          Loading Interviews.....
        </p>
      </div>
    );
  }

  return <Step3Report report={report} />;
};

export default page;