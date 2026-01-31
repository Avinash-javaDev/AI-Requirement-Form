"use client";

import AIRequirementForm from '../components/AIRequirementForm';

export default function Home() {
  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ textAlign: 'center', fontSize: '34px', margin: '8px 0 22px', fontWeight: 700 }}>
        SAKSHAM AI CUSTOMER INQUIRY FORM
      </h1>
      <AIRequirementForm />
    </div>
  );
}