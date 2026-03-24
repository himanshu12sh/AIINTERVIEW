"use client";

import { useState } from "react";
import Step1Setup from "./Step1Setup";
import Step2Interview from "./Step2Interview";
import Step3Report from "./Step3Report";

const Interview = () => {
  const [step, setStep] = useState<number>(1);
  const [interviewData, setInterviewData] = useState<any>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dff6ff] via-[#f8fbff] to-[#eef2ff] overflow-hidden relative">
      
      {step === 1 && (
        <Step1Setup
          onStart={(data: any) => {
            setInterviewData(data);
            setStep(2);
          }}
        />
      )}

      {step === 2 && (
        <Step2Interview
          interviewData={interviewData}
          onFinish={(report: any) => {
            setInterviewData(report);
            setStep(3);
          }}
        />
      )}

      {step === 3 && (
        <Step3Report report={interviewData} />
      )}
    </div>
  );
};

export default Interview;