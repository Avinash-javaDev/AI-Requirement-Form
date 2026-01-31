"use client";

import { useState } from "react";

export default function AIRequirementForm() {
  const [form, setForm] = useState({
    fullName: "",
    companyName: "",
    website: "",
    country: "",
    industry: "",
    role: "",
    email: "",
    phone: "",
    positionTitle: "",
    decisionMaker: "",
    budgetRange: "",
    aiNeed: "",
    timeline: "",
    lookingFor: "",
    briefDescription: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showDecisionModal, setShowDecisionModal] = useState(false);

 
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  
  const selectDecisionMaker = (val) => {
    setForm(prev => ({ ...prev, decisionMaker: val }));
    setShowDecisionModal(false);
  };




  // Submit the form
  const submitForm = async (e) => {
    e.preventDefault();
    setMessage("");

    // Check required fields
    const required = [
      "fullName",
      "companyName",
      "country",
      "industry",
      "role",
      "email",
      "positionTitle",
      "budgetRange",
      "aiNeed",
      "timeline",
    ];

    for (let field of required) {
      if (!form[field] || form[field].trim() === "") {
        setMessage("Please fill all mandatory fields marked with *.");
        return;
      }
    }

    // Check budget
    if (!Number.isInteger(Number(form.budgetRange))) {
      setMessage("Budget must be a valid number!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/submitForm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          budgetRange: Number(form.budgetRange),
          submittedAt: new Date().toISOString(),
        }),
      });

      const result = await response.json();

      if (response.ok) {
       setMessage("Submitted successfully");

        
        setForm({
          fullName: "",
          companyName: "",
          website: "",
          country: "",
          industry: "",
          role: "",
          email: "",
          phone: "",
          positionTitle: "",
          decisionMaker: "",
          budgetRange: "",
          aiNeed: "",
          timeline: "",
          lookingFor: "",
          briefDescription: "",
        });
      } else {
        setMessage(`Submission failed: ${result.error || "something went wrong"}`);
      }
    } catch (error) {
      console.error(error);
      setMessage("Oops! There was an error submitting.");
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(""), 4000);
    }
  };

  
  const fieldStyle = {
    width: "100%",
    padding: "12px 14px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "15px",
    backgroundColor: "#fafafa",
  };

  const labelStyle = {
    fontSize: "14px",
    fontWeight: "500",
    marginBottom: "6px",
    display: "block",
    color: "#444",
  };

  return (
    <div className="page-container">
      <style jsx>{`
        .page-container {
          min-height: 100vh;
          background-color: #f6f8fa;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
          padding: 20px;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        
        .form-wrapper {
          display: flex;
          max-width: 1100px;
          width: 100%;
          gap: 40px;
        }
        
        .form-section {
          flex: 1;
          background: white;
          border-radius: 10px;
          padding: 35px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }
        
        /* Center and visually separate the card title */
        .form-title {
          font-size: 22px;
          color: #333;
          margin: 0 0 20px 0;
          font-weight: 600;
          text-align: center;
          padding: 12px 0;
          border-bottom: 1px solid #f2f4f6;
        }
        
        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }
        
        .full-width {
          grid-column: span 2;
        }
        
        .submit-btn {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          color: white;
          border: none;
          border-radius: 7px;
          font-size: 16px;
          font-weight: 500;
          cursor: pointer;
          margin-top: 25px;
          transition: opacity 0.2s;
        }
        
        .submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        
        .message-box {
          margin-top: 15px;
          padding: 12px;
          border-radius: 6px;
          text-align: center;
          font-size: 14px;
        }
        
        .success-message {
          background-color: #f0fff4;
          color: #166534;
          border: 1px solid #bbf7d0;
        }
        
        .error-message {
          background-color: #fef2f2;
          color: #991b1b;
          border: 1px solid #fecaca;
        }
        
        .modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }
        
        .modal-content {
          background: white;
          padding: 24px;
          border-radius: 8px;
          max-width: 300px;
          width: 90%;
          box-shadow: 0 10px 25px rgba(0,0,0,0.15);
        }
        
        .modal-title {
          text-align: center;
          margin-bottom: 20px;
          font-size: 18px;
          color: #333;
        }
        
        .modal-buttons {
          display: flex;
          gap: 10px;
        }
        
        .modal-btn {
          flex: 1;
          padding: 10px;
          border-radius: 6px;
          border: 1px solid #6366f1;
          cursor: pointer;
          font-size: 14px;
        }
        
        .modal-btn.yes {
          background: #6366f1;
          color: white;
        }
        
        .modal-btn.no {
          background: white;
          color: #6366f1;
        }
        
        .field-container {
          margin-bottom: 5px;
        }
        
        .input-wrapper {
          border: 1px solid #ddd;
          border-radius: 6px;
          padding: 0 14px;
          background-color: #fafafa;
        }
        
        .input-field {
          width: 100%;
          padding: 12px 0;
          border: none;
          background: transparent;
          font-size: 15px;
          outline: none;
          color: #333;
        }
        
        .select-field {
          width: 100%;
          padding: 12px 0;
          border: none;
          background: transparent;
          font-size: 15px;
          outline: none;
          color: #333;
          cursor: pointer;
        }
        
        .decision-field {
          width: 100%;
          padding: 12px 0;
          cursor: pointer;
          color: #666;
        }
      `}</style>

      <div className="form-wrapper">
        <div className="form-section">
          <h2 className="form-title">Submit Your Inquiries</h2>

          <form onSubmit={submitForm}>
            <div className="form-grid">
              {/* Full Name */}
              <div className="full-width field-container">
                <label style={labelStyle}>Full Name *</label>
                <div className="input-wrapper">
                  <input
                    name="fullName"
                    value={form.fullName}
                    onChange={handleInputChange}
                    placeholder="Full name"
                    required
                    className="input-field"
                  />
                </div>
              </div>

              {/* Company Name & Website */}
              <div className="field-container">
                <label style={labelStyle}>Company Name *</label>
                <div className="input-wrapper">
                  <input
                    name="companyName"
                    value={form.companyName}
                    onChange={handleInputChange}
                    placeholder="Company name"
                    required
                    className="input-field"
                  />
                </div>
              </div>

              <div className="field-container">
                <label style={labelStyle}>Website (optional)</label>
                <div className="input-wrapper">
                  <input
                    name="website"
                    value={form.website}
                    onChange={handleInputChange}
                    placeholder="Website URL"
                    className="input-field"
                  />
                </div>
              </div>

              {/* Email & Phone */}
              <div className="field-container">
                <label style={labelStyle}>Email *</label>
                <div className="input-wrapper">
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleInputChange}
                    placeholder="Enter your Email"
                    required
                    className="input-field"
                  />
                </div>
              </div>

              <div className="field-container">
                <label style={labelStyle}>Phone (optional)</label>
                <div className="input-wrapper">
                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleInputChange}
                    placeholder="Phone number"
                    className="input-field"
                  />
                </div>
              </div>

              {/* Country & Industry */}
              <div className="field-container">
                <label style={labelStyle}>Country *</label>
                <div className="input-wrapper">
                  <input
                    name="country"
                    value={form.country}
                    onChange={handleInputChange}
                    placeholder="Your country"
                    required
                    className="input-field"
                  />
                </div>
              </div>

              <div className="field-container">
                <label style={labelStyle}>Industry *</label>
                <div className="input-wrapper">
                  <input
                    name="industry"
                    value={form.industry}
                    onChange={handleInputChange}
                    placeholder="Industry"
                    required
                    className="input-field"
                  />
                </div>
              </div>

              {/* Role & Position Title */}
              <div className="field-container">
                <label style={labelStyle}>Your Role *</label>
                <div className="input-wrapper">
                  <input
                    name="role"
                    value={form.role}
                    onChange={handleInputChange}
                    placeholder="Your role"
                    required
                    className="input-field"
                  />
                </div>
              </div>

              <div className="field-container">
                <label style={labelStyle}>Position / Title *</label>
                <div className="input-wrapper">
                  <select
                    name="positionTitle"
                    value={form.positionTitle}
                    onChange={handleInputChange}
                    required
                    className="select-field"
                  >
                    <option value="">Select position</option>
                    <option value="CEO / Founder">CEO / Founder</option>
                    <option value="Director / VP">Director / VP</option>
                    <option value="Head of Department">Head of Department</option>
                    <option value="Manager">Manager</option>
                    <option value="Individual Contributor">Individual Contributor</option>
                  </select>
                </div>
              </div>

              {/* Decision Maker & Budget */}
              <div className="field-container">
                <label style={labelStyle}>Decision Maker</label>
                <div className="input-wrapper">
                  <select
                    name="decisionMaker"
                    value={form.decisionMaker}
                    onChange={handleInputChange}
                    className="select-field"
                  >
                    <option value="">Are you a decision maker?</option>
                    <option value="Yes">Yes</option>
                    <option value="Influencer">Influencer</option>
                    <option value="No">No</option>
                  </select>
                </div>
              </div>

              <div className="field-container">
                <label style={labelStyle}>Budget Range *</label>
                <div className="input-wrapper">
                  <input
                    name="budgetRange"
                    type="text"
                    value={form.budgetRange}
                    onChange={handleInputChange}
                    placeholder="Budget Range"
                    required
                    className="input-field"
                  />
                </div>
              </div>

              {/* AI Requirement & Timeline */}
              <div className="field-container">
                <label style={labelStyle}>AI Requirement *</label>
                <div className="input-wrapper">
                  <select
                    name="aiNeed"
                    value={form.aiNeed}
                    onChange={handleInputChange}
                    required
                    className="select-field"
                  >
                    <option value="">Select requirement</option>
                    <option value="Consulting">Consulting</option>
                    <option value="CRM">CRM</option>
                    <option value="Training">Training</option>
                    <option value="SaaS">SaaS</option>
                  </select>
                </div>
              </div>

              <div className="field-container">
                <label style={labelStyle}>Timeline *</label>
                <div className="input-wrapper">
                  <select
                    name="timeline"
                    value={form.timeline}
                    onChange={handleInputChange}
                    required
                    className="select-field"
                  >
                    <option value="">Select timeline</option>
                    <option value="Immediate">Immediate</option>
                    <option value="Short-term">1–3 months</option>
                    <option value="Medium-term">3–6 months</option>
                    <option value="Long-term">6+ months</option>
                  </select>
                </div>
              </div>

              {/* What are you looking for? */}
              <div className="full-width field-container">
                <label style={labelStyle}>What are you looking for?</label>
                <div className="input-wrapper">
                  <select
                    name="lookingFor"
                    value={form.lookingFor}
                    onChange={handleInputChange}
                    className="select-field"
                  >
                    <option value="">Select what you're looking for?</option>
                    <option value="AI Audit">AI Audit</option>
                    <option value="AI Consultancy & Automation">AI Consultancy & Automation</option>
                    <option value="AI Training & Education">AI Training & Education</option>
                    <option value="AI SaaS Solutions">AI SaaS Solutions</option>
                    <option value="AI Outsourcing / Dedicated Team">AI Outsourcing / Dedicated Team</option>
                    <option value="Custom AI Software / Product Development">Custom AI Software / Product Development</option>
                  </select>
                </div>
              </div>

              {/* Brief description */}
              <div className="full-width field-container">
                <label style={labelStyle}>Brief description of requirement</label>
                <div className="input-wrapper">
                  <textarea
                    name="briefDescription"
                    value={form.briefDescription}
                    onChange={handleInputChange}
                    placeholder="Brief description of requirement"
                    className="input-field"
                    style={{ minHeight: '90px', paddingTop: '12px' }}
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="submit-btn"
            >
              {loading ? "Submitting..." : "Submit Inquiry"}
            </button>

            {message && (
              <div className={`message-box ${message.includes("successfully") ? "success-message" : "error-message"}`}>
                {message}
              </div>
            )}
          </form>
        </div>

        <div style={{ flex: 1 }}></div>
      </div>

      {/* Decision Maker Modal */}
      {showDecisionModal && (
        <div className="modal-backdrop" onClick={() => setShowDecisionModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">Are you a decision maker?</h3>
            <div className="modal-buttons">
              <button
                className="modal-btn yes"
                onClick={() => selectDecisionMaker("Yes")}
              >
                Yes
              </button>
              <button
                className="modal-btn no"
                onClick={() => selectDecisionMaker("No")}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}